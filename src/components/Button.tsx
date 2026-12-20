import { ActivityIndicator, Text, View } from 'react-native';

import { Icon, type IconName } from './Icon';
import { PressScale } from './motion';
import { colors } from './theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'link' | 'inverse' | 'ai';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
  size?: 'md' | 'lg';
};

const container: Record<Variant, string> = {
  primary: 'bg-brand',
  secondary: 'bg-brand-soft dark:bg-indigo-950',
  ghost: 'border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900',
  link: '',
  inverse: 'bg-white',
  ai: 'bg-ai',
};

const text: Record<Variant, string> = {
  primary: 'text-white',
  secondary: 'text-brand dark:text-indigo-200',
  ghost: 'text-ink dark:text-white',
  link: 'text-brand',
  inverse: 'text-brand-deep',
  ai: 'text-white',
};

const iconColor: Record<Variant, string> = {
  primary: colors.white,
  secondary: colors.brand,
  ghost: colors.ink,
  link: colors.brand,
  inverse: colors.brandDeep,
  ai: colors.white,
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled,
  loading,
  size = 'md',
}: ButtonProps) {
  const inactive = disabled || loading;
  return (
    <PressScale
      accessibilityLabel={label}
      accessibilityState={{ busy: loading }}
      disabled={inactive}
      onPress={onPress}
      hapticOnPress={variant !== 'link'}
      scaleTo={variant === 'link' ? 0.98 : 0.96}
      className={`flex-row items-center justify-center rounded-2xl px-5 ${
        size === 'lg' ? 'min-h-[56px]' : 'min-h-[48px]'
      } ${container[variant]}`}
      innerStyle={inactive ? { opacity: 0.5 } : undefined}
    >
      {loading ? (
        <ActivityIndicator color={iconColor[variant]} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon ? <Icon name={icon} size={18} color={iconColor[variant]} /> : null}
          <Text className={`font-bold ${size === 'lg' ? 'text-lg' : 'text-base'} ${text[variant]}`}>
            {label}
          </Text>
        </View>
      )}
    </PressScale>
  );
}
