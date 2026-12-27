const mockRpc = jest.fn((..._: unknown[]) => Promise.resolve({ error: null }));
jest.mock('@/lib/supabase', () => ({ supabase: { rpc: (...a: unknown[]) => mockRpc(...a) } }));
jest.mock('expo-constants', () => ({ expoConfig: { version: '1.0.0' } }));

type Module = typeof import('../errorReport');

function load(): Module {
  process.env.EXPO_PUBLIC_SUPABASE_URL = 'http://127.0.0.1:54321';
  let loaded: Module | undefined;
  jest.isolateModules(() => {
    loaded = jest.requireActual<Module>('../errorReport');
  });
  return loaded!;
}

describe('오류 기록', () => {
  beforeEach(() => mockRpc.mockClear());

  test('학생이 쓴 글, 이메일, id, 숫자는 지운다', () => {
    const { describeError } = load();
    expect(
      describeError(
        new TypeError(
          'bad "my answer" of kim@example.com 0a1cec28-0b54-446a-bfd5-7c38a9ef5c2f at https://a.b/c?x=1 line 42',
        ),
      ),
    ).toBe('TypeError: bad <text> of <email> <id> at <url> line #');
    expect(describeError({ code: '42501', message: 'permission denied' })).toBe(
      '42501: permission denied',
    );
    expect(describeError('plain')).toBe('Error: plain');
  });

  test('같은 오류는 한 번만 보내고, 끊긴 인터넷과 하루 한도는 보내지 않는다', () => {
    const { reportError } = load();
    reportError(new Error('boom'), 'home');
    reportError(new Error('boom'), 'home');
    reportError(new TypeError('Network request failed'), 'home');
    reportError(new Error('tutor_limit'), 'tutor');
    reportError({ code: 'P0001', message: 'daily question limit reached' }, 'save');
    expect(mockRpc).toHaveBeenCalledTimes(1);
    expect(mockRpc).toHaveBeenCalledWith('report_app_error', {
      p_platform: 'ios',
      p_app_version: '1.0.0',
      p_place: 'home',
      p_message: 'Error: boom',
    });
  });

  test('한 번 켠 동안 20개까지만 보낸다', () => {
    const { reportError } = load();
    for (let i = 0; i < 40; i++) reportError(new Error('e' + 'x'.repeat(i)), 'home');
    expect(mockRpc).toHaveBeenCalledTimes(20);
  });

  test('화면 밖 오류를 세고 원래 처리도 그대로 한다', () => {
    const { watchGlobalErrors } = load();
    const previous = jest.fn();
    let handler: (e: unknown, fatal?: boolean) => void = previous;
    watchGlobalErrors({
      ErrorUtils: { getGlobalHandler: () => handler, setGlobalHandler: (h) => (handler = h) },
    });
    const error = new Error('late');
    handler(error, true);
    expect(previous).toHaveBeenCalledWith(error, true);
    expect(mockRpc).toHaveBeenCalledWith(
      'report_app_error',
      expect.objectContaining({ p_place: 'fatal' }),
    );
  });
});
