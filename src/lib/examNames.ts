import { EXAMS } from '@exam-content/index';

import { MORE_NAMES } from '@/lib/examNamesMore';
import i18n from '@/lib/i18n';

/**
 * 시험 영역·도메인·스킬 이름의 현지어 표기. 원본(영어)은 exam-content에 있다.
 * 비원어민 학생이 화면을 읽기 쉽게 현지어를 앞에 두고, 실제 시험 용어인 영어를 함께 보여준다.
 */
type Lang = 'ko' | 'zh-Hans' | 'ja' | 'vi';

const NAMES: Record<string, Record<Lang, string>> = {
  ...MORE_NAMES,
  'sat.rw': {
    ko: '읽기와 쓰기',
    'zh-Hans': '阅读与写作',
    ja: 'リーディング＆ライティング',
    vi: 'Đọc và Viết',
  },
  'sat.rw.info': {
    ko: '정보와 아이디어',
    'zh-Hans': '信息与观点',
    ja: '情報とアイデア',
    vi: 'Thông tin và ý tưởng',
  },
  'sat.rw.info.central-ideas': {
    ko: '중심 내용과 세부 정보',
    'zh-Hans': '中心思想与细节',
    ja: '中心的な考えと詳細',
    vi: 'Ý chính và chi tiết',
  },
  'sat.rw.info.evidence-textual': {
    ko: '근거 찾기 (글)',
    'zh-Hans': '文本证据',
    ja: '根拠（文章）',
    vi: 'Bằng chứng (văn bản)',
  },
  'sat.rw.info.evidence-quantitative': {
    ko: '근거 찾기 (도표·수치)',
    'zh-Hans': '数据证据',
    ja: '根拠（図表・数値）',
    vi: 'Bằng chứng (số liệu)',
  },
  'sat.rw.info.inferences': { ko: '추론', 'zh-Hans': '推断', ja: '推論', vi: 'Suy luận' },
  'sat.rw.craft': {
    ko: '글의 구성과 표현',
    'zh-Hans': '写作技巧与结构',
    ja: '表現と構成',
    vi: 'Kỹ thuật và cấu trúc',
  },
  'sat.rw.craft.words-in-context': {
    ko: '문맥 속 어휘',
    'zh-Hans': '语境词汇',
    ja: '文脈の中の語句',
    vi: 'Từ vựng trong ngữ cảnh',
  },
  'sat.rw.craft.structure-purpose': {
    ko: '글의 구조와 목적',
    'zh-Hans': '文章结构与目的',
    ja: '文章の構成と目的',
    vi: 'Cấu trúc và mục đích',
  },
  'sat.rw.craft.cross-text': {
    ko: '두 지문 비교',
    'zh-Hans': '跨文本联系',
    ja: '2つの文章の比較',
    vi: 'Liên kết giữa hai văn bản',
  },
  'sat.rw.expression': {
    ko: '아이디어 표현',
    'zh-Hans': '观点表达',
    ja: 'アイデアの表現',
    vi: 'Diễn đạt ý tưởng',
  },
  'sat.rw.expression.synthesis': {
    ko: '정보 종합하기',
    'zh-Hans': '修辞综合',
    ja: '情報の統合',
    vi: 'Tổng hợp thông tin',
  },
  'sat.rw.expression.transitions': {
    ko: '연결어',
    'zh-Hans': '过渡词',
    ja: 'つなぎの言葉',
    vi: 'Từ nối',
  },
  'sat.rw.conventions': {
    ko: '표준 영어 규칙',
    'zh-Hans': '标准英语规范',
    ja: '標準英語の規則',
    vi: 'Quy tắc tiếng Anh chuẩn',
  },
  'sat.rw.conventions.boundaries': {
    ko: '문장 부호와 문장 경계',
    'zh-Hans': '标点与句子边界',
    ja: '句読点と文の区切り',
    vi: 'Dấu câu và ranh giới câu',
  },
  'sat.rw.conventions.form-structure-sense': {
    ko: '어형·문장 구조·일치',
    'zh-Hans': '词形、句子结构与一致',
    ja: '語形・文構造・一致',
    vi: 'Hình thức, cấu trúc và hòa hợp',
  },
  'sat.math': { ko: '수학', 'zh-Hans': '数学', ja: '数学', vi: 'Toán' },
  'sat.math.algebra': { ko: '대수', 'zh-Hans': '代数', ja: '代数', vi: 'Đại số' },
  'sat.math.algebra.linear-one-var': {
    ko: '일차방정식 (미지수 1개)',
    'zh-Hans': '一元一次方程',
    ja: '1変数の一次方程式',
    vi: 'Phương trình bậc nhất một ẩn',
  },
  'sat.math.algebra.linear-functions': {
    ko: '일차함수',
    'zh-Hans': '一次函数',
    ja: '一次関数',
    vi: 'Hàm số bậc nhất',
  },
  'sat.math.algebra.linear-two-var': {
    ko: '일차방정식 (미지수 2개)',
    'zh-Hans': '二元一次方程',
    ja: '2変数の一次方程式',
    vi: 'Phương trình bậc nhất hai ẩn',
  },
  'sat.math.algebra.systems': {
    ko: '연립일차방정식',
    'zh-Hans': '二元一次方程组',
    ja: '連立一次方程式',
    vi: 'Hệ phương trình bậc nhất',
  },
  'sat.math.algebra.inequalities': {
    ko: '일차부등식',
    'zh-Hans': '一次不等式',
    ja: '一次不等式',
    vi: 'Bất phương trình bậc nhất',
  },
  'sat.math.advanced': {
    ko: '고급 수학',
    'zh-Hans': '高等数学',
    ja: '発展数学',
    vi: 'Toán nâng cao',
  },
  'sat.math.advanced.nonlinear-functions': {
    ko: '비선형 함수',
    'zh-Hans': '非线性函数',
    ja: '非線形関数',
    vi: 'Hàm số phi tuyến',
  },
  'sat.math.advanced.nonlinear-equations': {
    ko: '비선형 방정식과 연립방정식',
    'zh-Hans': '非线性方程与方程组',
    ja: '非線形方程式と連立方程式',
    vi: 'Phương trình và hệ phi tuyến',
  },
  'sat.math.advanced.equivalent-expressions': {
    ko: '동치인 식',
    'zh-Hans': '等价表达式',
    ja: '同値な式',
    vi: 'Biểu thức tương đương',
  },
  'sat.math.psda': {
    ko: '문제 해결과 자료 분석',
    'zh-Hans': '问题解决与数据分析',
    ja: '問題解決とデータ分析',
    vi: 'Giải quyết vấn đề và phân tích dữ liệu',
  },
  'sat.math.psda.ratios-rates': {
    ko: '비·비율·단위',
    'zh-Hans': '比、比率与单位',
    ja: '比・割合・単位',
    vi: 'Tỉ số, tỉ lệ và đơn vị',
  },
  'sat.math.psda.percentages': {
    ko: '백분율',
    'zh-Hans': '百分数',
    ja: 'パーセント',
    vi: 'Phần trăm',
  },
  'sat.math.psda.one-var-data': {
    ko: '한 변수 자료',
    'zh-Hans': '单变量数据',
    ja: '1変数データ',
    vi: 'Dữ liệu một biến',
  },
  'sat.math.psda.two-var-data': {
    ko: '두 변수 자료와 산점도',
    'zh-Hans': '双变量数据与散点图',
    ja: '2変数データと散布図',
    vi: 'Dữ liệu hai biến và biểu đồ phân tán',
  },
  'sat.math.psda.probability': {
    ko: '확률과 조건부확률',
    'zh-Hans': '概率与条件概率',
    ja: '確率と条件付き確率',
    vi: 'Xác suất và xác suất có điều kiện',
  },
  'sat.math.psda.inference': {
    ko: '표본 통계와 오차 범위',
    'zh-Hans': '样本统计与误差范围',
    ja: '標本統計と誤差の範囲',
    vi: 'Suy luận từ mẫu và sai số',
  },
  'sat.math.psda.statistical-claims': {
    ko: '통계적 주장 평가',
    'zh-Hans': '评估统计结论',
    ja: '統計的主張の評価',
    vi: 'Đánh giá kết luận thống kê',
  },
  'sat.math.geometry': {
    ko: '기하와 삼각법',
    'zh-Hans': '几何与三角',
    ja: '幾何と三角法',
    vi: 'Hình học và lượng giác',
  },
  'sat.math.geometry.area-volume': {
    ko: '넓이와 부피',
    'zh-Hans': '面积与体积',
    ja: '面積と体積',
    vi: 'Diện tích và thể tích',
  },
  'sat.math.geometry.lines-angles-triangles': {
    ko: '직선·각·삼각형',
    'zh-Hans': '直线、角与三角形',
    ja: '直線・角・三角形',
    vi: 'Đường thẳng, góc và tam giác',
  },
  'sat.math.geometry.right-triangles-trig': {
    ko: '직각삼각형과 삼각비',
    'zh-Hans': '直角三角形与三角函数',
    ja: '直角三角形と三角比',
    vi: 'Tam giác vuông và lượng giác',
  },
  'sat.math.geometry.circles': { ko: '원', 'zh-Hans': '圆', ja: '円', vi: 'Đường tròn' },
};

