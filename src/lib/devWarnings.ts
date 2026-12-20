// 개발 빌드의 경고 배너가 탭 막대를 가린다. 경고는 Metro 터미널에서 확인하고, 앱 화면에는 띄우지 않는다
// (치명적 오류 화면은 그대로 나온다)
import { LogBox } from 'react-native';

if (__DEV__) LogBox.ignoreAllLogs();
