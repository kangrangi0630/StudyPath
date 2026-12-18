import { Text, TextInput, type TextInputProps, View } from 'react-native';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string | null;
};

export function TextField({ label, error, ...input }: TextFieldProps) {
  return (
    <View className="gap-1">
      <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#9ca3af"
        className={`min-h-touch rounded-xl border px-4 text-base text-neutral-900 dark:text-white ${
          error ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-700'
        }`}
        {...input}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" className="text-sm text-red-600">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
