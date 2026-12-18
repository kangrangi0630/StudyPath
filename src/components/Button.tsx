import { ActivityIndicator, Pressable, Text } from 'react-native';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'link';
  disabled?: boolean;
  loading?: boolean;
};

const container = {
  primary: 'bg-brand',
  secondary: 'border border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900',
  link: '',
};

const text = {
  primary: 'text-white',
  secondary: 'text-neutral-900 dark:text-white',
  link: 'text-brand',
};

export function Button({ label, onPress, variant = 'primary', disabled, loading }: ButtonProps) {
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      className={`min-h-touch flex-row items-center justify-center rounded-xl px-4 ${container[variant]} ${
        inactive ? 'opacity-50' : 'active:opacity-80'
      }`}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#fff' : undefined} />
      ) : (
        <Text className={`text-base font-semibold ${text[variant]}`}>{label}</Text>
      )}
    </Pressable>
  );
}
