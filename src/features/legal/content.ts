/**
 * 이용약관과 개인정보 처리방침의 원본 (한국어, 영어).
 * 앱 안에서 그대로 보여 주고, 웹에 올릴 페이지(docs/web/*.html)는 `npm run legal:build`가 이 파일로 만든다.
 *
 * ⚠️ 앱이 실제로 하는 일을 보고 쓴 글이며 법률 검토를 받지 않았다. 출시 전 전문가 확인이 필요하다.
 *
 * 고칠 때:
 * - 모으는 정보, 보내는 곳, 보관 기간이 바뀌면 여기부터 고치고 스토어의 개인정보 표시도 맞춘다.
 *   (이름 없는 오류 횟수는 3번에 적혀 있다. Sentry나 PostHog 키를 넣으면 오류 기록·사용 통계가 다른 회사로 나가기 시작한다. 켜기 전에 3·4번에 적는다.)
 * - 이용자에게 다시 동의받아야 하는 변경이면 LEGAL_VERSION을 바꾼다. 그러면 앱이 모두에게 다시 묻는다.
 *
 * 이 파일은 Node가 직접 읽을 수 있게 런타임 import를 두지 않는다.
 */

/** 동의받는 판 (YYYY-MM-DD) */
export const LEGAL_VERSION = '2026-12-26';
/** 다시 동의받지 않아도 되는 내용(누구인지 알 수 없는 오류 횟수)을 처리방침에 더한 날 */
const PRIVACY_UPDATED = '2026-12-28';

export type LegalKind = 'terms' | 'privacy';
export type LegalLanguage = 'ko' | 'en';
/** 글 한 문단, 또는 목록 */
export type LegalBlock = string | readonly string[];
export type LegalSection = { heading: string; blocks: readonly LegalBlock[] };
export type LegalDocument = { title: string; intro: string; sections: readonly LegalSection[] };

/** 운영자만 아는 사실. 비어 있으면 문서에 '아직 정해지지 않음'으로 나온다 */
export type Operator = { name: string; address: string; email: string };

const MISSING: Record<LegalLanguage, Operator> = {
  ko: {
    name: '[운영자 이름: 출시 전 등록 예정]',
    address: '[주소: 출시 전 등록 예정]',
    email: '[문의 이메일: 출시 전 등록 예정]',
  },
  en: {
    name: '[Operator name: to be added before launch]',
    address: '[Address: to be added before launch]',
    email: '[Contact email: to be added before launch]',
  },
};

export const isOperatorComplete = (o: Operator) => Boolean(o.name && o.address && o.email);

/** 앱 언어로 된 전문이 없으면 영어를 보여 준다 */
export const legalLanguage = (language: string): LegalLanguage => (language === 'ko' ? 'ko' : 'en');

export function legalDocument(
  kind: LegalKind,
  language: LegalLanguage,
  operator: Operator,
): LegalDocument {
  const missing = MISSING[language];
  const o: Operator = {
    name: operator.name || missing.name,
    address: operator.address || missing.address,
    email: operator.email || missing.email,
  };
  return DOCUMENTS[kind][language](o);
}

