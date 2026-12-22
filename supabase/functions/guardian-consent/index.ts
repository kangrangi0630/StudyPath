// 보호자 동의 (국가별 기준 연령 미만 학생).
//
// 1) 학생(로그인): POST { guardian_email, language } → 보호자에게 동의 링크 메일을 보낸다.
//    링크는 GUARDIAN_CONSENT_PAGE_URL?token=... (정적 웹 페이지, docs/web/guardian-consent.html).
//    링크를 여는 것만으로는 결정되지 않는다 (메일 보안 검사기가 링크를 미리 열기 때문). 보호자가 버튼을 눌러야 한다.
// 2) 보호자 페이지: POST { token, decision: 'granted' | 'denied' } → 결과. JWT 검증을 끄고 배포한다.
//
// 메일은 Resend API로 보낸다 (RESEND_API_KEY, GUARDIAN_FROM_EMAIL).
import { corsHeaders, env, error, json, readJson } from '../_shared/http.ts';
import { adminClient, requireUser } from '../_shared/supabase.ts';

type Body = {
  guardian_email?: unknown;
  language?: unknown;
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
      `Hello,\n\nA student entered this email address as their parent or guardian while signing up for Study On, an exam study app (SAT, ACT, TOEIC, EIKEN) with an AI tutor. Because of the student’s age, we need a parent or guardian to approve the account before they can start studying.\n\nReview and approve or decline here (the link works for 7 days):\n${link}\n\nWhat we collect: email, birth date, country, and study activity. For tutor conversations we keep only a short summary, not the messages themselves. You can ask us to delete the account at any time.\n\nIf you do not know this student, you can ignore this email.\n\nStudy On`,
  },
  ko: {
    subject: '자녀의 Study On 계정 이용에 동의해 주세요',
    body: (link) =>
      `안녕하세요.\n\nAI 튜터 시험 학습 앱(SAT, ACT, TOEIC, 영검) Study On에 가입하는 학생이 이 이메일을 보호자 연락처로 입력했습니다. 학생의 나이 때문에 학습을 시작하려면 보호자의 동의가 필요합니다.\n\n아래 링크에서 동의하거나 거절할 수 있습니다 (7일 동안 유효):\n${link}\n\n수집하는 정보: 이메일, 생년월일, 거주 국가, 학습 기록. 튜터 대화는 내용이 아닌 짧은 요약만 보관합니다. 언제든 계정 삭제를 요청할 수 있습니다.\n\n모르는 학생이라면 이 메일을 무시하셔도 됩니다.\n\nStudy On 드림`,
  },
  'zh-Hans': {
    subject: '请同意您孩子使用 Study On 账户',
    body: (link) =>
      `您好：\n\n一名学生在注册 Study On（带 AI 辅导的考试学习应用，支持 SAT、ACT、TOEIC、英检）时，将此邮箱填写为家长或监护人的联系方式。由于该学生的年龄，开始学习前需要家长或监护人的同意。\n\n请通过以下链接同意或拒绝（7 天内有效）：\n${link}\n\n我们收集的信息：邮箱、出生日期、所在国家、学习记录。辅导对话只保存简短摘要，不保存对话内容。您可以随时要求删除账户。\n\n如果您不认识这名学生，可以忽略此邮件。\n\nStudy On`,
  },
  ja: {
    subject: 'お子さまの Study On アカウントへの同意のお願い',
    body: (link) =>
      `こんにちは。\n\nAI チューター付き試験対策アプリ（SAT・ACT・TOEIC・英検） Study On に登録した生徒が、このメールアドレスを保護者の連絡先として入力しました。生徒の年齢のため、学習を始めるには保護者の同意が必要です。\n\n次のリンクから同意または拒否できます（7 日間有効）:\n${link}\n\n収集する情報: メールアドレス、生年月日、居住国、学習記録。チューターとの会話は内容ではなく短い要約のみ保存します。アカウントの削除はいつでも依頼できます。\n\nお心当たりがない場合は、このメールを無視してください。\n\nStudy On`,
  },
  vi: {
    subject: 'Vui lòng đồng ý cho con bạn sử dụng tài khoản Study On',
    body: (link) =>
      `Xin chào,\n\nMột học sinh đã nhập địa chỉ email này làm liên hệ của phụ huynh hoặc người giám hộ khi đăng ký Study On, ứng dụng ôn thi (SAT, ACT, TOEIC, EIKEN) có gia sư AI. Do độ tuổi của học sinh, cần có sự đồng ý của phụ huynh hoặc người giám hộ trước khi bắt đầu học.\n\nĐồng ý hoặc từ chối tại đây (liên kết có hiệu lực 7 ngày):\n${link}\n\nThông tin chúng tôi thu thập: email, ngày sinh, quốc gia, và quá trình học. Với các cuộc trò chuyện với gia sư, chúng tôi chỉ lưu một bản tóm tắt ngắn, không lưu nội dung. Bạn có thể yêu cầu xóa tài khoản bất cứ lúc nào.\n\nNếu bạn không biết học sinh này, hãy bỏ qua email này.\n\nStudy On`,
  },
};
const isLang = (v: unknown): v is Lang => typeof v === 'string' && v in MAIL;

async function sendMail(to: string, lang: Lang, link: string): Promise<boolean> {
  const mail = MAIL[lang];
  const res = await fetch('https://api.resend.com/emails', {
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

  const { data: recent } = await admin
    .from('guardian_consents')
    .select('created_at')
    .eq('user_id', user.id)
    .is('decision', null)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (recent && Date.now() - new Date(recent.created_at as string).getTime() < COOLDOWN_MS) {
    return error('too_soon', 429);
  }

  const { data: token, error: rpcError } = await admin.rpc('create_guardian_consent', {
    p_user_id: user.id,
    p_guardian_email: email,
  });
  if (rpcError || typeof token !== 'string') return error('not_pending', 409);

  const page = env('GUARDIAN_CONSENT_PAGE_URL');
  const link = `${page}${page.includes('?') ? '&' : '?'}token=${encodeURIComponent(token)}&lang=${encodeURIComponent(lang)}`;
  if (!(await sendMail(email, lang, link))) {
    // 메일이 안 갔으면 토큰을 남기지 않는다 (재시도 대기도 풀린다)
    await admin.from('guardian_consents').delete().eq('user_id', user.id).is('decision', null);
    return error('mail_failed', 502);
  }
  return json({ sent: true });
});
