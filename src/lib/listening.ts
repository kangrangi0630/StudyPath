/**
 * 듣기 문제 대본을 기기 음성(expo-speech)으로 들려준다.
 * 대본 형식: 한 줄에 한 번 말하기. `W: …` / `M: …`는 여자·남자 화자, 표시가 없으면 내레이션.
 */
import { requireOptionalNativeModule } from 'expo';
import { Platform } from 'react-native';

export type Speaker = 'W' | 'M' | 'N';
export type ScriptLine = { speaker: Speaker; text: string };

export function parseScript(script: string): ScriptLine[] {
  return script
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = /^([WM]):\s*(.+)$/.exec(line);
      return match
        ? { speaker: match[1] as Speaker, text: match[2] }
        : { speaker: 'N', text: line };
    });
}

/** 대본 뒤에 이어 읽을 줄: 질문, 그리고 선택지까지 들려주는 유형이면 선택지 */
export function listeningLines(
  question: { passage: string; stem: string; choices: { id: string; text: string }[] | null },
  heardChoices: boolean,
): ScriptLine[] {
  const lines = parseScript(question.passage);
  if (heardChoices) {
    for (const c of question.choices ?? []) {
      lines.push({ speaker: 'N', text: `${c.id}. ${c.text}` });
    }
    return lines;
  }
  return [...lines, { speaker: 'N', text: question.stem }];
}

type SpeechModule = typeof import('expo-speech');

/** 옛 빌드에는 음성 모듈이 없다. 없으면 null (화면은 대본을 글로 보여준다) */
function loadSpeech(): SpeechModule | null {
  const available =
    Platform.OS === 'web'
      ? typeof globalThis !== 'undefined' && 'speechSynthesis' in globalThis
      : requireOptionalNativeModule('ExpoSpeech') !== null;
  if (!available) return null;
  // 모듈이 없는 빌드에서 import만으로 앱이 죽지 않게, 확인한 뒤에 불러온다
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require('expo-speech') as SpeechModule;
}

let speech: SpeechModule | null | undefined;
function getSpeech(): SpeechModule | null {
  if (speech === undefined) speech = loadSpeech();
  return speech;
}

export function canSpeak(): boolean {
  return getSpeech() !== null;
}

const VOICE_NAMES: Record<'W' | 'M', RegExp> = {
  W: /samantha|ava|allison|susan|zoe|nicky|joelle|female/i,
  M: /\b(aaron|alex|evan|nathan|tom|fred|male)\b/i,
};
let voices: Promise<Partial<Record<Speaker, string>>> | null = null;

/** 화자마다 다른 영어 음성을 고른다. 못 찾으면 높낮이로만 구분한다 */
function pickVoices(module: SpeechModule) {
  voices ??= module
    .getAvailableVoicesAsync()
    .then((all) => {
      const english = all.filter((v) => v.language?.replace('_', '-') === 'en-US');
      const find = (re: RegExp) => english.find((v) => re.test(v.name))?.identifier;
      return { W: find(VOICE_NAMES.W), M: find(VOICE_NAMES.M) };
    })
    .catch(() => ({}));
  return voices;
}

const PITCH: Record<Speaker, number> = { W: 1.1, M: 0.85, N: 1 };
let playId = 0;

export function stopListening() {
  playId += 1;
  void getSpeech()?.stop();
}

/** 줄을 차례로 읽는다. 끝까지 읽으면 onDone, 중간에 실패하면 onError */
export async function playListening(
  lines: readonly ScriptLine[],
  { rate = 1, onDone, onError }: { rate?: number; onDone: () => void; onError: () => void },
) {
  const module = getSpeech();
  if (!module) return onError();
  stopListening();
  const id = playId;
  const chosen = await pickVoices(module);
  const speakAt = (i: number) => {
    if (id !== playId) return;
    if (i >= lines.length) return onDone();
    const { speaker, text } = lines[i];
    module.speak(text, {
      language: 'en-US',
      voice: chosen[speaker],
      pitch: chosen[speaker] ? 1 : PITCH[speaker],
      rate,
      onDone: () => {
        setTimeout(() => speakAt(i + 1), 350);
      },
      onError: () => {
        if (id === playId) onError();
      },
    });
  };
  speakAt(0);
}
