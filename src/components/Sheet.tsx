import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { WindowControlsSpace } from './WindowControlsSpace';
import { Text } from '@/components/Text';

type SheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  /**
   * 안에서 끌어야 하는 내용(그래프)일 때: 시트가 스크롤하지 않고, 아래로 끌어도 닫히지 않게
   * 화면 전체로 띄운다
   */
  fixed?: boolean;
};

/** 아래에서 올라오는 시트 (iOS pageSheet) */
export function Sheet({ visible, title, onClose, children, fixed }: SheetProps) {
  const { t } = useTranslation();
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle={fixed ? 'fullScreen' : 'pageSheet'}
      onRequestClose={onClose}
    >
      <SafeAreaView
        edges={fixed ? ['top', 'bottom'] : ['bottom']}
        className="flex-1 bg-white dark:bg-neutral-950"
      >
        <View className="flex-row items-center justify-between border-b border-neutral-200 px-5 py-2 dark:border-neutral-800">
          {fixed ? <WindowControlsSpace /> : null}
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
            <Text className="text-base font-semibold text-brand dark:text-neutral-100">
              {t('common.close')}
            </Text>
          </Pressable>
        </View>
        {fixed ? (
          <View className="flex-1 px-3 py-2">{children}</View>
        ) : (
          <ScrollView contentContainerClassName="gap-4 p-5" keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        )}
      </SafeAreaView>
    </Modal>
  );
}
