/**
 * 총정리: 시험 전에 외워 둘 문법 규칙과 수학 공식. 레슨(푸는 방법)과 달리 한 줄 규칙만 담는다.
 * 예문은 직접 만들었고 시험처럼 영어로만 둔다. 설명은 학생 언어로 쓴다.
 * 레슨 id로 묶으므로 같은 개념을 쓰는 다른 시험도 함께 쓴다.
 */
type Words = { en: string; ko: string; 'zh-Hans': string; ja: string; vi: string };
export type SummaryLanguage = keyof Words;

export type SummaryItem = {
  text: Words;
  /** 공식 (LaTeX) */
  formula?: string;
  /** 맞는 문장과, 있으면 자주 틀리는 문장 */
  right?: string;
  wrong?: string;
};

const w = (en: string, ko: string, zh: string, ja: string, vi: string): Words => ({
  en,
  ko,
  'zh-Hans': zh,
  ja,
  vi,
});
const rule = (text: Words, right: string, wrong?: string): SummaryItem => ({ text, right, wrong });
const formula = (latex: string, text: Words): SummaryItem => ({ text, formula: latex });

export const SUMMARY: Readonly<Record<string, readonly SummaryItem[]>> = {
  'sat.rw.conventions.boundaries': [
    rule(
      w(
        'Two complete sentences need a period or a semicolon. A comma alone is not enough.',
        '완전한 두 문장 사이에는 마침표나 세미콜론을 써요. 쉼표만으로는 안 돼요.',
        '两个完整的句子之间要用句号或分号，只用逗号不行。',
        '完全な文が二つ並ぶときは、ピリオドかセミコロンを使います。コンマだけではつなげません。',
        'Giữa hai câu hoàn chỉnh phải có dấu chấm hoặc dấu chấm phẩy. Chỉ dùng dấu phẩy là sai.',
      ),
      'The rain stopped; the game began.',
      'The rain stopped, the game began.',
    ),
    rule(
      w(
        'A comma can join two complete sentences only with a word such as “and”, “but” or “so”.',
        '쉼표로 두 문장을 이으려면 and, but, so 같은 접속사가 함께 있어야 해요.',
        '用逗号连接两个完整的句子时，必须同时有 and、but、so 这类连词。',
        'コンマで二つの文をつなぐには、and、but、so などの接続詞が一緒に必要です。',
        'Muốn nối hai câu bằng dấu phẩy thì phải có thêm liên từ như and, but, so.',
      ),
      'The rain stopped, and the game began.',
      'The rain stopped and, the game began.',
    ),
    rule(
      w(
        '“However” and “therefore” cannot join two sentences. Put a semicolon or a period before them.',
        'however, therefore는 두 문장을 이을 수 없어요. 앞에 세미콜론이나 마침표가 필요해요.',
        'however、therefore 不能连接两个句子，前面要用分号或句号。',
        'however や therefore は文と文をつなげません。前にセミコロンかピリオドが必要です。',
        'however và therefore không nối được hai câu. Trước chúng cần dấu chấm phẩy hoặc dấu chấm.',
      ),
      'The plan was cheap; however, it failed.',
      'The plan was cheap, however, it failed.',
    ),
    rule(
      w(
        'The words before a colon must be a complete sentence.',
        '콜론 앞은 완전한 문장이어야 해요.',
        '冒号前面必须是完整的句子。',
        'コロンの前は完全な文でなければなりません。',
        'Phần đứng trước dấu hai chấm phải là một câu hoàn chỉnh.',
      ),
      'She packed three things: a map, a lamp, and a rope.',
      'She packed: a map, a lamp, and a rope.',
    ),
    rule(
      w(
        'Extra information needs the same mark on both sides: two commas, two dashes or two parentheses.',
        '덧붙인 정보는 양쪽을 같은 부호로 막아요. 쉼표 둘, 줄표 둘, 괄호 한 쌍이에요.',
        '补充信息的两边要用同一种标点：两个逗号、两个破折号或一对括号。',
        '付け加えた情報は両側を同じ記号ではさみます。コンマ二つ、ダッシュ二つ、またはかっこ一組です。',
        'Thông tin thêm vào phải có cùng một loại dấu ở hai bên: hai dấu phẩy, hai gạch ngang hoặc một cặp ngoặc đơn.',
      ),
      'Lima, the capital of Peru, lies on the coast.',
      'Lima, the capital of Peru lies on the coast.',
    ),
    rule(
      w(
        'Do not put one comma between a subject and its verb.',
        '주어와 동사 사이에 쉼표 하나만 넣으면 안 돼요.',
        '主语和动词之间不能只放一个逗号。',
        '主語と動詞の間にコンマを一つだけ入れてはいけません。',
        'Không đặt một dấu phẩy đơn lẻ giữa chủ ngữ và động từ.',
      ),
      'The bridge near the old mill is closed.',
      'The bridge near the old mill, is closed.',
    ),
    rule(
      w(
        'A part that starts with “although”, “because” or “when” is not a sentence by itself.',
        'although, because, when으로 시작하는 절은 혼자서 문장이 될 수 없어요.',
        '以 although、because、when 开头的从句不能单独成句。',
        'although、because、when で始まる節は、それだけでは文になりません。',
        'Mệnh đề bắt đầu bằng although, because, when không thể tự đứng thành câu.',
      ),
      'Although it was late, the team kept working.',
      'Although it was late. The team kept working.',
    ),
  ],
  'sat.rw.conventions.form-structure-sense': [
    rule(
      w(
        'Match the verb to the real subject. Skip the words between them.',
        '동사는 진짜 주어에 맞춰요. 사이에 낀 말은 건너뛰어요.',
        '动词要与真正的主语一致，跳过中间插入的词。',
        '動詞は本当の主語に合わせます。間にはさまった語句は飛ばします。',
        'Chia động từ theo chủ ngữ thật. Bỏ qua các từ chen giữa.',
      ),
      'The list of new books is long.',
      'The list of new books are long.',
    ),
    rule(
      w(
        '“Its” shows ownership. “It’s” means “it is” or “it has”.',
        'its는 ‘그것의’, it’s는 it is 또는 it has의 줄임말이에요.',
        'its 表示“它的”，it’s 是 it is 或 it has 的缩写。',
        'its は「それの」、it’s は it is または it has の短縮形です。',
        'its nghĩa là “của nó”, còn it’s là dạng rút gọn của it is hoặc it has.',
      ),
      'The museum opened its doors.',
      'The museum opened it’s doors.',
    ),
    rule(
      w(
        'A pronoun must match the noun it replaces in number.',
        '대명사는 가리키는 명사와 단수·복수가 같아야 해요.',
        '代词的单复数要与它指代的名词一致。',
        '代名詞は、指している名詞と単数・複数をそろえます。',
        'Đại từ phải cùng số ít hoặc số nhiều với danh từ mà nó thay thế.',
      ),
      'The companies raised their prices.',
      'The companies raised its prices.',
    ),
    rule(
      w(
        'Ownership: one player → player’s, two players → players’. A simple plural has no apostrophe.',
        '소유격은 한 명이면 player’s, 여러 명이면 players’예요. 단순한 복수에는 아포스트로피가 없어요.',
        '所有格：一个人用 player’s，多个人用 players’。普通复数不加撇号。',
        '所有格は、一人なら player’s、複数なら players’ です。ただの複数形にアポストロフィは付きません。',
        'Sở hữu cách: một người là player’s, nhiều người là players’. Số nhiều thông thường không có dấu nháy.',
      ),
      'The two players’ coach spoke first.',
      'The two player’s coach spoke first.',
    ),
    rule(
      w(
        'Let the time words decide the tense. A finished time such as “in 1990” takes the simple past.',
        '시제는 시간 표현을 보고 정해요. in 1990처럼 끝난 때에는 단순 과거를 써요.',
        '根据时间词决定时态。in 1990 这种已结束的时间用一般过去时。',
        '時制は時を表す語で決めます。in 1990 のように終わった時には過去形を使います。',
        'Dựa vào từ chỉ thời gian để chọn thì. Với thời điểm đã kết thúc như in 1990, dùng quá khứ đơn.',
      ),
      'In 1990, the city built a library.',
      'In 1990, the city has built a library.',
    ),
    rule(
      w(
        'An opening phrase describes the noun right after the comma.',
        '문장을 여는 수식어는 쉼표 바로 뒤의 명사를 꾸며요.',
        '句首的修饰语修饰逗号后面紧跟的名词。',
        '文頭の修飾語は、コンマの直後の名詞を説明します。',
        'Cụm mở đầu câu bổ nghĩa cho danh từ đứng ngay sau dấu phẩy.',
      ),
      'Walking home, Mina saw a fox.',
      'Walking home, a fox was seen by Mina.',
    ),
    rule(
      w(
        'Every sentence needs a main verb. An “-ing” form alone is not a main verb.',
        '문장에는 본동사가 꼭 있어야 해요. -ing 꼴만으로는 본동사가 될 수 없어요.',
        '每个句子都要有谓语动词，单独的 -ing 形式不能作谓语。',
        '文には必ず述語動詞が必要です。-ing 形だけでは述語動詞になりません。',
        'Câu nào cũng cần động từ chính. Chỉ có dạng -ing thì chưa phải động từ chính.',
      ),
      'The team, led by Kim, won the final.',
      'The team, led by Kim, winning the final.',
    ),
  ],
  'sat.rw.expression.transitions': [
    rule(
      w('Contrast', '대조: 앞과 반대되는 내용', '对比', '対比', 'Tương phản'),
      'however, nevertheless, by contrast, on the other hand',
    ),
    rule(
      w('Result', '결과: 앞이 원인', '结果', '結果', 'Kết quả'),
      'therefore, thus, consequently, as a result',
    ),
    rule(
      w('Addition', '추가: 같은 방향으로 하나 더', '补充', '追加', 'Bổ sung'),
      'moreover, furthermore, in addition',
    ),
    rule(
      w('Similarity', '비슷함: 앞과 닮은 경우', '相似', '類似', 'Tương đồng'),
      'similarly, likewise',
    ),
    rule(
      w('Example', '예시: 앞 내용의 한 경우', '举例', '例', 'Ví dụ'),
      'for example, for instance',
    ),
    rule(
      w(
        'Saying it more exactly or more strongly',
        '구체화·강조: 앞 내용을 더 정확하게, 더 강하게',
        '具体说明或强调',
        '具体化・強調',
        'Nói rõ hơn hoặc nhấn mạnh',
      ),
      'specifically, in other words, in fact',
    ),
    rule(
      w('Time order', '시간 순서', '时间顺序', '時間の順序', 'Thứ tự thời gian'),
      'previously, meanwhile, subsequently, finally',
    ),
  ],
  'sat.math.algebra.linear-one-var': [
    formula(
      'ax + b = cx + d',
      w(
        'One solution if $a \\ne c$. No solution if $a = c$ and $b \\ne d$. Infinitely many if $a = c$ and $b = d$.',
        '$a \\ne c$이면 해가 하나, $a = c$이고 $b \\ne d$이면 해가 없고, $a = c$이고 $b = d$이면 해가 무수히 많아요.',
        '$a \\ne c$ 时有一个解；$a = c$ 且 $b \\ne d$ 时无解；$a = c$ 且 $b = d$ 时有无穷多个解。',
        '$a \\ne c$ なら解は一つ、$a = c$ で $b \\ne d$ なら解なし、$a = c$ で $b = d$ なら解は無数です。',
        '$a \\ne c$: một nghiệm. $a = c$ và $b \\ne d$: vô nghiệm. $a = c$ và $b = d$: vô số nghiệm.',
      ),
    ),
  ],
  'sat.math.algebra.linear-functions': [
    formula(
      'y = mx + b',
      w(
        '$m$ is the slope (change per unit) and $b$ is the value at $x = 0$.',
        '$m$은 기울기(한 칸마다 변하는 양), $b$는 $x = 0$일 때의 값이에요.',
        '$m$ 是斜率（每单位的变化量），$b$ 是 $x = 0$ 时的值。',
        '$m$ は傾き（1 増えるごとの変化）、$b$ は $x = 0$ のときの値です。',
        '$m$ là hệ số góc (mức thay đổi mỗi đơn vị), $b$ là giá trị khi $x = 0$.',
      ),
    ),
    formula(
      'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      w(
        'Slope from two points',
        '두 점으로 구하는 기울기',
        '由两点求斜率',
        '2 点から求める傾き',
        'Hệ số góc từ hai điểm',
      ),
    ),
  ],
  'sat.math.algebra.linear-two-var': [
    formula(
      'Ax + By = C \\;\\Rightarrow\\; m = -\\frac{A}{B}',
      w(
        'Slope from standard form',
        '일반형에서 바로 구하는 기울기',
        '由一般式直接求斜率',
        '一般形から求める傾き',
        'Hệ số góc từ dạng tổng quát',
      ),
    ),
    formula(
      'm_1 = m_2, \\qquad m_1 m_2 = -1',
      w(
        'Parallel lines have equal slopes. Slopes of perpendicular lines multiply to $-1$.',
        '평행하면 기울기가 같고, 수직이면 기울기의 곱이 $-1$이에요.',
        '平行线斜率相等；垂直线斜率的乘积是 $-1$。',
        '平行なら傾きが等しく、垂直なら傾きの積は $-1$ です。',
        'Song song: hệ số góc bằng nhau. Vuông góc: tích hai hệ số góc bằng $-1$.',
      ),
    ),
  ],
  'sat.math.algebra.systems': [
    formula(
      '\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}',
      w(
        'No solution: parallel lines. If all three ratios are equal, there are infinitely many solutions.',
        '해가 없는 경우(평행한 두 직선)예요. 세 비가 모두 같으면 해가 무수히 많아요.',
        '无解：两直线平行。三个比都相等时有无穷多个解。',
        '解がない場合（平行な 2 直線）です。三つの比がすべて等しければ解は無数です。',
        'Vô nghiệm: hai đường thẳng song song. Nếu cả ba tỉ số bằng nhau thì có vô số nghiệm.',
      ),
    ),
  ],
  'sat.math.algebra.inequalities': [
    formula(
      '-2x < 6 \\;\\Rightarrow\\; x > -3',
      w(
        'Flip the sign when you multiply or divide by a negative number.',
        '음수를 곱하거나 음수로 나누면 부등호 방향이 바뀌어요.',
        '两边同乘或同除以负数时，不等号方向要改变。',
        '負の数を掛けたり、負の数で割ったりすると、不等号の向きが変わります。',
        'Khi nhân hoặc chia cho số âm, phải đổi chiều bất đẳng thức.',
      ),
    ),
  ],
  'sat.math.advanced.nonlinear-functions': [
    formula(
      'y = a(x - h)^2 + k',
      w(
        'The vertex is $(h, k)$. It is the lowest point if $a > 0$ and the highest if $a < 0$.',
        '꼭짓점은 $(h, k)$예요. $a > 0$이면 최솟값, $a < 0$이면 최댓값이에요.',
        '顶点是 $(h, k)$。$a > 0$ 时为最低点，$a < 0$ 时为最高点。',
        '頂点は $(h, k)$ です。$a > 0$ なら最小、$a < 0$ なら最大です。',
        'Đỉnh là $(h, k)$. Đây là điểm thấp nhất nếu $a > 0$, cao nhất nếu $a < 0$.',
      ),
    ),
    formula(
      'x = -\\frac{b}{2a}',
      w(
        'The $x$-value of the vertex of $y = ax^2 + bx + c$',
        '$y = ax^2 + bx + c$의 꼭짓점 $x$좌표',
        '$y = ax^2 + bx + c$ 的顶点的 $x$ 坐标',
        '$y = ax^2 + bx + c$ の頂点の $x$ 座標',
        'Tọa độ $x$ của đỉnh parabol $y = ax^2 + bx + c$',
      ),
    ),
    formula(
      'y = a(1 + r)^t',
      w(
        'Exponential growth at rate $r$ per period. Use $1 - r$ for decay.',
        '기간마다 비율 $r$만큼 늘어나는 지수 함수예요. 줄어들면 $1 - r$을 써요.',
        '每期按比率 $r$ 增长的指数函数。减少时用 $1 - r$。',
        '期間ごとに割合 $r$ で増える指数関数です。減るときは $1 - r$ を使います。',
        'Tăng theo hàm mũ với tỉ lệ $r$ mỗi kỳ. Nếu giảm thì dùng $1 - r$.',
      ),
    ),
  ],
  'sat.math.advanced.nonlinear-equations': [
    formula(
      'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      w('Quadratic formula', '근의 공식', '求根公式', '解の公式', 'Công thức nghiệm bậc hai'),
    ),
    formula(
      'b^2 - 4ac',
      w(
        'Positive: two real solutions. Zero: one. Negative: none.',
        '양수면 실근 2개, 0이면 1개, 음수면 실근이 없어요.',
        '为正有两个实数解，为零有一个，为负没有实数解。',
        '正なら実数解が 2 個、0 なら 1 個、負なら実数解はありません。',
        'Dương: hai nghiệm thực. Bằng 0: một nghiệm. Âm: không có nghiệm thực.',
      ),
    ),
    formula(
      'x_1 + x_2 = -\\frac{b}{a}, \\qquad x_1 x_2 = \\frac{c}{a}',
      w(
        'Sum and product of the solutions',
        '두 근의 합과 곱',
        '两根之和与两根之积',
        '二つの解の和と積',
        'Tổng và tích hai nghiệm',
      ),
    ),
  ],
  'sat.math.advanced.equivalent-expressions': [
    formula(
      'a^2 - b^2 = (a + b)(a - b)',
      w('Difference of squares', '제곱의 차', '平方差公式', '2 乗の差', 'Hiệu hai bình phương'),
    ),
    formula(
      '(a \\pm b)^2 = a^2 \\pm 2ab + b^2',
      w('Perfect square', '완전제곱식', '完全平方公式', '完全平方式', 'Bình phương của tổng, hiệu'),
    ),
    formula(
      'x^m x^n = x^{m+n}, \\quad (x^m)^n = x^{mn}, \\quad x^{-n} = \\frac{1}{x^n}',
      w('Exponent rules', '지수 법칙', '指数法则', '指数法則', 'Quy tắc lũy thừa'),
    ),
    formula(
      'x^{\\frac{m}{n}} = \\sqrt[n]{x^m}',
      w(
        'Fraction exponents, for $x > 0$',
        '분수 지수 ($x > 0$)',
        '分数指数（$x > 0$）',
        '分数の指数（$x > 0$）',
        'Lũy thừa phân số, với $x > 0$',
      ),
    ),
  ],
  'sat.math.psda.ratios-rates': [
    formula(
      '\\text{distance} = \\text{rate} \\times \\text{time}',
      w(
        'Keep the units the same before you calculate.',
        '거리 = 속력 × 시간. 계산하기 전에 단위를 맞춰요.',
        '路程 = 速度 × 时间。计算前先统一单位。',
        '距離 = 速さ × 時間。計算する前に単位をそろえます。',
        'Quãng đường = vận tốc × thời gian. Đổi về cùng đơn vị trước khi tính.',
      ),
    ),
  ],
  'sat.math.psda.percentages': [
    formula(
      '\\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\%',
      w(
        'Percent change. Always divide by the old value.',
        '변화율이에요. 항상 처음 값(old)으로 나눠요.',
        '变化率。始终除以原来的值（old）。',
        '変化率です。必ず元の値（old）で割ります。',
        'Phần trăm thay đổi. Luôn chia cho giá trị ban đầu (old).',
      ),
    ),
    formula(
      '\\text{new} = \\text{old} \\times \\left(1 \\pm \\frac{p}{100}\\right)',
      w(
        'Raise or lower by $p\\%$. For two changes in a row, multiply twice.',
        '$p\\%$ 올리거나 내린 값이에요. 두 번 바뀌면 두 번 곱해요.',
        '增加或减少 $p\\%$ 后的值。连续变化两次就乘两次。',
        '$p\\%$ 増減した値です。2 回変わるときは 2 回掛けます。',
        'Giá trị sau khi tăng hoặc giảm $p\\%$. Thay đổi hai lần thì nhân hai lần.',
      ),
    ),
  ],
  'sat.math.psda.one-var-data': [
    formula(
      '\\text{sum} = \\text{mean} \\times n',
      w(
        'Turn a mean into a sum to find a missing value.',
        '평균 문제는 합계로 바꾸면 빠진 값을 찾을 수 있어요.',
        '把平均数换成总和，就能求出缺少的值。',
        '平均を合計に直すと、足りない値を求められます。',
        'Đổi trung bình thành tổng để tìm giá trị còn thiếu.',
      ),
    ),
    {
      text: w(
        'One very large or small value moves the mean and the range a lot, but the median very little.',
        '아주 크거나 작은 값 하나는 평균과 범위를 크게 바꾸지만 중앙값은 거의 바꾸지 않아요.',
        '一个极大或极小的值会明显改变平均数和极差，但对中位数影响很小。',
        '極端に大きい値や小さい値が一つあると、平均と範囲は大きく変わりますが、中央値はほとんど変わりません。',
        'Một giá trị rất lớn hoặc rất nhỏ làm trung bình và khoảng biến thiên thay đổi nhiều, nhưng trung vị thay đổi rất ít.',
      ),
    },
  ],
  'sat.math.psda.two-var-data': [
    formula(
      '\\text{residual} = \\text{actual} - \\text{predicted}',
      w(
        'A point above the line of best fit has a positive residual.',
        '실제값에서 예측값을 뺀 것이에요. 점이 추세선 위에 있으면 양수예요.',
        '实际值减去预测值。点在拟合线上方时为正。',
        '実際の値から予測値を引いたものです。点が近似直線より上なら正です。',
        'Giá trị thực trừ giá trị dự đoán. Điểm nằm trên đường khớp nhất thì số này dương.',
      ),
    ),
  ],
  'sat.math.psda.probability': [
    formula(
      'P(A \\mid B) = \\frac{\\text{A and B}}{\\text{all B}}',
      w(
        '“Given B” means the denominator is only group B.',
        '“B일 때”라고 하면 분모는 B에 속한 것만 세요.',
        '“在 B 的条件下”表示分母只数 B 组。',
        '「B のとき」とあれば、分母は B に入るものだけです。',
        '“Biết B” nghĩa là mẫu số chỉ tính nhóm B.',
      ),
    ),
  ],
  'sat.math.psda.inference': [
    formula(
      '\\text{estimate} \\pm \\text{margin of error}',
      w(
        'The true value for the whole population is likely in this range. A larger random sample usually makes it narrower.',
        '전체 집단의 실제값이 있을 만한 범위예요. 무작위 표본이 클수록 보통 더 좁아져요.',
        '总体的真实值很可能在这个范围内。随机样本越大，范围通常越窄。',
        '集団全体の本当の値がありそうな範囲です。無作為標本が大きいほど、ふつう狭くなります。',
        'Giá trị thật của cả tổng thể có khả năng nằm trong khoảng này. Mẫu ngẫu nhiên càng lớn thì khoảng thường càng hẹp.',
      ),
    ),
  ],
  'sat.math.psda.statistical-claims': [
    {
      text: w(
        'Random selection lets you generalize to the group. Random assignment lets you claim cause and effect.',
        '무작위로 뽑았으면 그 집단 전체로 넓혀 말할 수 있고, 무작위로 배정했으면 원인과 결과를 말할 수 있어요.',
        '随机抽样可以把结论推广到整个群体；随机分组才能说明因果关系。',
        '無作為に選んだなら集団全体に広げて言えます。無作為に割り当てたなら原因と結果を言えます。',
        'Chọn ngẫu nhiên thì được suy rộng ra cả nhóm. Phân nhóm ngẫu nhiên thì mới được kết luận nguyên nhân và kết quả.',
      ),
    },
  ],
  'sat.math.geometry.area-volume': [
    formula(
      'k, \\quad k^2, \\quad k^3',
      w(
        'If lengths are multiplied by $k$, areas are multiplied by $k^2$ and volumes by $k^3$.',
        '길이가 $k$배가 되면 넓이는 $k^2$배, 부피는 $k^3$배가 돼요.',
        '长度变为 $k$ 倍时，面积变为 $k^2$ 倍，体积变为 $k^3$ 倍。',
        '長さが $k$ 倍になると、面積は $k^2$ 倍、体積は $k^3$ 倍になります。',
        'Độ dài gấp $k$ lần thì diện tích gấp $k^2$ lần và thể tích gấp $k^3$ lần.',
      ),
    ),
  ],
  'sat.math.geometry.lines-angles-triangles': [
    formula(
      '(n - 2) \\times 180^\\circ',
      w(
        'Sum of the inside angles of a polygon with $n$ sides',
        '$n$각형 내각의 합',
        '$n$ 边形的内角和',
        '$n$ 角形の内角の和',
        'Tổng các góc trong của đa giác $n$ cạnh',
      ),
    ),
    {
      text: w(
        'An outside angle of a triangle equals the sum of the two inside angles that are not next to it.',
        '삼각형의 한 외각은 이웃하지 않는 두 내각의 합과 같아요.',
        '三角形的一个外角等于与它不相邻的两个内角之和。',
        '三角形の外角は、隣り合わない二つの内角の和に等しくなります。',
        'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó.',
      ),
    },
    {
      text: w(
        'Similar triangles have equal angles, and their matching sides have the same ratio.',
        '닮은 삼각형은 각이 서로 같고, 대응하는 변의 비가 모두 같아요.',
        '相似三角形的对应角相等，对应边的比相同。',
        '相似な三角形は対応する角が等しく、対応する辺の比もすべて等しくなります。',
        'Hai tam giác đồng dạng có các góc tương ứng bằng nhau và các cạnh tương ứng cùng tỉ lệ.',
      ),
    },
  ],
  'sat.math.geometry.right-triangles-trig': [
    formula(
      '\\sin = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan = \\frac{\\text{opposite}}{\\text{adjacent}}',
      w(
        'Trigonometric ratios in a right triangle',
        '직각삼각형의 삼각비예요. opposite는 마주 보는 변, adjacent는 이웃한 변, hypotenuse는 빗변이에요.',
        '直角三角形的三角比。opposite 是对边，adjacent 是邻边，hypotenuse 是斜边。',
        '直角三角形の三角比です。opposite は対辺、adjacent は隣辺、hypotenuse は斜辺です。',
        'Tỉ số lượng giác trong tam giác vuông: opposite là cạnh đối, adjacent là cạnh kề, hypotenuse là cạnh huyền.',
      ),
    ),
    formula(
      '\\sin x^\\circ = \\cos(90^\\circ - x^\\circ)',
      w(
        'If two angles add up to $90^\\circ$, the sine of one is the cosine of the other.',
        '두 각의 합이 $90^\\circ$이면 한 각의 사인은 다른 각의 코사인과 같아요.',
        '两个角的和为 $90^\\circ$ 时，一个角的正弦等于另一个角的余弦。',
        '二つの角の和が $90^\\circ$ なら、一方のサインはもう一方のコサインに等しくなります。',
        'Nếu hai góc có tổng $90^\\circ$ thì sin của góc này bằng cos của góc kia.',
      ),
    ),
  ],
  'sat.math.geometry.circles': [
    formula(
      '(x - h)^2 + (y - k)^2 = r^2',
      w(
        'Circle with center $(h, k)$ and radius $r$',
        '중심이 $(h, k)$, 반지름이 $r$인 원',
        '圆心为 $(h, k)$、半径为 $r$ 的圆',
        '中心 $(h, k)$、半径 $r$ の円',
        'Đường tròn tâm $(h, k)$, bán kính $r$',
      ),
    ),
    formula(
      '\\text{arc} = \\frac{\\theta}{360} \\times 2\\pi r, \\qquad \\text{sector} = \\frac{\\theta}{360} \\times \\pi r^2',
      w(
        'Arc length and sector area for a central angle of $\\theta$ degrees',
        '중심각이 $\\theta$도일 때 호(arc)의 길이와 부채꼴(sector)의 넓이',
        '圆心角为 $\\theta$ 度时的弧长（arc）和扇形面积（sector）',
        '中心角が $\\theta$ 度のときの弧（arc）の長さとおうぎ形（sector）の面積',
        'Độ dài cung (arc) và diện tích hình quạt (sector) với góc ở tâm $\\theta$ độ',
      ),
    ),
    formula(
      '180^\\circ = \\pi \\text{ radians}',
      w(
        'Multiply degrees by $\\frac{\\pi}{180}$ to get radians.',
        '도에 $\\frac{\\pi}{180}$를 곱하면 라디안이 돼요.',
        '角度乘以 $\\frac{\\pi}{180}$ 得到弧度。',
        '度に $\\frac{\\pi}{180}$ を掛けるとラジアンになります。',
        'Nhân số độ với $\\frac{\\pi}{180}$ để đổi sang radian.',
      ),
    ),
  ],
};