const privacyKo = (o: Operator): LegalDocument => ({
  title: '개인정보 처리방침',
  intro: `Study On(이하 ‘앱’)은 SAT, ACT, TOEIC, 영검을 준비하는 학생을 위한 학습 앱입니다. 이 방침은 앱이 어떤 정보를 왜 모으고, 어디에 보내며, 언제 지우는지 설명합니다. 시행일: ${LEGAL_VERSION} (고친 날: ${PRIVACY_UPDATED})`,
  sections: [
    {
      heading: '1. 운영자와 개인정보 보호 책임자',
      blocks: [
        [`운영자 및 개인정보 보호 책임자: ${o.name}`, `주소: ${o.address}`, `문의: ${o.email}`],
      ],
    },
    {
      heading: '2. 이용 연령',
      blocks: [
        '앱은 만 13세 이상만 쓸 수 있습니다. 가입할 때 생년월일과 국가를 확인하며, 만 13세 미만으로 확인되면 생년월일을 저장하지 않고 계정을 지웁니다. 만 13세 미만 아이의 정보가 남아 있는 것을 알게 되면 바로 지웁니다.',
        '만 13세 이상이어도 사는 나라의 기준 나이보다 어리면(한국·중국은 만 14세, 미국·싱가포르는 만 13세, 그 밖의 나라는 만 16세) 보호자가 이메일로 승인한 뒤에 학습을 시작할 수 있습니다.',
        '보호자는 위 이메일로 자녀의 정보를 확인하거나 지워 달라고 요청하고, 동의를 거둘 수 있습니다.',
      ],
    },
    {
      heading: '3. 모으는 정보와 이유',
      blocks: [
        [
          '이메일 주소, 또는 Google·Apple 로그인이 알려 주는 식별자와 이름: 계정을 만들고 로그인하기 위해',
          '생년월일과 국가: 이용 연령과 보호자 동의가 필요한지 확인하기 위해',
          '보호자 이메일(필요한 학생만): 동의 요청을 보내고 결과를 남기기 위해',
          '목표 시험과 점수, 시험일, 하루 공부 시간, 언어, 시간대: 학습 계획을 만들기 위해',
          '푼 문제와 답, 걸린 시간, 복습 일정, 단어장, 진단·모의고사 결과: 채점하고 예상 점수와 복습을 계산하기 위해',
          'AI 튜터 대화 목록용 정보(첫 질문의 앞부분 최대 140자, 대화 종류, 횟수): 지난 대화를 찾을 수 있게 하기 위해',
          '약관·개인정보·AI 동의 여부와 시각: 동의한 사실을 확인하기 위해',
          '문제 오류 신고 내용: 문제를 고치기 위해',
          '구독 상태: 유료 기능을 열기 위해. 카드 정보는 받지 않습니다.',
          '앱 오류의 종류와 횟수, 오류가 난 기능, 기기 종류(iOS·Android), 앱 버전: 고장을 찾아 고치기 위해. 누가 겪었는지는 기록하지 않으며, 90일이 지난 기록은 새 기록이 들어올 때 지웁니다.',
        ],
        '서버에 접속할 때 IP 주소 같은 접속 기록이 보안을 위해 자동으로 남을 수 있습니다. 연락처, 정확한 위치, 사진, 마이크, 광고 식별자는 모으지 않으며, 광고를 위해 정보를 팔거나 나누지 않습니다.',
      ],
    },
    {
      heading: '4. AI 기능',
      blocks: [
        'AI 튜터와 풀이 분석은 미국 회사 OpenAI의 GPT를 씁니다. 학생이 앱에서 따로 동의한 뒤에만 켜지고, 프로필에서 언제든 끌 수 있습니다.',
        [
          '보내는 것: 풀고 있는 문제와 학생의 답, 튜터에게 쓴 말과 풀이, 손으로 쓴 풀이 그림, 자주 하는 실수의 횟수',
          '보내지 않는 것: 이름, 이메일, 생년월일, 국가',
          '나이 조건: 2번의 기준 나이보다 어린 학생은 AI를 쓸 수 없습니다. 만 18세 미만은 보호자가 이메일로 AI 사용에 동의해야 합니다.',
        ],
        '손글씨 그림과 대화 전체는 앱의 서버에 저장하지 않습니다. 대화 내용은 학생의 기기에 남고, 로그아웃하거나 계정을 지우면 사라집니다. OpenAI는 오남용을 확인하려고 전달받은 내용을 최대 30일 보관할 수 있습니다.',
        'AI의 답은 틀릴 수 있습니다. 정답은 AI가 아니라 앱의 정답표로 판정합니다.',
      ],
    },
    {
      heading: '5. 정보를 맡기는 곳과 국외 이전',
      blocks: [
        '앱을 운영하려고 아래 회사에 필요한 정보를 맡깁니다. 정보는 앱을 쓸 때 암호화된 인터넷 연결로 전달됩니다.',
        [
          'Supabase (서버 위치: 호주 시드니): 계정과 3번의 학습 기록 보관. 계정을 지울 때까지',
          'OpenAI (미국): 4번의 AI 기능. 최대 30일',
          'Resend (미국): 로그인 코드와 보호자 동의 메일 발송. 받는 사람의 이메일 주소와 메일 내용',
          'RevenueCat (미국): 구독을 산 경우 구독 상태 확인',
          'Apple, Google (미국 등): 로그인과 결제',
        ],
        '국외 이전을 원하지 않으면 가입하지 않거나 계정을 지울 수 있습니다. 서버가 국외에 있어 이 경우 앱을 쓸 수 없습니다. OpenAI로 보내는 것만 원하지 않으면 AI를 끄고 나머지 기능을 쓸 수 있습니다.',
      ],
    },
    {
      heading: '6. 보관 기간과 삭제',
      blocks: [
        '정보는 계정이 있는 동안 보관합니다. 앱의 프로필 › 계정 삭제를 누르면 프로필, 학습 기록, 동의 기록, 보호자 이메일을 서버에서 바로 지우며 되돌릴 수 없습니다. 백업에 남은 사본은 백업이 새것으로 바뀔 때 지워집니다. 법으로 보관해야 하는 기록이 있으면 그 기간 동안만 따로 보관합니다.',
      ],
    },
    {
      heading: '7. 이용자의 권리',
      blocks: [
        `자신의 정보를 보거나 고치거나 지우거나, 처리를 멈추거나 사본을 달라고 요청할 수 있습니다. 앱에서 할 수 없는 것은 ${o.email}로 연락해 주세요. 만 14세 미만 이용자의 권리는 보호자가 대신 행사할 수 있습니다.`,
        '한국에서는 개인정보침해신고센터(privacy.kisa.or.kr, 국번 없이 118)에, 다른 나라에서는 그 나라의 개인정보 감독기관에 도움을 요청할 수 있습니다.',
      ],
    },
    {
      heading: '8. 안전 조치',
      blocks: [
        '전송되는 정보는 암호화하고, 데이터베이스는 이용자가 자기 기록만 읽을 수 있게 막아 둡니다. 비밀 키는 서버에만 둡니다.',
      ],
    },
    {
      heading: '9. 방침이 바뀔 때',
      blocks: ['중요한 내용이 바뀌면 앱에서 알리고, 필요한 경우 다시 동의를 받습니다.'],
    },
  ],
});

