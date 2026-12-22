// KaTeX의 모양(CSS)과 글꼴을 앱 안에 넣는다. 인터넷이 없어도 수식이 제대로 보이게 하기 위해서다.
// katex 버전을 올리면 다시 실행한다: node scripts/build-katex.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const KATEX = join(ROOT, 'node_modules/katex');
const { version } = JSON.parse(readFileSync(join(KATEX, 'package.json'), 'utf8'));
const FONTS = [
  'Main-Regular',
  'Math-Italic',
  'Main-Bold',
  'Main-Italic',
  'AMS-Regular',
  'Size1-Regular',
  'Size2-Regular',
  'Size3-Regular',
  'Size4-Regular',
];
const css = readFileSync(join(KATEX, 'dist/katex.min.css'), 'utf8').replace(
  /@font-face\{[^}]*\}/g,
  '',
);
const fonts = FONTS.map((name) => {
  const data = readFileSync(join(KATEX, `dist/fonts/KaTeX_${name}.woff2`)).toString('base64');
  return `  '${name}':\n    '${data}',`;
});
writeFileSync(
  join(ROOT, 'src/lib/katexAssets.ts'),
  `// 자동 생성: node scripts/build-katex.mjs (직접 고치지 않는다)
// KaTeX ${version}, MIT License, Copyright (c) Khan Academy and other contributors
export const KATEX_VERSION = '${version}';
export const KATEX_CSS = ${JSON.stringify(css)};
/** woff2, base64 */
export const KATEX_FONTS = {
${fonts.join('\n')}
} as const;
`,
);
