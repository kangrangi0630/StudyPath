import type { LessonDictionary } from './types';

/** 로컬 LLM 번역 초안을 고친 것. 원어민 검수 전 */
export const LESSONS_VI: LessonDictionary = {
  'sat.rw.info.central-ideas': {
    idea: 'Ý chính là điểm quan trọng nhất mà mọi câu trong đoạn văn đều giúp làm rõ. Một chi tiết có thể đúng nhưng vẫn không phải là ý chính (main idea).',
    steps: [
      'Đọc toàn bộ đoạn văn và tìm một từ chuyển hướng như “yet” hoặc “however”. Ý chính thường nằm sau từ đó.',
      'Nói ý chính bằng lời của bạn trong một câu ngắn trước khi xem các lựa chọn.',
      'Chọn đáp án bao quát toàn bộ đoạn văn, không chỉ một câu.',
    ],
    trap: 'Đáp án lặp lại nguyên văn một chi tiết đúng trong đoạn văn.',
    walk: 'Từ “yet” đánh dấu sự chuyển hướng. Phần sau nói rằng vườn trong thành phố cung cấp thức ăn cho ong trong nhiều tháng hơn mỗi năm. Ý chính: thành phố có thể là nơi tốt cho ong hơn đất nông nghiệp chỉ trồng một loại cây.',
  },
  'sat.rw.info.evidence-textual': {
    idea: 'Bạn phải tìm bằng chứng giúp cho tuyên bố trở nên có khả năng đúng hơn. Chỉ cùng chủ đề là chưa đủ.',
    steps: [
      'Gạch dưới tuyên bố chính xác: ai hoặc cái gì, và tác động như thế nào.',
      'Đối với mỗi lựa chọn, hãy hỏi: nếu điều này đúng, liệu tuyên bố có khả năng đúng hơn không?',
      'Kiểm tra xem lựa chọn có bao quát toàn bộ phần trong tuyên bố không.',
    ],
    trap: 'Một lựa chọn cùng chủ đề nhưng không nói gì về tác động trong tuyên bố.',
    walk: 'Tuyên bố nói về việc nhớ lại. (A) nói về sự vui vẻ, nên không giúp được. (B) so sánh lượng thông tin được nhớ, nên (B) hỗ trợ tuyên bố.',
  },
  'sat.rw.info.evidence-quantitative': {
    idea: 'Đáp án đúng phải là điều thật sự trong bảng hoặc đồ thị và cũng phải chứng minh được câu khẳng định. Kiểm tra cả hai điều này.',
    steps: [
      'Đọc câu khẳng định trước và quyết định các nhóm nào cần so sánh.',
      'Đọc tiêu đề, nhãn và đơn vị, sau đó chỉ tìm những con số liên quan.',
      'Loại bỏ các lựa chọn có số liệu sai, rồi loại bỏ các lựa chọn đúng nhưng không liên quan đến câu khẳng định.',
    ],
    trap: 'Một lựa chọn có số liệu đúng nhưng so sánh giữa các nhóm sai.',
    walk: '“Even a little light” (Ngay cả một chút ánh sáng) nghĩa là so sánh giữa không có ánh sáng và ánh sáng thấp: 3 cm và 9 cm. Các số liệu cho ánh sáng thấp và ánh sáng đầy đủ (9 và 10) là đúng nhưng không chứng minh được câu khẳng định này.',
  },
  'sat.rw.info.inferences': {
    idea: 'Bạn hoàn thành lập luận của đoạn văn. Đáp án là điều chắc chắn suy ra được từ các dữ kiện, không hơn.',
    steps: [
      'Liệt kê các sự kiện trong đoạn văn một cách lần lượt.',
      'Hỏi xem điều gì phải đúng nếu tất cả các sự kiện đều đúng.',
      'Chọn lựa chọn cẩn thận nhất mà sử dụng hết tất cả các sự kiện.',
    ],
    trap: 'Đáp án nói mạnh hơn dữ kiện, với các từ như “always”, “only” hoặc “proves”.',
    walk: 'Dòng sông đã cạn vào khoảng năm 1400, nhưng giấy được làm sau năm 1600. Vì vậy bản đồ được vẽ sau khi sông cạn, có lẽ chép lại từ một nguồn cũ hơn.',
  },
  'sat.rw.craft.words-in-context': {
    idea: 'Câu quyết định nghĩa của từ, chứ không phải từ điển. Nghĩa thường gặp thường là bẫy.',
    steps: [
      'Che từ và đọc câu với chỗ trống.',
      'Sử dụng các gợi ý xung quanh để đặt một từ đơn giản của bạn vào chỗ trống.',
      'Chọn lựa chọn gần nhất với từ của bạn, sau đó đọc lại câu với từ đó.',
    ],
    trap: 'Nghĩa phổ biến nhất của từ khi ngữ cảnh cần một nghĩa khác.',
    walk: 'Cô ấy thích bộ phim nhưng nêu ra những cảnh yếu, nên lời khen của cô thận trọng và có chừng mực. Đó là (B) “restrained”. “Được tính theo kích thước” là nghĩa phổ biến, nhưng không phù hợp ở đây.',
  },
  'sat.rw.craft.structure-purpose': {
    idea: 'Câu hỏi hỏi chức năng của một câu, không phải nội dung của nó. Hãy nghĩ đến động từ: giới thiệu, đối lập, đưa ví dụ, giải thích.',
    steps: [
      'Đọc toàn bộ đoạn văn và tìm ý chính của nó.',
      'Hỏi xem câu đó giúp ích cho ý chính như thế nào: nó thiết lập, hỗ trợ, giới hạn hay phản đối ý đó?',
      'Kiểm tra từng từ trong lựa chọn. Nếu một nửa câu sai, thì lựa chọn đó sai.',
    ],
    trap: 'Một lựa chọn đúng về nội dung nhưng sai về chức năng.',
    walk: '“In fact” sửa lại câu đầu tiên. Vì vậy, câu đầu tiên trình bày một niềm tin phổ biến mà đoạn văn sau đó chứng minh là sai.',
  },
  'sat.rw.craft.cross-text': {
    idea: 'Đầu tiên hãy xác định rõ điều mỗi tác giả khẳng định. Sau đó hãy quyết định họ đồng ý ở đâu và khác nhau ở đâu. Thường thì họ đồng ý một phần (claim).',
    steps: [
      'Sau khi đọc Text 1, hãy viết lại luận điểm của nó bằng khoảng năm từ.',
      'Sau khi đọc Text 2, hãy đánh dấu: đồng ý (agree), không đồng ý (disagree), hoặc đồng ý nhưng có giới hạn (agree with a limit).',
      'Chọn đáp án phù hợp với cả hai luận điểm, bao gồm các từ như “but” hoặc “only”.',
    ],
    trap: 'Giả định rằng hai tác giả phải hoàn toàn không đồng ý với nhau.',
    walk: 'Text 2 thừa nhận sự tăng năng suất nhưng giới hạn nó chỉ với nhân viên có kinh nghiệm. Vì vậy, tác giả sẽ nói rằng luận điểm trong Text 1 phần nào đúng nhưng quá chung chung.',
  },
  'sat.rw.expression.synthesis': {
    idea: 'Tất cả các lựa chọn thường đều đúng. Chỉ có một lựa chọn thực sự làm theo điều mà mục tiêu yêu cầu (goal).',
    steps: [
      'Đọc mục tiêu trước và gạch dưới từ khóa chính của nó, ví dụ như “difference”, “introduce” hoặc “emphasize”.',
      'Tìm một lựa chọn thực sự làm đúng điều đó.',
      'Kiểm tra xem có điều gì cần thiết theo mục tiêu bị thiếu không. Bạn không cần phải sử dụng hết tất cả các ghi chú.',
    ],
    trap: 'Một lựa chọn chứa thông tin đúng từ các ghi chú nhưng bỏ qua mục tiêu (goal).',
    walk: 'Mục tiêu là sự khác biệt, vì vậy câu phải đề cập đến cả hai nhạc cụ: “While a guitar usually has 6 strings, the kora has 21.”',
  },
  'sat.rw.expression.transitions': {
    idea: 'Một từ nối xác định mối quan hệ giữa hai ý tưởng: đối lập (contrast), kết quả (result), bổ sung (addition), ví dụ (example) hoặc nhấn mạnh (emphasis).',
    steps: [
      'Đọc câu trước khoảng trống và câu sau khoảng trống, không xem các lựa chọn.',
      'Xác định mối quan hệ bằng một từ.',
      'Chọn từ nối có mối quan hệ đó.',
    ],
    trap: 'Chọn một từ nghe có vẻ học thuật sau khi chỉ đọc một bên.',
    walk: 'Được thiết kế cho 50 năm, nhưng vẫn được sử dụng sau 90 năm: kết quả trái ngược với kỳ vọng. Đó là đối lập (contrast), nên chọn (B) “Nevertheless”.',
  },
  'sat.rw.conventions.boundaries': {
    idea: 'Hai câu hoàn chỉnh không thể được nối chỉ bằng một dấu phẩy. Sử dụng dấu chấm, dấu chấm phẩy, hoặc dấu phẩy kèm theo từ như “and” hoặc “but”.',
    steps: [
      'Kiểm tra phần trước chỗ trống: nó có thể đứng một mình thành một câu không?',
      'Kiểm tra phần sau chỗ trống theo cách tương tự.',
      'Nếu cả hai đều là câu hoàn chỉnh, hãy loại đáp án chỉ dùng dấu phẩy. Nếu một bên không hoàn chỉnh, hãy loại dấu chấm phẩy.',
    ],
    trap: 'Đặt dấu phẩy ở nơi bạn sẽ ngắt khi nói. Hãy dùng ngữ pháp, không phải cảm giác nghe.',
    walk: 'Cả hai bên đều là câu hoàn chỉnh. (A) nối chúng chỉ bằng dấu phẩy, đây là lỗi. (B) dùng dấu chấm phẩy, nên nó đúng.',
  },
  'sat.rw.conventions.form-structure-sense': {
    idea: 'Từ phải khớp: một động từ với chủ ngữ của nó, một đại từ với danh từ của nó, thì của động từ phải khớp với thời gian trong văn bản.',
    steps: [
      'Nhìn xem các lựa chọn khác nhau ở đâu: hình thức động từ, đại từ hay dấu nháy?',
      'Tìm từ cần khớp. Gạch bỏ các cụm từ như “of old letters” ở giữa.',
      'Khớp số (số ít hay số nhiều) và thời gian.',
    ],
    trap: 'Khớp động từ với danh từ gần nhất thay vì chủ ngữ thật sự.',
    walk: 'Gạch bỏ “of old letters”. Chủ ngữ là “box”, số ít, nên (B) “sits”.',
  },
  'sat.math.algebra.linear-one-var': {
    idea: 'Thực hiện cùng một phép toán cho cả hai vế cho đến khi chỉ còn đại lượng cần tìm. Trước tiên, hãy xem câu hỏi yêu cầu gì.',
    steps: [
      'Gạch dưới phần câu hỏi yêu cầu. Nó có thể là một biểu thức, không phải x.',
      'Rút gọn mỗi vế. Nhớ nhân với tất cả các số hạng trong dấu ngoặc.',
      'Chuyển các số hạng sang vế kia với dấu ngược lại, sau đó chia.',
    ],
    trap: 'Tìm x khi câu hỏi yêu cầu một biểu thức khác.',
    walk: 'Câu hỏi yêu cầu x − 2, không phải x. Chia cả hai vế cho 3: x − 2 = 5. Bạn không cần phải tìm x.',
  },
  'sat.math.algebra.linear-functions': {
    idea: 'Một hàm tuyến tính thay đổi theo cùng một lượng mỗi bước: giá trị = giá trị ban đầu + tốc độ × thời gian.',
    steps: [
      'Tìm giá trị ban đầu (khi đầu vào là 0).',
      'Tìm tốc độ: sự thay đổi của đầu ra ÷ sự thay đổi của đầu vào. Đi xuống có nghĩa là âm (negative).',
      'Viết f(x) = tốc độ · x + giá trị ban đầu và kiểm tra với một điểm đã cho.',
    ],
    trap: 'Nhầm lẫn giữa giá trị ban đầu và tốc độ, hoặc bỏ mất dấu âm.',
    walk: 'Giá trị ban đầu là 40. Tốc độ là (30 − 40) ÷ 5 = −2 lít mỗi phút. Vậy V(t) = 40 − 2t. Kiểm tra: V(5) = 30.',
  },
  'sat.math.algebra.linear-two-var': {
    idea: 'Trong ax + by = c, mỗi số hạng là một phần của tổng. Số đứng trước (hệ số, coefficient) là lượng cho mỗi đơn vị, còn chữ cái là số lượng.',
    steps: [
      'Viết đơn vị bên cạnh từng phần: đô la/vé × số vé = đô la.',
      'Nói rõ ý nghĩa của từng thành phần bằng lời.',
      'Để tìm giao điểm với trục (intercept), hãy cho biến còn lại bằng 0.',
    ],
    trap: 'Nói hệ số là tổng, trong khi nó chỉ là lượng cho một đơn vị.',
    walk: '8 là giá mỗi vé trẻ em (đô la) và c là số vé trẻ em. Vậy 8c là tổng số tiền trả cho vé trẻ em.',
  },
  'sat.math.algebra.systems': {
    idea: 'Nghiệm (solution) là điểm làm cho cả hai phương trình đều đúng. Loại bỏ một biến bằng cách cộng hoặc thế.',
    steps: [
      'Nếu một biến có dấu ngược nhau, hãy cộng hai phương trình. Nếu một biến đứng một mình, hãy thế.',
      'Giải để tìm biến còn lại.',
      'Thay giá trị đã tìm được vào để tìm biến còn lại, và trả lời theo yêu cầu của đề bài.',
    ],
    trap: 'Dừng lại sau khi tìm được biến đầu tiên khi đề bài yêu cầu tìm biến khác.',
    walk: 'Cộng hai phương trình: 3x = 12, nên x = 4. Sau đó, 4 − y = 1, nên y = 3. Đề bài hỏi y, nên đáp án là 3, không phải 4.',
  },
  'sat.math.algebra.inequalities': {
    idea: 'Giải nó như một phương trình, với một quy tắc thêm: nhân hoặc chia cho một số âm sẽ đảo dấu bất phương trình (inequality).',
    steps: [
      'Đổi lời văn thành ký hiệu: “at least” (ít nhất) là ≥, “at most” (nhiều nhất) là ≤.',
      'Giải như một phương trình. Đảo dấu khi bạn chia cho một số âm.',
      'Thử một số dễ trong bất phương trình gốc.',
    ],
    trap: 'Quên đảo dấu bất phương trình.',
    walk: '−2x ≥ 8. Chia cho −2 và đảo dấu: x ≤ −4. Thử x = −5: 10 + 3 = 13 ≥ 11, điều này đúng.',
  },
  'sat.math.advanced.nonlinear-functions': {
    idea: 'Hàm số mũ (exponential) nhân với cùng một hệ số ở mỗi bước: giá trị ban đầu × hệ số^thời gian. Trong parabol a(x − h)² + k, đỉnh (vertex) là (h, k).',
    steps: [
      'Xác định loại: cùng một lượng được thêm vào là hàm tuyến tính, cùng một tỷ lệ phần trăm là hàm mũ.',
      'Biến đổi tỷ lệ phần trăm thành hệ số: tăng 4% là 1.04, giảm 4% là 0.96.',
      'Kiểm tra với t = 0: bạn nên nhận được giá trị ban đầu.',
    ],
    trap: 'Sử dụng 0.04 hoặc 1.4 làm hệ số cho tăng trưởng 4%.',
    walk: 'Giá trị ban đầu là 5,000 và hệ số là 1 + 0.04 = 1.04. Vậy P(t) = 5,000(1.04)^t. Khi t = 0, biểu thức cho kết quả là 5,000.',
  },
  'sat.math.advanced.nonlinear-equations': {
    idea: 'Một phương trình bậc hai có thể có hai nghiệm. Chuyển tất cả các hạng tử về một vế, làm cho vế còn lại bằng 0, sau đó phân tích thành nhân tử (quadratic equation).',
    steps: [
      'Chuyển tất cả các hạng tử về một vế để vế còn lại bằng 0.',
      'Phân tích thành nhân tử hoặc sử dụng công thức nghiệm bậc hai (quadratic formula).',
      'Thay từng nghiệm vào phương trình ban đầu, đặc biệt khi có căn bậc hai hoặc phân số.',
    ],
    trap: 'Chia cả hai vế cho x, điều này làm mất nghiệm x = 0.',
    walk: 'x² − 5x = 0, nên x(x − 5) = 0. Các nghiệm là x = 0 và x = 5. Chia cả hai vế cho x sẽ làm mất nghiệm x = 0.',
  },
  'sat.math.advanced.equivalent-expressions': {
    idea: 'Biểu thức tương đương có cùng giá trị với mọi x. Bạn có thể khai triển, phân tích thành nhân tử hoặc kết hợp mà không làm thay đổi giá trị. (Equivalent expressions)',
    steps: [
      'Xem dạng của các lựa chọn: đã khai triển hay đã phân tích thành nhân tử?',
      'Khai triển cẩn thận: (a + b)² = a² + 2ab + b². (Expand)',
      'Kiểm tra bằng cách thay một số nhỏ như x = 1 vào cả hai biểu thức.',
    ],
    trap: 'Viết (x + 3)² thành x² + 9 và bỏ qua số hạng giữa.',
    walk: '(x + 3)² − 9 = x² + 6x + 9 − 9 = x² + 6x = x(x + 6). Kiểm tra x = 1: 16 − 9 = 7 và 1 · 7 = 7.',
  },
  'sat.math.psda.ratios-rates': {
    idea: 'Viết các đơn vị dưới dạng phân số và rút gọn chúng. Nếu đơn vị sau khi tính toán đúng, thì phép tính cũng đúng.',
    steps: [
      'Viết giá trị ban đầu cùng với đơn vị của nó.',
      'Nhân với các phân số chuyển đổi để đơn vị không mong muốn bị rút gọn.',
      'Kiểm tra xem kích thước của đáp án có hợp lý không.',
    ],
    trap: 'Nhân khi phải chia. Đơn vị sẽ cho bạn biết.',
    walk: '90 km/h = 90 × 1,000 m ÷ 3,600 s = 25 mét mỗi giây.',
  },
  'sat.math.psda.percentages': {
    idea: 'Phần trăm luôn là phần trăm của một cái gì đó. Hãy tìm số gốc (base) trước, sau đó nhân với một hệ số.',
    steps: [
      'Hỏi “phần trăm của cái gì?” và đánh dấu số cơ sở.',
      'Chuyển thành hệ số: 20% giảm là × 0.8, 20% tăng là × 1.2.',
      'Với nhiều thay đổi, hãy nhân các hệ số lần lượt với nhau.',
    ],
    trap: 'Cộng các phần trăm: 20% và sau đó 10% không phải là 30%.',
    walk: '50 × 0.8 = 40, và 40 × 0.9 = 36. Đáp án là $36. Nếu giảm 30%, bạn sẽ nhận được $35, điều này là sai.',
  },
  'sat.math.psda.one-var-data': {
    idea: 'Trung bình cộng sử dụng tất cả các giá trị, vì vậy một giá trị cực đoan sẽ kéo nó theo. Trung vị chỉ là vị trí giữa (median).',
    steps: [
      'Sắp xếp các giá trị theo thứ tự.',
      'Trung vị: tìm vị trí giữa. Trung bình cộng: tổng ÷ số lượng giá trị.',
      'Khi có sự thay đổi, hãy hỏi: tổng có thay đổi không? Giá trị giữa có thay đổi không?',
    ],
    trap: 'Trong bảng tần suất, quên việc đếm mỗi giá trị đúng số lần nó xuất hiện.',
    walk: 'Tổng tăng lên 20, vì vậy trung bình cộng tăng lên 20 ÷ 5 = 4. Giá trị giữa vẫn là 75, vì vậy trung vị không thay đổi.',
  },
  'sat.math.psda.two-var-data': {
    idea: 'Đường hồi quy tốt nhất cho phép đưa ra các dự đoán. Độ dốc là sự thay đổi dự kiến của y khi x tăng lên 1 (slope).',
    steps: [
      'Đọc nhãn và đơn vị của các trục.',
      'Thay x vào đường thẳng để tìm giá trị y dự đoán.',
      'Phần dư (residual) = giá trị thực tế − giá trị dự đoán. Điểm nằm phía trên đường thẳng có phần dư dương.',
    ],
    trap: 'Cho rằng x gây ra y chỉ vì các điểm tạo thành một đường thẳng.',
    walk: 'Dự đoán: 2 × 10 + 5 = 25. Phần dư: 22 − 25 = −3. Điểm này nằm thấp hơn đường thẳng 3 đơn vị.',
  },
  'sat.math.psda.probability': {
    idea: 'Xác suất = số trường hợp bạn muốn ÷ nhóm mà bạn chọn từ đó. Các từ như “if” hoặc “given” làm cho nhóm nhỏ lại.',
    steps: [
      'Tìm nhóm mà bạn chọn từ đó. Số đó là mẫu số (denominator).',
      'Trong nhóm đó, đếm số trường hợp bạn muốn.',
      'Chia và rút gọn.',
    ],
    trap: 'Sử dụng tổng của toàn bộ bảng thay vì nhóm được đưa ra trong điều kiện.',
    walk: 'Ta chọn trong số học sinh chơi quần vợt: 10 + 30 = 40. Trong đó 10 em học lớp 11. Vậy xác suất là 10/40 = 1/4. Tổng số 100 học sinh không phải là mẫu số.',
  },
  'sat.math.psda.inference': {
    idea: 'Một mẫu ngẫu nhiên (random sample) cho phép ước lượng về nhóm mà nó được lấy ra. Sai số (margin of error) cho một khoảng có khả năng, không phải chắc chắn.',
    steps: [
      'Hỏi xem mẫu được lấy từ đâu. Bạn chỉ có thể nói về nhóm đó.',
      'Lập khoảng: ước lượng − sai số đến ước lượng + sai số.',
      'Chọn cách nói thận trọng như “likely” hoặc “plausible”. Mẫu lớn hơn cho sai số nhỏ hơn.',
    ],
    trap: 'Mở rộng kết quả cho tất cả học sinh trong cả nước.',
    walk: 'Có khả năng từ 55% đến 65% học sinh tại trường đó thích làm bài tập về nhà trực tuyến. Chúng ta không thể nói về các trường khác.',
  },
  'sat.math.psda.statistical-claims': {
    idea: 'Hai câu hỏi riêng biệt: mẫu có được chọn ngẫu nhiên không (có thể tổng quát hóa không)? Các nhóm có được phân bổ ngẫu nhiên không (có thể khẳng định nguyên nhân không)?',
    steps: [
      'Tìm xem có chọn mẫu ngẫu nhiên không. Có: bạn có thể tổng quát hóa cho quần thể đó.',
      'Tìm xem có phân bổ ngẫu nhiên vào các nhóm không. Có: bạn có thể khẳng định mối quan hệ nhân quả.',
      'Nếu thiếu một yếu tố, hãy loại bỏ các lựa chọn cần yếu tố đó.',
    ],
    trap: 'Lẫn lộn giữa chọn mẫu ngẫu nhiên (random selection) và phân bổ ngẫu nhiên (random assignment).',
    walk: 'Người tham gia tự chọn, nên không có phân bổ ngẫu nhiên. Chúng ta không thể khẳng định rằng trà gây ra giấc ngủ tốt hơn. Họ cũng là tình nguyện viên tại một phòng gym, nên chúng ta không thể tổng quát hóa.',
  },
  'sat.math.geometry.area-volume': {
    idea: 'Nếu độ dài được nhân với k, diện tích sẽ được nhân với k² và thể tích được nhân với k³ (k là hệ số tỉ lệ).',
    steps: [
      'Chọn công thức. Những công thức phổ biến thường có trên bảng tra cứu.',
      'Kiểm tra xem bạn được cho bán kính hay đường kính.',
      'Đối với sự thay đổi kích thước, hãy dùng k cho độ dài, k² cho diện tích và k³ cho thể tích.',
    ],
    trap: 'Sử dụng đường kính trong một công thức cần bán kính.',
    walk: 'Độ dài được nhân với 2, nên thể tích được nhân với 2³ = 8.',
  },
  'sat.math.geometry.lines-angles-triangles': {
    idea: 'Góc trong một tam giác cộng lại bằng 180°. Trong các tam giác đồng dạng, các cạnh tương ứng có cùng tỉ lệ (similar triangles).',
    steps: [
      'Vẽ hình và ghi lại tất cả các số bạn biết.',
      'Điền các góc: đường thẳng là 180°, và các đường song song tạo ra các góc đồng vị (corresponding angles) bằng nhau.',
      'Với các tam giác đồng dạng, ghép các chữ cái theo đúng thứ tự rồi lập tỉ lệ thức.',
    ],
    trap: 'Ghép sai các cạnh. Hãy dựa vào thứ tự chữ cái, không dựa vào hình vẽ.',
    walk: 'AB khớp với DE, nên tỉ lệ là 9 ÷ 6 = 1.5. AC khớp với DF, nên DF = 8 × 1.5 = 12.',
  },
  'sat.math.geometry.right-triangles-trig': {
    idea: 'sin = đối diện ÷ huyền, cos = kề ÷ huyền, tan = đối diện ÷ kề. Hai góc nhọn (acute angles) cộng lại bằng 90°.',
    steps: [
      'Đánh dấu góc vuông. Cạnh đối diện với góc vuông là cạnh huyền (hypotenuse).',
      'Từ góc được hỏi, ghi nhãn các cạnh đối diện (opposite) và kề (adjacent).',
      'Chọn sin, cos hoặc tan. Nếu biết hai cạnh, dùng công thức a² + b² = c².',
    ],
    trap: 'Quên rằng cạnh đối và cạnh kề đổi chỗ khi bạn xét góc khác.',
    walk: 'A và B cộng lại bằng 90°, và cạnh đối diện với A là cạnh kề của B. Vì vậy, cos B = sin A = 3/5.',
  },
  'sat.math.geometry.circles': {
    idea: 'Trong (x − h)² + (y − k)² = r², tâm là (h, k) và số ở bên phải là bình phương của bán kính.',
    steps: [
      'Đọc tọa độ tâm với dấu ngược lại từ phương trình.',
      'Lấy căn bậc hai của vế phải để được bán kính.',
      'Đối với cung hoặc hình quạt, dùng phân số góc ÷ 360 của chu vi hoặc diện tích.',
    ],
    trap: 'Viết 49 là bán kính, hoặc giữ nguyên dấu từ phương trình.',
    walk: 'y + 3 là y − (−3), nên tâm là (2, −3). Bán kính là √49 = 7.',
  },
};