const privacyEn = (o: Operator): LegalDocument => ({
  title: 'Privacy Policy',
  intro: `Study On (the "app") is a study app for students preparing for the SAT, ACT, TOEIC and EIKEN. This policy explains what we collect, why, who receives it and when we delete it. Effective: ${LEGAL_VERSION} (updated ${PRIVACY_UPDATED})`,
  sections: [
    {
      heading: '1. Who we are',
      blocks: [
        [`Operator and privacy contact: ${o.name}`, `Address: ${o.address}`, `Contact: ${o.email}`],
      ],
    },
    {
      heading: '2. Age requirement',
      blocks: [
        'You must be at least 13 to use the app. We ask for your date of birth and country when you sign up. If you are under 13, we do not store your date of birth and we delete the account. If we learn that we still hold data about a child under 13, we delete it promptly.',
        'If you are 13 or older but younger than the age set for your country (14 in Korea and China, 13 in the United States and Singapore, 16 elsewhere), a parent or guardian must approve your account by email before you can start studying.',
        'A parent or guardian may contact us at the address above to review or delete their child’s data or to withdraw consent.',
      ],
    },
    {
      heading: '3. What we collect and why',
      blocks: [
        [
          'Email address, or the identifier and name provided by Google or Apple sign-in: to create your account and sign you in',
          'Date of birth and country: to check the age requirement and whether a guardian must consent',
          'Parent or guardian email (only when needed): to send the consent request and record the answer',
          'Target exam and score, test date, daily study time, language and time zone: to build your study plan',
          'Questions answered, answers, time spent, review schedule, vocabulary, diagnostic and mock test results: to score your work, estimate your score and schedule reviews',
          'Tutor history details (up to the first 140 characters of your first message, the type of chat and message count): so you can find past chats',
          'Whether and when you agreed to the terms, this policy and AI processing: to keep a record of consent',
          'Reports about a question: to fix our content',
          'Subscription status: to unlock paid features. We never receive your card details.',
          'The type and number of app errors, the feature where they happened, the device platform (iOS or Android) and the app version: to find and fix problems. We do not record who had the error, and records older than 90 days are deleted when new ones arrive.',
        ],
        'Connection records such as your IP address may be logged automatically for security when you reach our server. We do not collect contacts, precise location, photos, microphone audio or advertising identifiers, and we do not sell or share data for advertising.',
      ],
    },
    {
      heading: '4. AI features',
      blocks: [
        'The AI tutor and answer analysis use GPT from OpenAI, a company in the United States. They turn on only after you agree separately in the app, and you can turn them off at any time in Profile.',
        [
          'Sent: the question you are on, your answer, the messages and steps you write, a picture of your handwritten work, and a count of the mistakes you make most often',
          'Not sent: your name, email, date of birth or country',
          'Age conditions: students younger than the country age in section 2 cannot use AI. Students under 18 need a parent or guardian to agree to AI use by email.',
        ],
        'We do not store handwriting pictures or full conversations on our server. Conversations stay on your device and are removed when you sign out or delete your account. OpenAI may keep what is sent for up to 30 days to check for misuse.',
        'AI answers can be wrong. Correct answers are decided by our answer key, not by the AI.',
      ],
    },
    {
      heading: '5. Service providers and transfers abroad',
      blocks: [
        'We use the companies below to run the app. Data is sent over an encrypted internet connection as you use the app.',
        [
          'Supabase (server in Sydney, Australia): stores your account and the study records in section 3 until you delete your account',
          'OpenAI (United States): the AI features in section 4, for up to 30 days',
          'Resend (United States): sends sign-in codes and guardian consent emails, using the recipient’s email address and the message',
          'RevenueCat (United States): checks subscription status if you buy a subscription',
          'Apple and Google (United States and elsewhere): sign-in and payments',
        ],
        'If you do not want your data sent abroad, you can choose not to sign up or delete your account. Because our server is abroad, you cannot use the app in that case. If you object only to OpenAI, keep AI off and use everything else.',
      ],
    },
    {
      heading: '6. How long we keep data',
      blocks: [
        'We keep your data while your account exists. When you choose Profile › Delete account, we delete your profile, study records, consent records and guardian email from our server right away, and this cannot be undone. Copies in backups are removed as backups are replaced. If the law requires us to keep a record, we keep only that record for the required time.',
      ],
    },
    {
      heading: '7. Your rights',
      blocks: [
        `You can ask to see, correct, delete, restrict or receive a copy of your data. For anything you cannot do in the app, contact ${o.email}. A parent or guardian may exercise these rights for a younger student.`,
        'You may also complain to the data protection authority where you live.',
      ],
    },
    {
      heading: '8. Security',
      blocks: [
        'Data is encrypted in transit, and database rules let each user read only their own records. Secret keys are kept only on our servers.',
      ],
    },
    {
      heading: '9. Changes',
      blocks: [
        'If something important changes, we tell you in the app and ask for consent again when needed.',
      ],
    },
  ],
});

