import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type SheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/** 아래에서 올라오는 시트 (iOS pageSheet) */
export function Sheet({ visible, title, onClose, children }: SheetProps) {
  const { t } = useTranslation();
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView edges={['bottom']} className="flex-1 bg-white dark:bg-neutral-950">
        <View className="flex-row items-center justify-between border-b border-neutral-200 px-5 py-2 dark:border-neutral-800">
          <Text
            accessibilityRole="header"
            className="flex-1 text-lg font-bold text-neutral-900 dark:text-white"
          >
            {title}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            className="min-h-touch min-w-touch items-center justify-center"
          >
            <Text className="text-base font-semibold text-brand">{t('common.close')}</Text>
          </Pressable>
        </View>
        <ScrollView contentContainerClassName="gap-4 p-5" keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
