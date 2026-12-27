// 화면 점검용 가짜 AI 응답 (OpenAI Responses API 모양). 진짜 AI가 아니라 정해 둔 글이다: 품질은 이것으로 확인할 수 없다.
// 요청의 JSON 스키마를 보고 어떤 함수가 불렀는지 알아낸다.
const between = (text, tag) => text.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1];

function answer(body) {
  const props = body.text?.format?.schema?.properties;
  if (!props) return CHAT;
  const content = body.input.at(-1).content;
  const text = typeof content === 'string' ? content : content.map((b) => b.text ?? '').join('');
  const tag = props.misconception_id?.enum?.[0] ?? 'none';
  if (props['1']) {
    // 읽기 도움 옮기기: 번호와 빈칸만 맞춘 글
    const lines = text.match(/^\d+\. \[.*$/gm) ?? [];
    const made = lines.map((line) => {
      const ko = line.split('| KO: ')[1] ?? '';
      return [
        line.split('.')[0],
        `[点検用] 訳文${' ______'.repeat(ko.split('______').length - 1)}`,
      ];
    });
    return JSON.stringify(Object.fromEntries(made));
  }
  if (props.steps) {
    return JSON.stringify({
      verdict: 'flawed',
      steps: [
        { text: '$3(x - 4) = 18$', ok: true },
        { text: '$3x - 4 = 18$', ok: false },
        { text: '$3x = 22$', ok: false },
      ],
      summary: '[점검용 답] 식은 잘 세웠는데, 괄호를 풀 때 한 항을 빠뜨렸어요.',
      broke_at: '$3x - 4 = 18$',
      why: '$3$은 괄호 안의 모든 항에 곱해야 해요. $-4$에도 곱하면 $-12$가 돼요.',
      fix: '괄호를 풀 때 화살표를 두 개 그려서 $3 \\cdot x$와 $3 \\cdot (-4)$를 따로 써 보세요.',
      weak_concept: '분배법칙 (distributive property)',
      misconception_id: tag,
    });
  }
  if (props.why_wrong) {
    const passage = between(text, 'passage') ?? '';
    return JSON.stringify({
      tempting: '[점검용 답] 지문에 나온 단어가 그대로 보여서 맞다고 느꼈을 수 있어요.',
      why_wrong: '이 선지는 지문보다 더 강하게 말해요. 지문은 가능성만 말하고 단정하지 않아요.',
      evidence: passage.split(/(?<=\.)\s/)[0] ?? '',
      weak_point: '주장의 범위 구별하기 (scope)',
      next_time:
        'always, only, prove 같은 강한 단어가 있으면 지문에 같은 세기의 말이 있는지 찾아보세요.',
      misconception_id: tag,
    });
  }
  if (Object.keys(props).length === 1 && props.misconception_id) {
    return JSON.stringify({ misconception_id: tag });
  }
  return null;
}

const CHAT = `[점검용 답] 좋은 질문이에요. **세미콜론(semicolon)**은 혼자서도 문장이 되는 두 절을 이어 줘요.

- 맞음: *The lab closed early; the storm had arrived.*
- 틀림: *Because the storm had arrived; the lab closed.*

수식도 볼게요: $3(x-4)=18$이면 $x-4=6$이고, 그래서 $x=10$이에요.

앞뒤를 각각 읽어 보고 둘 다 완전한 문장이면 쓸 수 있어요. 이 문장은 어떨까요? *She studied all night; and passed.*`;

export async function fakeAi(body, res) {
  const text = answer(body);
  if (text === null) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end('{"error":{"type":"invalid_request_error","message":"no fake answer"}}');
  }
  const part = { type: 'output_text', text, annotations: [] };
  const item = { id: 'msg_dev', type: 'message', role: 'assistant', status: 'completed' };
  const response = {
    id: 'resp_dev',
    object: 'response',
    model: body.model,
    status: 'completed',
    output: [{ ...item, content: [part] }],
    usage: { input_tokens: 1000, output_tokens: 200, total_tokens: 1200 },
  };
  if (!body.stream) {
    await new Promise((r) => setTimeout(r, 1200));
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(response));
  }
  res.writeHead(200, { 'Content-Type': 'text/event-stream' });
  const send = (data) => res.write(`event: ${data.type}\ndata: ${JSON.stringify(data)}\n\n`);
  send({ type: 'response.created', response: { ...response, status: 'in_progress', output: [] } });
  for (const delta of text.match(/[\s\S]{1,12}/g)) {
    send({
      type: 'response.output_text.delta',
      item_id: item.id,
      output_index: 0,
      content_index: 0,
      delta,
    });
    await new Promise((r) => setTimeout(r, 30));
  }
  send({ type: 'response.completed', response });
  res.end();
}
