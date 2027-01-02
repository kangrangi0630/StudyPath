import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { Sheet } from '@/components/Sheet';

import { type LegalKind, legalDocument, legalLanguage } from './content';
import { OPERATOR } from './operator';
import { Text } from '@/components/Text';

/** 약관·개인정보 처리방침 전문. 인터넷이 없어도, 로그인 전에도 볼 수 있다 */
export function LegalSheet({ kind, onClose }: { kind: LegalKind | null; onClose: () => void }) {
  const { t, i18n } = useTranslation();
  const language = legalLanguage(i18n.language);
  const doc = kind ? legalDocument(kind, language, OPERATOR) : null;
  return (
    <Sheet visible={doc !== null} title={doc?.title ?? ''} onClose={onClose}>
      {doc ? (
        <View className="mx-auto w-full max-w-2xl gap-6 pb-8">
          {language !== i18n.language ? (
            <Text className="text-sm text-neutral-500 dark:text-neutral-400">
              {t('legal.englishOnly')}
            </Text>
          ) : null}
          <Body text={doc.intro} />
          {doc.sections.map((s) => (
            <View key={s.heading} className="gap-2">
              <Text
                accessibilityRole="header"
                className="text-lg font-bold text-ink dark:text-white"
              >
                {s.heading}
              </Text>
              {s.blocks.map((block, i) =>
                typeof block === 'string' ? (
                  <Body key={i} text={block} />
                ) : (
                  <View key={i} className="gap-1.5">
                    {block.map((item) => (
                      <View key={item} className="flex-row gap-2">
                        <Text className="text-[15px] leading-6 text-neutral-400">•</Text>
                        <View className="flex-1">
                          <Body text={item} />
                        </View>
                      </View>
                    ))}
                  </View>
                ),
              )}
            </View>
          ))}
        </View>
      ) : null}
    </Sheet>
  );
}

function Body({ text }: { text: string }) {
  return (
    <Text selectable className="text-[15px] leading-6 text-neutral-700 dark:text-neutral-200">
      {text}
    </Text>
  );
}

/** 누르면 전문이 열리는 글자 링크 */
export function LegalLink({ kind, label }: { kind: LegalKind; label?: string }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        accessibilityRole="link"
        onPress={() => setOpen(true)}
        className="min-h-touch min-w-touch justify-center"
      >
        <Text className="text-sm font-semibold text-brand underline dark:text-neutral-100">
          {label ?? t(kind === 'terms' ? 'profile.terms' : 'profile.privacy')}
        </Text>
      </Pressable>
      <LegalSheet kind={open ? kind : null} onClose={() => setOpen(false)} />
    </>
  );
}
