import { SymbolView } from 'expo-symbols';
import { useColorScheme } from 'react-native';

import { colors } from './theme';
import { Text } from '@/components/Text';

// 앱에서 쓰는 아이콘 이름 → iOS SF Symbol / Android Material Symbol
const ICONS = {
  home: { ios: 'house.fill', android: 'home' },
  sparkles: { ios: 'sparkles', android: 'auto_awesome' },
  flame: { ios: 'flame.fill', android: 'local_fire_department' },
  target: { ios: 'target', android: 'my_location' },
  chart: { ios: 'chart.line.uptrend.xyaxis', android: 'trending_up' },
  play: { ios: 'play.fill', android: 'play_arrow' },
  bolt: { ios: 'bolt.fill', android: 'bolt' },
  book: { ios: 'book.fill', android: 'menu_book' },
  cards: { ios: 'rectangle.on.rectangle.angled', android: 'style' },
  bubble: { ios: 'bubble.left.and.bubble.right.fill', android: 'forum' },
  wand: { ios: 'wand.and.stars', android: 'auto_fix_high' },
  repeat: { ios: 'arrow.triangle.2.circlepath', android: 'replay' },
  calendar: { ios: 'calendar', android: 'calendar_month' },
  check: { ios: 'checkmark.circle.fill', android: 'check_circle' },
  checkmark: { ios: 'checkmark', android: 'check' },
  chevron: { ios: 'chevron.right', android: 'chevron_right' },
  lightbulb: { ios: 'lightbulb.fill', android: 'lightbulb' },
  crown: { ios: 'crown.fill', android: 'workspace_premium' },
  person: { ios: 'person.crop.circle.fill', android: 'account_circle' },
  gear: { ios: 'gearshape.fill', android: 'settings' },
  math: { ios: 'function', android: 'functions' },
  text: { ios: 'text.book.closed.fill', android: 'import_contacts' },
  clock: { ios: 'clock.fill', android: 'schedule' },
  refresh: { ios: 'arrow.clockwise', android: 'refresh' },
  warning: { ios: 'exclamationmark.triangle.fill', android: 'warning' },
  close: { ios: 'xmark', android: 'close' },
  flag: { ios: 'flag.fill', android: 'flag' },
  flagOutline: { ios: 'flag', android: 'outlined_flag' },
  bookmark: { ios: 'bookmark.fill', android: 'bookmark' },
  bookmarkOutline: { ios: 'bookmark', android: 'bookmark_border' },
  trophy: { ios: 'trophy.fill', android: 'emoji_events' },
  medal: { ios: 'medal.fill', android: 'military_tech' },
  star: { ios: 'star.fill', android: 'star' },
  bell: { ios: 'bell.fill', android: 'notifications' },
  share: { ios: 'square.and.arrow.up', android: 'share' },
  scope: { ios: 'scope', android: 'gps_fixed' },
  footprints: { ios: 'figure.walk', android: 'directions_walk' },
  mountain: { ios: 'mountain.2.fill', android: 'landscape' },
  strike: { ios: 'strikethrough', android: 'format_strikethrough' },
  eliminate: { ios: 'xmark.circle', android: 'cancel' },
  undo: { ios: 'arrow.uturn.backward.circle', android: 'undo' },
  cross: { ios: 'xmark.circle.fill', android: 'cancel' },
  arrowRight: { ios: 'arrow.right', android: 'arrow_forward' },
  arrowDown: { ios: 'arrow.down', android: 'arrow_downward' },
  timer: { ios: 'timer', android: 'timer' },
  eyeSlash: { ios: 'eye.slash', android: 'visibility_off' },
  lock: { ios: 'lock.fill', android: 'lock' },
  doc: { ios: 'doc.text.fill', android: 'description' },
  envelope: { ios: 'envelope.fill', android: 'mail' },
  signOut: { ios: 'rectangle.portrait.and.arrow.right', android: 'logout' },
  lineReader: { ios: 'text.line.first.and.arrowtriangle.forward', android: 'format_line_spacing' },
  pencil: { ios: 'pencil.and.outline', android: 'draw' },
  eraser: { ios: 'eraser.fill', android: 'ink_eraser' },
  redo: { ios: 'arrow.uturn.forward.circle', android: 'redo' },
  trash: { ios: 'trash', android: 'delete' },
  hand: { ios: 'hand.draw.fill', android: 'touch_app' },
  headphones: { ios: 'headphones', android: 'headphones' },
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 20,
  color = colors.ink,
  onLight = false,
}: {
  name: IconName;
  size?: number;
  color?: string;
  /** 어두운 화면에서도 밝은 판 위에 있는 아이콘: 먹색을 그대로 둔다 */
  onLight?: boolean;
}) {
  const icon = ICONS[name];
  // 어두운 화면: 먹색 아이콘은 밝게 (먹색 위에 먹색이 되지 않게)
  const dark = useColorScheme() === 'dark';
  const tint = dark && !onLight && (color === colors.ink || color === colors.brand) ? '#ECEEF3' : color;
  return (
    <SymbolView
      // 아이콘은 장식: 옆의 글자가 뜻을 전한다
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      name={{ ios: icon.ios, android: icon.android }}
      size={size}
      tintColor={tint}
      type="monochrome"
      fallback={<Text style={{ fontSize: size * 0.8, color: tint }}>•</Text>}
      style={{ width: size, height: size }}
    />
  );
}
