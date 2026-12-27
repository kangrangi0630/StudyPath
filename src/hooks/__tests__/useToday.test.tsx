import { act, render, screen } from '@testing-library/react-native';
import { AppState, Text } from 'react-native';

import { useToday } from '../useToday';

const Today = () => <Text>{useToday()}</Text>;

describe('useToday', () => {
  let resume: (state: string) => void = () => undefined;
  beforeEach(() => {
    jest.useFakeTimers({ now: new Date(2026, 11, 28, 23, 59, 50) });
    jest.spyOn(AppState, 'addEventListener').mockImplementation(((
      _: string,
      listener: (state: string) => void,
    ) => {
      resume = listener;
      return { remove: () => undefined };
    }) as never);
  });
  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  test('앱을 켜 둔 채 자정이 지나면 날짜가 바뀐다', async () => {
    await render(<Today />);
    expect(screen.getByText('2026-12-28')).toBeTruthy();
    await act(async () => jest.advanceTimersByTime(40_000));
    expect(screen.getByText('2026-12-29')).toBeTruthy();
  });

  test('며칠 뒤 앱으로 돌아오면 바로 그날이 된다', async () => {
    await render(<Today />);
    await act(async () => {
      jest.setSystemTime(new Date(2026, 11, 31, 8, 0));
      resume('active');
    });
    expect(screen.getByText('2026-12-31')).toBeTruthy();
  });
});