const TRADEMARKS_KO =
  'Study On은 College Board, ACT Education Corp., ETS, 일본영어검정협회와 제휴 관계가 없고 이 기관들의 보증을 받지 않았습니다. SAT®는 College Board, ACT®는 ACT Education Corp., TOEIC®과 TOEFL®은 ETS, 영검(EIKEN)은 일본영어검정협회의 상표입니다. 앱의 문제는 직접 만든 것이며 공식 시험 문제가 아닙니다.';
const TRADEMARKS_EN =
  'Study On is not affiliated with or endorsed by the College Board, ACT Education Corp., ETS or the Eiken Foundation of Japan. SAT® is a trademark of the College Board, ACT® of ACT Education Corp., TOEIC® and TOEFL® of ETS, and EIKEN of the Eiken Foundation of Japan. Our questions are original and are not official test questions.';

const termsKo = (o: Operator): LegalDocument => ({
  title: '이용약관',
  intro: `이 약관은 ${o.name}(이하 ‘운영자’)이 제공하는 Study On 앱을 쓰는 조건입니다. 시행일: ${LEGAL_VERSION}`,
  sections: [
    {
      heading: '1. 이용 연령과 보호자 동의',
      blocks: [
        '만 13세 이상만 앱을 쓸 수 있습니다. 사는 나라의 기준 나이보다 어리면 보호자의 승인이 필요하고, 만 18세 미만이 AI 기능을 쓰려면 보호자의 동의가 따로 필요합니다.',
        '미성년자는 보호자와 함께 이 약관을 읽고 보호자의 허락을 받아 이용해 주세요. 미성년자가 보호자의 동의 없이 유료 상품을 산 경우, 법이 정한 대로 본인이나 보호자가 취소할 수 있습니다.',
        '생년월일과 국가는 사실대로 입력해야 합니다. 사실과 다르면 계정 이용을 멈출 수 있습니다.',
      ],
    },
    {
      heading: '2. 서비스',
      blocks: [
        '앱은 SAT, ACT, TOEIC, 영검 2급의 연습 문제, 진단, 모의고사, 복습, 단어 학습과 AI 튜터를 제공합니다. 시험의 일부 영역은 다루지 않을 수 있으며 앱에 표시합니다. 예상 점수는 연습 결과로 계산한 추정치이고 공식 점수나 결과를 보장하지 않습니다.',
        TRADEMARKS_KO,
      ],
    },
    {
      heading: '3. 유료 구독',
      blocks: [
        [
          '무료 이용에는 하루 새 문제 수와 AI 튜터 횟수에 한도가 있습니다. 복습에는 한도가 없습니다.',
          '구독은 App Store나 Google Play에서 결제되고, 기간이 끝나기 24시간 전까지 해지하지 않으면 자동으로 갱신됩니다.',
          '해지와 관리는 스토어의 계정 설정에서 합니다. 앱이나 계정을 지워도 구독은 해지되지 않습니다.',
          '환불은 스토어의 정책과 이용자가 사는 나라의 소비자 보호법을 따릅니다.',
        ],
      ],
    },
    {
      heading: '4. 지켜야 할 것',
      blocks: [
        [
          '한도를 피하거나, 다른 사람의 정보에 접근하거나, 서비스를 방해하지 않습니다.',
          '문제와 해설을 복사해 퍼뜨리거나 팔지 않습니다.',
          'AI가 쓴 글을 자기 과제로 내거나 시험에서 부정행위에 쓰지 않습니다.',
          '법에 어긋나거나 남을 해치는 내용, 다른 사람의 개인정보를 올리지 않습니다.',
        ],
      ],
    },
    {
      heading: '5. AI가 만든 내용',
      blocks: [
        'AI의 설명과 일부 문제에는 틀린 내용이 있을 수 있습니다. 정답은 앱의 정답표로 판정합니다. 오류를 찾으면 앱의 신고 버튼으로 알려 주세요.',
      ],
    },
    {
      heading: '6. 콘텐츠의 권리',
      blocks: [
        '앱의 문제, 해설, 디자인, 소프트웨어의 권리는 운영자나 권리를 허락한 사람에게 있습니다. 이용자는 자기 공부를 위해서만 쓸 수 있습니다.',
      ],
    },
    {
      heading: '7. 계정 종료',
      blocks: [
        '프로필 › 계정 삭제에서 언제든 계정을 지울 수 있습니다. 약관을 크게 어기면 이유를 알리고 이용을 제한할 수 있습니다.',
      ],
    },
    {
      heading: '8. 책임',
      blocks: [
        '운영자는 서비스를 안정적으로 제공하려고 노력하지만, 오류나 중단이 전혀 없다고 보장하지는 않습니다. 운영자의 고의나 과실로 생긴 손해에 대한 책임과 소비자 보호법이 정한 이용자의 권리는 이 약관으로 줄어들지 않습니다.',
      ],
    },
    {
      heading: '9. 약관 변경과 적용 법',
      blocks: [
        '중요한 내용이 바뀌면 시행 전에 앱에서 알리고 다시 동의를 받습니다. 이 약관에는 운영자가 있는 나라의 법이 적용되며, 이용자가 사는 나라의 소비자 보호법이 더 유리하면 그 법을 따릅니다.',
      ],
    },
    { heading: '10. 문의', blocks: [[o.name, o.address, o.email]] },
  ],
});

