// 화면 점검용 가짜 Claude 응답. 진짜 AI가 아니라 정해 둔 글이다: 품질은 이것으로 확인할 수 없다.
// 요청의 JSON 스키마를 보고 어떤 함수가 불렀는지 알아낸다.
const between = (text, tag) => text.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1];

function answer(body) {
  const props = body.output_config?.format?.schema?.properties;
  if (!props) return CHAT;
  const content = body.messages.at(-1).content;
  const text = typeof content === 'string' ? content : content.map((b) => b.text ?? '').join('');
  const tag = props.misconception_id?.enum?.[0] ?? 'none';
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

앞뒤를 각각 읽어 보고 둘 다 완전한 문장이면 쓸 수 있어요. 이 문장은 어떨까요? *She studied all night; and passed.*`;

const usage = { input_tokens: 1, output_tokens: 1 };

export async function fakeAi(body, res) {
  const text = answer(body);
  if (text === null) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    return res.end('{"type":"error","error":{"type":"api_error","message":"no fake answer"}}');
  }
  const message = { id: 'msg_dev', type: 'message', role: 'assistant', model: body.model };
  if (!body.stream) {
    await new Promise((r) => setTimeout(r, 1200));
    res.writeHead(200, { 'Content-Type': 'application/json' });
    const content = [{ type: 'text', text }];
    return res.end(
      JSON.stringify({ ...message, content, stop_reason: 'end_turn', stop_sequence: null, usage }),
    );
  }
  res.writeHead(200, { 'Content-Type': 'text/event-stream' });
  const send = (data) => res.write(`event: ${data.type}\ndata: ${JSON.stringify(data)}\n\n`);
  send({
    type: 'message_start',
    message: { ...message, content: [], stop_reason: null, stop_sequence: null, usage },
  });
  send({ type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } });
  for (const part of text.match(/[\s\S]{1,12}/g)) {
    send({ type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: part } });
    await new Promise((r) => setTimeout(r, 30));
  }
  send({ type: 'content_block_stop', index: 0 });
  send({
    type: 'message_delta',
    delta: { stop_reason: 'end_turn', stop_sequence: null },
    usage: { output_tokens: 1 },
  });
  send({ type: 'message_stop' });
  res.end();
}
