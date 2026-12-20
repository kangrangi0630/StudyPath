/**
 * 문제 텍스트의 수식 처리.
 *
 * 형식: 인라인 수식은 `$...$`, 블록 수식은 `$$...$$`. 글자 그대로의 달러는 `\$`.
 * 수식은 KaTeX로 앱 안에서 HTML로 바꾸고(네트워크 불필요), WebView에서 보여준다.
 * 수식이 없는 텍스트는 WebView 없이 일반 Text로 그린다.
 */
import katex from 'katex';

import { splitEmphasis } from './emphasis';

export type MathSegment =
  { type: 'text'; value: string } | { type: 'math'; value: string; display: boolean };

/** 텍스트를 일반 글자와 수식 조각으로 나눈다. 닫히지 않은 `$`는 글자로 둔다 */
export function splitMath(input: string): MathSegment[] {
  const segments: MathSegment[] = [];
  let text = '';
  let i = 0;

  const pushText = () => {
    if (text) segments.push({ type: 'text', value: text });
    text = '';
  };

  while (i < input.length) {
    const ch = input[i];
    if (ch === '\\' && input[i + 1] === '$') {
      text += '$';
      i += 2;
      continue;
    }
    if (ch === '$') {
      const display = input[i + 1] === '$';
      const open = display ? 2 : 1;
      const close = findClosing(input, i + open, display);
      if (close !== -1) {
        pushText();
        segments.push({ type: 'math', value: input.slice(i + open, close), display });
        i = close + open;
        continue;
      }
    }
    text += ch;
    i += 1;
  }
  pushText();
  return segments;
}

function findClosing(input: string, from: number, display: boolean): number {
  for (let j = from; j < input.length; j += 1) {
    if (input[j] === '\\') {
      j += 1;
      continue;
    }
    if (input[j] === '$' && (!display || input[j + 1] === '$')) return j;
  }
  return -1;
}

export function hasMath(segments: readonly MathSegment[]): boolean {
  return segments.some((s) => s.type === 'math');
}

/** 수식 없는 텍스트로 합친다 (`\$`는 이미 `$`로 바뀌어 있음) */
export function plainText(segments: readonly MathSegment[]): string {
  return segments.map((s) => s.value).join('');
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** 본문 HTML 조각. 글자는 이스케이프하고 줄바꿈은 <br>로 */
export function renderMathBody(segments: readonly MathSegment[]): string {
  return segments
    .map((segment) =>
      segment.type === 'text'
        ? splitEmphasis(segment.value)
            .map((run) => {
              const html = escapeHtml(run.text).replace(/\n/g, '<br>');
              if (run.bold) return `<strong>${html}</strong>`;
              if (run.italic) return `<em>${html}</em>`;
              return html;
            })
            .join('')
        : katex.renderToString(segment.value, {
            displayMode: segment.display,
            throwOnError: false,
            trust: false,
            output: 'html',
          }),
    )
    .join('');
}

export type MathDocumentStyle = {
  color: string;
  fontSize: number;
  lineHeight: number;
};

/**
 * WebView에 넣을 전체 HTML. 높이를 앱에 알려 자동으로 맞춘다.
 * KaTeX CSS·글꼴은 설치된 버전과 같은 CDN 파일을 쓴다 (오프라인 캐시는 이후 단계).
 */
export function mathDocument(body: string, style: MathDocumentStyle): string {
  const css = `https://cdn.jsdelivr.net/npm/katex@${katex.version}/dist/katex.min.css`;
  return `<!DOCTYPE html><html><head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<link rel="stylesheet" href="${css}">
<style>
html,body{margin:0;padding:0;background:transparent;}
body{color:${style.color};font:${style.fontSize}px/${style.lineHeight} -apple-system,system-ui,Roboto,sans-serif;-webkit-text-size-adjust:100%;overflow-wrap:break-word;}
.katex{font-size:1.05em;}
.katex-display{margin:.4em 0;overflow-x:auto;overflow-y:hidden;}
</style></head><body><div id="c">${body}</div>
<script>
(function(){
  var last=0;
  function post(){var h=Math.ceil(document.getElementById('c').getBoundingClientRect().height);
    if(h!==last){last=h;window.ReactNativeWebView.postMessage(String(h));}}
  if(window.ResizeObserver){new ResizeObserver(post).observe(document.getElementById('c'));}
  window.addEventListener('load',post);
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(post);}
  post();
})();
</script></body></html>`;
}
