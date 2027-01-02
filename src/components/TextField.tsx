import { Platform, type TextInputProps, View } from 'react-native';
import { Text, TextInput } from '@/components/Text';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string | null;
};

/**
 * iPad의 숫자 키패드는 작은 말풍선으로 떠서 옆 글을 가리고, 버튼을 누르면 말풍선만 닫힌다
 * (버튼을 두 번 눌러야 한다). iPad에서는 화면 아래에 붙는 숫자 자판을 쓴다.
 */
const NUMBER_PAD: TextInputProps['keyboardType'] =
  Platform.OS === 'ios' && Platform.isPad ? 'numbers-and-punctuation' : 'number-pad';

export function TextField({ label, error, keyboardType, ...input }: TextFieldProps) {
  return (
    <View className="gap-1">
      <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#9ca3af"
        className={`min-h-touch rounded-xl border px-4 text-base text-neutral-900 dark:text-white ${
          error ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-700'
        }`}
        keyboardType={keyboardType === 'number-pad' ? NUMBER_PAD : keyboardType}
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