const ENGLISH = new Map<string, string>();
for (const section of EXAMS.flatMap((exam) => exam.sections)) {
  ENGLISH.set(section.id, section.name);
  for (const domain of section.domains) {
    ENGLISH.set(domain.id, domain.name);
    for (const skill of domain.skills) ENGLISH.set(skill.id, skill.name);
  }
}

/** 영어 원래 이름 (시험 용어) */
export function englishName(id: string): string {
  return ENGLISH.get(id) ?? id;
}

/** 언어에 맞는 이름. 영어거나 번역이 없으면 영어 원래 이름 */
export function localName(id: string, language: string): string {
  const lang = (Object.keys(NAMES[id] ?? {}) as Lang[]).find((l) => language.startsWith(l));
  return (lang && NAMES[id]?.[lang]) || englishName(id);
}

/** 지금 앱 언어로 된 이름 (화면 렌더링 중에 부른다. 언어가 바뀌면 useTranslation으로 화면이 다시 그려진다) */
export function examName(id: string): string {
  return localName(id, i18n.language ?? 'en');
}

/** 영어 병기용: 현지어 이름과 다를 때만 영어 이름, 같으면 null (영어 화면에서 두 번 쓰지 않게) */
export function examEnglish(id: string): string | null {
  const en = englishName(id);
  return en === examName(id) ? null : en;
}
