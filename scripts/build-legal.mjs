#!/usr/bin/env node
// 웹에 올릴 페이지를 dist/web/에 만든다: 홈, 개인정보 처리방침, 이용약관(앱과 같은 원본), 보호자 동의.
//   npm run legal:build          (.env의 운영자 정보와 서버 주소를 쓴다)
// 이 폴더를 그대로 웹에 올린다. Google 로그인 게시, 스토어 제출, 보호자 동의 메일에 이 주소가 필요하다.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { isOperatorComplete, legalDocument } from '../src/features/legal/content.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = 'dist/web';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function article(kind, language, operator) {
  const doc = legalDocument(kind, language, operator);
  const block = (b) =>
    typeof b === 'string'
      ? `<p>${esc(b)}</p>`
      : `<ul>${b.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
  return `<article id="${language}" lang="${language}">
<h1>${esc(doc.title)}</h1>
<p>${esc(doc.intro)}</p>
${doc.sections.map((s) => `<h2>${esc(s.heading)}</h2>\n${s.blocks.map(block).join('\n')}`).join('\n')}
</article>`;
}

export function buildLegalPage(kind, operator) {
  const title = legalDocument(kind, 'en', operator).title;
  return `<!doctype html>
<!-- scripts/build-legal.mjs가 만든 파일. 직접 고치지 말고 src/features/legal/content.ts를 고친다. -->
<html lang="ko">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Study On · ${esc(title)}</title>
<style>
:root { color-scheme: light dark; }
body { font: 17px/1.65 -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans', sans-serif; margin: 0 auto; max-width: 720px; padding: 24px 20px 64px; }
h1 { font-size: 28px; line-height: 1.3; }
h2 { font-size: 19px; margin-top: 32px; }
li { margin: 6px 0; }
article + article { border-top: 1px solid color-mix(in srgb, CanvasText 20%, transparent); margin-top: 56px; padding-top: 24px; }
</style>
</head>
<body>
<nav><a href="#ko">한국어</a> · <a href="#en">English</a></nav>
${article(kind, 'ko', operator)}
${article(kind, 'en', operator)}
</body>
</html>
`;
}

/** 구글 로그인 게시 심사 등이 요구하는 홈페이지. 앱 소개와 문서 링크만 둔다 */
function buildHome(operator) {
  const contact = operator.email
    ? `<p><a href="mailto:${esc(operator.email)}">${esc(operator.email)}</a></p>`
    : '';
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Study On</title>
<style>:root { color-scheme: light dark; } body { font: 17px/1.65 -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans', sans-serif; margin: 0 auto; max-width: 720px; padding: 48px 20px; }</style>
</head>
<body>
<h1>Study On</h1>
<p>SAT, ACT, TOEIC, 영검을 준비하는 만 13세 이상 학생을 위한 학습 앱입니다.</p>
<p>A study app for students aged 13 and up preparing for the SAT, ACT, TOEIC and EIKEN.</p>
<p><a href="privacy.html">개인정보 처리방침 · Privacy Policy</a><br /><a href="terms.html">이용약관 · Terms of Use</a></p>
${contact}
<p><small>Study On is not affiliated with or endorsed by the College Board, ACT Education Corp., ETS or the Eiken Foundation of Japan.</small></p>
</body>
</html>
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const env = join(ROOT, '.env');
  if (existsSync(env)) process.loadEnvFile(env);
  const operator = {
    name: process.env.EXPO_PUBLIC_OPERATOR_NAME ?? '',
    address: process.env.EXPO_PUBLIC_OPERATOR_ADDRESS ?? '',
    email: process.env.EXPO_PUBLIC_SUPPORT_EMAIL ?? '',
  };
  const server = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
  const guardian = readFileSync(join(ROOT, 'docs/web/guardian-consent.html'), 'utf8').replace(
    'https://<project-ref>.supabase.co',
    server || 'https://<project-ref>.supabase.co',
  );
  mkdirSync(join(ROOT, OUT), { recursive: true });
  for (const [name, html] of Object.entries({
    'index.html': buildHome(operator),
    'privacy.html': buildLegalPage('privacy', operator),
    'terms.html': buildLegalPage('terms', operator),
    'guardian-consent.html': guardian,
  })) {
    writeFileSync(join(ROOT, OUT, name), html);
    console.log(`✓ wrote ${OUT}/${name}`);
  }
  if (!isOperatorComplete(operator)) {
    console.warn(
      '⚠️  운영자 이름·주소·이메일이 비어 있습니다. 게시하기 전에 .env의 EXPO_PUBLIC_OPERATOR_NAME, EXPO_PUBLIC_OPERATOR_ADDRESS, EXPO_PUBLIC_SUPPORT_EMAIL을 채우세요.',
    );
  }
  if (!server)
    console.warn('⚠️  EXPO_PUBLIC_SUPABASE_URL이 비어 보호자 동의 페이지가 동작하지 않습니다.');
}
