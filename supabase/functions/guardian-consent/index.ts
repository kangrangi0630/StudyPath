// 보호자 동의 (국가별 기준 연령 미만 학생).
//
// 1) 학생(로그인): POST { guardian_email, language, purpose? } → 보호자에게 동의 링크 메일을 보낸다.
//    purpose 'account'(기본): 나라별 동의 연령 미만 학생의 계정 승인. 'ai': 18세 미만 학생의 AI 사용 동의.
//    링크는 GUARDIAN_CONSENT_PAGE_URL?token=... (정적 웹 페이지, docs/web/guardian-consent.html).
//    링크를 여는 것만으로는 결정되지 않는다 (메일 보안 검사기가 링크를 미리 열기 때문). 보호자가 버튼을 눌러야 한다.
// 2) 보호자 페이지: POST { token, decision: 'granted' | 'denied' } → 결과. JWT 검증을 끄고 배포한다.
//
// 메일은 Resend API로 보낸다 (RESEND_API_KEY, GUARDIAN_FROM_EMAIL). RESEND_BASE_URL은 로컬 점검용.
import { corsHeaders, env, error, json, readJson } from '../_shared/http.ts';
import { adminClient, requireUser } from '../_shared/supabase.ts';

type Body = {
  guardian_email?: unknown;
  language?: unknown;
  purpose?: unknown;
  token?: unknown;
  decision?: unknown;
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const COOLDOWN_MS = 2 * 60 * 1000;

type Lang = 'en' | 'ko' | 'zh-Hans' | 'ja' | 'vi';
const MAIL: Record<Lang, { subject: string; body: (link: string) => string }> = {
  en: {
    subject: 'Please approve your child’s Study On account',
    body: (link) =>
      `Hello,\n\nA student entered this email address as their parent or guardian while signing up for Study On, an exam study app (SAT, ACT, TOEIC, EIKEN). Because of the student’s age, we need a parent or guardian to approve the account before they can start studying.\n\nReview and approve or decline here (the link works for 7 days):\n${link}\n\nWhat we collect: email, birth date, country, and study activity. The AI features stay off at this age. You can read the full privacy policy in the app. You can ask us to delete the account at any time.\n\nIf you do not know this student, you can ignore this email.\n\nStudy On`,
  },
  ko: {
    subject: '자녀의 Study On 계정 이용에 동의해 주세요',
    body: (link) =>
      `안녕하세요.\n\n시험 학습 앱(SAT, ACT, TOEIC, 영검) Study On에 가입하는 학생이 이 이메일을 보호자 연락처로 입력했습니다. 학생의 나이 때문에 학습을 시작하려면 보호자의 동의가 필요합니다.\n\n아래 링크에서 동의하거나 거절할 수 있습니다 (7일 동안 유효):\n${link}\n\n수집하는 정보: 이메일, 생년월일, 거주 국가, 학습 기록. 이 나이에는 AI 기능이 꺼져 있습니다. 개인정보처리방침 전문은 앱에서 볼 수 있습니다. 언제든 계정 삭제를 요청할 수 있습니다.\n\n모르는 학생이라면 이 메일을 무시하셔도 됩니다.\n\nStudy On 드림`,
  },
  'zh-Hans': {
    subject: '请同意您孩子使用 Study On 账户',
    body: (link) =>
      `您好：\n\n一名学生在注册 Study On（考试学习应用，支持 SAT、ACT、TOEIC、英检）时，将此邮箱填写为家长或监护人的联系方式。由于该学生的年龄，开始学习前需要家长或监护人的同意。\n\n请通过以下链接同意或拒绝（7 天内有效）：\n${link}\n\n我们收集的信息：邮箱、出生日期、所在国家、学习记录。在这个年龄，AI 功能保持关闭。隐私政策全文可在应用中查看。您可以随时要求删除账户。\n\n如果您不认识这名学生，可以忽略此邮件。\n\nStudy On`,
  },
  ja: {
    subject: 'お子さまの Study On アカウントへの同意のお願い',
    body: (link) =>
      `こんにちは。\n\n試験対策アプリ（SAT・ACT・TOEIC・英検） Study On に登録した生徒が、このメールアドレスを保護者の連絡先として入力しました。生徒の年齢のため、学習を始めるには保護者の同意が必要です。\n\n次のリンクから同意または拒否できます（7 日間有効）:\n${link}\n\n収集する情報: メールアドレス、生年月日、居住国、学習記録。この年齢では AI 機能はオフのままです。プライバシーポリシーの全文はアプリで確認できます。アカウントの削除はいつでも依頼できます。\n\nお心当たりがない場合は、このメールを無視してください。\n\nStudy On`,
  },
  vi: {
    subject: 'Vui lòng đồng ý cho con bạn sử dụng tài khoản Study On',
    body: (link) =>
      `Xin chào,\n\nMột học sinh đã nhập địa chỉ email này làm liên hệ của phụ huynh hoặc người giám hộ khi đăng ký Study On, ứng dụng ôn thi (SAT, ACT, TOEIC, EIKEN). Do độ tuổi của học sinh, cần có sự đồng ý của phụ huynh hoặc người giám hộ trước khi bắt đầu học.\n\nĐồng ý hoặc từ chối tại đây (liên kết có hiệu lực 7 ngày):\n${link}\n\nThông tin chúng tôi thu thập: email, ngày sinh, quốc gia, và quá trình học. Ở độ tuổi này, các tính năng AI luôn tắt. Bạn có thể đọc toàn bộ chính sách bảo mật trong ứng dụng. Bạn có thể yêu cầu xóa tài khoản bất cứ lúc nào.\n\nNếu bạn không biết học sinh này, hãy bỏ qua email này.\n\nStudy On`,
  },
};

/** 18세 미만 학생이 AI를 쓰려 할 때 보호자에게 보내는 메일. 앱의 aiConsent 문구와 내용을 맞춘다 */
const AI_MAIL: typeof MAIL = {
  en: {
    subject: 'Please decide whether your child may use AI in Study On',
    body: (link) =>
      `Hello,\n\nA student who uses Study On, an exam study app, entered this email address as their parent or guardian and asked to use its AI tutor and answer analysis. Students under 18 need a parent or guardian to agree first.\n\nThe AI is GPT, made by OpenAI in the United States. When the student uses it, we send OpenAI the question, the student’s answer, the messages and steps they write, a picture of their handwritten work, and a count of their most common mistakes. We do not send their name, email, date of birth or country. OpenAI may keep what is sent for up to 30 days to check for misuse. AI answers can be wrong.\n\nAgree or decline here (the link works for 7 days):\n${link}\n\nIf you decline, the student can still use the rest of the app.\n\nIf you do not know this student, you can ignore this email.\n\nStudy On`,
  },
  ko: {
    subject: '자녀가 Study On에서 AI를 써도 되는지 정해 주세요',
    body: (link) =>
      `안녕하세요.\n\n시험 학습 앱 Study On을 쓰는 학생이 이 이메일을 보호자 연락처로 입력하고, AI 튜터와 풀이 분석을 쓰겠다고 요청했습니다. 18세 미만 학생은 보호자가 먼저 동의해야 합니다.\n\nAI는 미국 회사 OpenAI의 GPT입니다. 학생이 AI를 쓰면 풀고 있는 문제와 학생의 답, 학생이 쓴 말과 풀이, 손으로 쓴 풀이 그림, 자주 하는 실수의 횟수를 OpenAI에 보냅니다. 이름, 이메일, 생년월일, 국가는 보내지 않습니다. OpenAI는 오남용을 확인하려고 전달받은 내용을 최대 30일 보관할 수 있습니다. AI의 답은 틀릴 수 있습니다.\n\n아래 링크에서 동의하거나 거절할 수 있습니다 (7일 동안 유효):\n${link}\n\n거절하셔도 학생은 앱의 다른 기능을 그대로 쓸 수 있습니다.\n\n모르는 학생이라면 이 메일을 무시하셔도 됩니다.\n\nStudy On 드림`,
  },
  'zh-Hans': {
    subject: '请决定您的孩子能否在 Study On 中使用 AI',
    body: (link) =>
      `您好：\n\n一名使用考试学习应用 Study On 的学生将此邮箱填写为家长或监护人的联系方式，并申请使用 AI 导师和解题分析。未满 18 岁的学生需要先获得家长或监护人的同意。\n\n该 AI 是美国公司 OpenAI 的 GPT。学生使用时，我们会向 OpenAI 发送题目、学生的答案、学生写的消息和解题步骤、手写解题过程的图片，以及常犯错误的次数。我们不会发送姓名、邮箱、出生日期和国家。OpenAI 可能会将收到的内容保留最多 30 天，用于检查滥用行为。AI 的回答可能有误。\n\n请通过以下链接同意或拒绝（7 天内有效）：\n${link}\n\n即使您拒绝，学生仍可使用应用的其他功能。\n\n如果您不认识这名学生，可以忽略此邮件。\n\nStudy On`,
  },
  ja: {
    subject: 'お子さまが Study On で AI を使うことへの同意のお願い',
    body: (link) =>
      `こんにちは。\n\n試験対策アプリ Study On を使っている生徒が、このメールアドレスを保護者の連絡先として入力し、AI チューターと解答分析の利用を希望しています。18 歳未満の生徒は、先に保護者の同意が必要です。\n\nAI はアメリカの企業 OpenAI の GPT です。生徒が AI を使うと、解いている問題と生徒の答え、生徒が書いたメッセージや解き方、手書きの解答の画像、よくするミスの回数を OpenAI に送信します。名前、メールアドレス、生年月日、国は送信しません。OpenAI は、不正利用の確認のため、送信された内容を最長 30 日間保管することがあります。AI の答えは間違っていることがあります。\n\n次のリンクから同意または拒否できます（7 日間有効）:\n${link}\n\n拒否した場合も、アプリの他の機能はそのまま使えます。\n\nお心当たりがない場合は、このメールを無視してください。\n\nStudy On`,
  },
  vi: {
    subject: 'Vui lòng quyết định con bạn có được dùng AI trong Study On hay không',
    body: (link) =>
      `Xin chào,\n\nMột học sinh đang dùng Study On, ứng dụng ôn thi, đã nhập địa chỉ email này làm liên hệ của phụ huynh hoặc người giám hộ và muốn dùng gia sư AI cùng phần phân tích bài làm. Học sinh dưới 18 tuổi cần được phụ huynh hoặc người giám hộ đồng ý trước.\n\nAI này là GPT của OpenAI, một công ty tại Hoa Kỳ. Khi học sinh dùng AI, chúng tôi gửi cho OpenAI câu hỏi, đáp án của học sinh, tin nhắn và các bước giải học sinh viết, hình ảnh bài làm viết tay, và số lần mắc những lỗi thường gặp. Chúng tôi không gửi tên, email, ngày sinh hay quốc gia. OpenAI có thể lưu nội dung được gửi tối đa 30 ngày để kiểm tra việc lạm dụng. Câu trả lời của AI có thể sai.\n\nĐồng ý hoặc từ chối tại đây (liên kết có hiệu lực 7 ngày):\n${link}\n\nNếu bạn từ chối, học sinh vẫn dùng được các phần khác của ứng dụng.\n\nNếu bạn không biết học sinh này, hãy bỏ qua email này.\n\nStudy On`,
  },
};
const isLang = (v: unknown): v is Lang => typeof v === 'string' && v in MAIL;

async function sendMail(to: string, mail: (typeof MAIL)[Lang], link: string): Promise<boolean> {
  const res = await fetch(`${env('RESEND_BASE_URL', 'https://api.resend.com')}/emails`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env('RESEND_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env('GUARDIAN_FROM_EMAIL'),
      to: [to],
      subject: mail.subject,
      text: mail.body(link),
    }),
  });
  if (!res.ok) console.error('resend failed', res.status, await res.text().catch(() => ''));
  return res.ok;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return error('method_not_allowed', 405);
  const admin = adminClient();
  const body = await readJson<Body>(req, 2_000);
  if (!body) return error('bad_request', 400);

  // ── 2) 보호자의 결정 ─────────────────────────────────────────
  if (typeof body.token === 'string') {
    if (body.token.length < 32 || body.token.length > 128) return error('invalid_token', 400);
    if (body.decision !== 'granted' && body.decision !== 'denied') {
      return error('bad_decision', 400);
    }
    const { error: rpcError } = await admin.rpc('resolve_guardian_consent', {
      p_token: body.token,
      p_decision: body.decision,
    });
    if (rpcError) return error('invalid_or_expired', 400);
    return json({ decision: body.decision });
  }

  // ── 1) 학생의 요청 ───────────────────────────────────────────
  const user = await requireUser(req, admin);
  if (!user) return error('unauthorized', 401);
  const email = typeof body.guardian_email === 'string' ? body.guardian_email.trim() : '';
  if (!EMAIL_RE.test(email) || email.length > 254) return error('bad_email', 400);
  if (user.email && email.toLowerCase() === user.email.toLowerCase()) {
    return error('own_email', 400);
  }
  const lang: Lang = isLang(body.language) ? body.language : 'en';
  const purpose = body.purpose === 'ai' ? 'ai' : 'account';

  // 메일 설정이 없으면 토큰을 만들기 전에 멈춘다
  const page = env('GUARDIAN_CONSENT_PAGE_URL', '');
  if (!page || !env('RESEND_API_KEY', '') || !env('GUARDIAN_FROM_EMAIL', '')) {
    console.error('guardian mail is not configured');
    return error('mail_failed', 502);
  }

  const { data: recent } = await admin
    .from('guardian_consents')
    .select('created_at')
    .eq('user_id', user.id)
    .eq('purpose', purpose)
    .is('decision', null)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (recent && Date.now() - new Date(recent.created_at as string).getTime() < COOLDOWN_MS) {
    return error('too_soon', 429);
  }

  const { data: token, error: rpcError } = await admin.rpc(
    purpose === 'ai' ? 'create_guardian_ai_consent' : 'create_guardian_consent',
    { p_user_id: user.id, p_guardian_email: email },
  );
  if (rpcError || typeof token !== 'string') return error('not_pending', 409);

  const link = `${page}${page.includes('?') ? '&' : '?'}token=${encodeURIComponent(token)}&lang=${encodeURIComponent(lang)}&for=${purpose}`;
  if (!(await sendMail(email, (purpose === 'ai' ? AI_MAIL : MAIL)[lang], link))) {
    // 메일이 안 갔으면 토큰을 남기지 않는다 (재시도 대기도 풀린다)
    await admin
      .from('guardian_consents')
      .delete()
      .eq('user_id', user.id)
      .eq('purpose', purpose)
      .is('decision', null);
    return error('mail_failed', 502);
  }
  return json({ sent: true });
});
