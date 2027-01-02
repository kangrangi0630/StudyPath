// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    // 글꼴(Pretendard)이 빠지지 않게 Text·TextInput은 '@/components/Text'에서 가져온다
    files: ['app/**/*.tsx', 'src/**/*.tsx'],
    ignores: ['src/components/Text.tsx', '**/__tests__/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-native',
              importNames: ['Text', 'TextInput'],
              message: "Use Text/TextInput from '@/components/Text' (Pretendard).",
            },
          ],
        },
      ],
    },
  },
  {
    ignores: [
      'dist/*',
      '.expo/*',
      'ios/*',
      'android/*',
      'supabase/functions/*',
      'scripts/tutor-eval.ts',
      'scripts/ai-quality/**',
    ],
  },
]);