const termsEn = (o: Operator): LegalDocument => ({
  title: 'Terms of Use',
  intro: `These are the terms for using the Study On app, provided by ${o.name} ("we"). Effective: ${LEGAL_VERSION}`,
  sections: [
    {
      heading: '1. Age and guardian consent',
      blocks: [
        'You must be at least 13 to use the app. If you are younger than the age set for your country, a parent or guardian must approve your account. If you are under 18, a parent or guardian must separately agree before you can use the AI features.',
        'If you are a minor, read these terms with a parent or guardian and use the app with their permission. If a minor buys a paid plan without that permission, the minor or the guardian may cancel it as the law allows.',
        'Give your true date of birth and country. We may suspend an account if they are false.',
      ],
    },
    {
      heading: '2. The service',
      blocks: [
        'The app offers practice questions, diagnostics, mock tests, reviews, vocabulary study and an AI tutor for the SAT, ACT, TOEIC and EIKEN Grade 2. Some parts of these tests may not be covered, and the app shows which. Predicted scores are estimates from your practice. They are not official scores and do not guarantee a result.',
        TRADEMARKS_EN,
      ],
    },
    {
      heading: '3. Subscriptions',
      blocks: [
        [
          'The free plan has a daily limit on new questions and AI tutor messages. Reviews are unlimited.',
          'Subscriptions are paid through the App Store or Google Play and renew automatically unless you cancel at least 24 hours before the period ends.',
          'Manage or cancel in your store account settings. Deleting the app or your account does not cancel a subscription.',
          'Refunds follow the store’s policy and the consumer law where you live.',
        ],
      ],
    },
    {
      heading: '4. Rules',
      blocks: [
        [
          'Do not get around limits, access other people’s data or disrupt the service.',
          'Do not copy, distribute or sell our questions or explanations.',
          'Do not submit AI writing as your own work or use the app to cheat in a test.',
          'Do not post content that is unlawful, harmful or contains other people’s personal data.',
        ],
      ],
    },
    {
      heading: '5. AI content',
      blocks: [
        'AI explanations and some questions can contain mistakes. Correct answers are decided by our answer key. Please report errors with the report button in the app.',
      ],
    },
    {
      heading: '6. Our content',
      blocks: [
        'The questions, explanations, design and software belong to us or our licensors. You may use them only for your own study.',
      ],
    },
    {
      heading: '7. Ending your account',
      blocks: [
        'You can delete your account at any time in Profile › Delete account. If you seriously break these terms, we may restrict your account and will tell you why.',
      ],
    },
    {
      heading: '8. Liability',
      blocks: [
        'We work to keep the service reliable but cannot promise that it will never have errors or interruptions. Nothing in these terms reduces our liability for harm we cause intentionally or negligently, or the rights consumer law gives you.',
      ],
    },
    {
      heading: '9. Changes and governing law',
      blocks: [
        'If something important changes, we tell you in the app before it takes effect and ask you to agree again. The law of the country where we are based applies, unless the consumer law where you live protects you better.',
      ],
    },
    {
      heading: '10. Contact',
      blocks: [
        [o.name, o.address, o.email],
        'For purchases on iOS, Apple’s Standard End User License Agreement also applies: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
      ],
    },
  ],
});

const DOCUMENTS: Record<LegalKind, Record<LegalLanguage, (o: Operator) => LegalDocument>> = {
  terms: { ko: termsKo, en: termsEn },
  privacy: { ko: privacyKo, en: privacyEn },
};
