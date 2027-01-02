import { useTranslation } from 'react-i18next';

import { MathText } from './MathText';
import { Sheet } from './Sheet';
import { Text } from '@/components/Text';

/** 수학 공식 참고표 (실전 시험처럼 문제 풀이 중 열어 볼 수 있다). 일반적인 수학 공식만 담는다 */
export const FORMULAS = [
  'Circle: $A = \\pi r^2$, $C = 2\\pi r$',
  'Rectangle: $A = \\ell w$',
  'Triangle: $A = \\tfrac{1}{2}bh$',
  'Pythagorean theorem: $c^2 = a^2 + b^2$',
  'Special right triangles: $x,\\ x\\sqrt{3},\\ 2x$ (30°–60°–90°) and $s,\\ s,\\ s\\sqrt{2}$ (45°–45°–90°)',
  'Rectangular prism: $V = \\ell w h$',
  'Cylinder: $V = \\pi r^2 h$',
  'Sphere: $V = \\tfrac{4}{3}\\pi r^3$',
  'Cone: $V = \\tfrac{1}{3}\\pi r^2 h$',
  'Pyramid: $V = \\tfrac{1}{3}\\ell w h$',
  'A circle has $360°$ of arc, or $2\\pi$ radians.',
  'The angles of a triangle add up to $180°$.',
].join('\n\n');

export function ReferenceSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  return (
    <Sheet visible={visible} title={t('tools.referenceTitle')} onClose={onClose}>
      <Text className="text-sm text-neutral-500 dark:text-neutral-400">
        {t('tools.referenceBody')}
      </Text>
      <MathText text={FORMULAS} fontSize={16} />
    </Sheet>
  );
}
