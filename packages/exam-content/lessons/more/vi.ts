import type { LessonDictionary } from '../types';

/** ACT·TOEIC·영검에만 있는 유형의 레슨. 키는 스킬이 아니라 레슨 id (../index.ts의 LESSON_OF) */
export const MORE_LESSONS_VI: LessonDictionary = {
  'listening.detail': {
    idea: 'Câu hỏi hỏi một chi tiết: thời gian, địa điểm, giá tiền hoặc hành động. Người nói thường đổi kế hoạch, nên chi tiết nghe được đầu tiên có thể không phải là đáp án.',
    steps: [
      'Trước khi nghe, hãy đọc câu hỏi và xác định cần nghe gì: khi nào, ở đâu, ai hay bao nhiêu.',
      'Chú ý các từ báo hiệu thay đổi như but, actually, instead.',
      'Chọn chi tiết vẫn còn đúng ở cuối bài.',
    ],
    trap: 'Lựa chọn lặp lại từ bạn nghe được, nhưng kế hoạch đã thay đổi sau đó.',
    walk: '“It was, but …” hủy giờ cũ (ten). Kế hoạch mới là “at eleven in my office”, nên đáp án là (B).',
  },
  'listening.inference': {
    idea: 'Đáp án không được nói thẳng. Hãy hỏi vì sao người nói nói câu đó, chứ không phải từng từ nghĩa là gì.',
    steps: [
      'Đọc câu hỏi và xem nó hỏi về mục đích, người nói hay ý ngầm.',
      'Nghe kỹ câu ngay trước đó. Lý do thường nằm ở đấy.',
      'Chỉ suy ra một bước nhỏ từ điều đã nghe. Đừng tự thêm câu chuyện.',
    ],
    trap: 'Lựa chọn hiểu theo nghĩa đen hoặc suy diễn quá xa.',
    walk: 'Cô ấy cần báo cáo trước buổi trưa, còn anh ấy nói chưa có số liệu. Ý là báo cáo có thể bị trễ: (A). Anh ấy đang chờ phòng kinh doanh, chứ không làm việc ở đó.',
  },
  'listening.reason': {
    idea: 'Dạng này hỏi vì sao một việc xảy ra hoặc ai đó sẽ làm gì tiếp theo. Lý do và sự việc thường nằm ở hai câu khác nhau.',
    steps: [
      'Đọc câu hỏi và ghi nhớ sự việc được hỏi.',
      'Nghe phần nêu lý do: because, so, I need to, hoặc câu trả lời cho “Why?”',
      'Kiểm tra xem lựa chọn có giải thích được sự việc không. Chi tiết đúng chưa chắc là lý do.',
    ],
    trap: 'Chi tiết đúng nhưng không trả lời câu hỏi “vì sao”.',
    walk: 'Cô ấy đoán xe đạp bị hỏng, nhưng anh ấy nói không. Lý do là chị (em) gái cần dùng xe, nên đáp án là (B).',
  },
  'toeic.responses.wh': {
    idea: 'Từ đầu tiên quyết định đáp án. When cần thời gian, where cần địa điểm, who cần người.',
    steps: [
      'Nghe rõ từ đầu tiên và nhắc lại trong đầu cho đến khi nghe hết các lựa chọn.',
      'Loại những câu bắt đầu bằng yes hoặc no. Chúng không thể trả lời câu hỏi có từ để hỏi.',
      'Chấp nhận câu trả lời gián tiếp nếu nó giúp được người hỏi.',
    ],
    trap: 'Lựa chọn trả lời cho một từ để hỏi khác, hoặc có âm giống một từ trong câu hỏi.',
    walk: 'When hỏi thời gian. (A) là địa điểm, (C) trả lời bằng yes. “Not until ten” nghĩa là đến giờ đó (ten) mới mở cửa, nên đáp án là (B).',
  },
  'toeic.responses.yes-no': {
    idea: 'Câu trả lời đúng thường không có yes hay no mà trả lời theo cách khác.',
    steps: [
      'Xác định người hỏi thật sự muốn biết điều gì.',
      'Đừng chọn chỉ vì câu bắt đầu bằng yes hoặc no. Hãy kiểm tra phần phía sau.',
      'Với câu hỏi “A or B?”, hãy tìm A, B, cả hai, không cái nào, hoặc cái nào cũng được.',
    ],
    trap: 'Yes hoặc no đi kèm một chi tiết không liên quan đến câu hỏi.',
    walk: '“She starts on Monday” nghĩa là chưa gặp, vì quản lý mới chưa bắt đầu làm việc. (B) có yes nhưng nói về bữa trưa. Đáp án là (A).',
  },
  'toeic.responses.statements': {
    idea: 'Người nói không đặt câu hỏi nhưng vẫn cần một điều gì đó: giúp đỡ, đồng ý, lời khuyên hoặc thông tin.',
    steps: [
      'Hỏi xem người nói đang làm gì: nhờ giúp, mời, phàn nàn hay báo tin.',
      'Nghĩ trước một câu đáp tự nhiên rồi mới nghe các lựa chọn.',
      'Chọn câu mà một người tốt bụng sẽ nói.',
    ],
    trap: 'Câu đáp cùng chủ đề nhưng bỏ qua điều người nói cần.',
    walk: 'Người nói cần giúp mang chiếc hộp nặng. “Let me take one side” là lời đề nghị giúp đỡ, nên đáp án là (B). (A) và (C) chỉ lặp lại box.',
  },
  'toeic.sentences.word-form': {
    idea: 'Các lựa chọn là những dạng khác nhau của một từ. Vị trí trong câu quyết định dạng từ, nên thường không cần hiểu hết nghĩa.',
    steps: [
      'Nhìn các từ ngay trước và sau chỗ trống.',
      'Xác định vai trò của chỗ trống: gọi tên (danh từ), bổ nghĩa cho danh từ (tính từ) hay cho hành động (trạng từ).',
      'Nếu có hai danh từ đều hợp, hãy xem câu cần người hay vật.',
    ],
    trap: 'Chọn tính từ khi chỗ trống bổ nghĩa cho động từ.',
    walk: 'Chỗ trống cho biết nhân viên “answered” như thế nào. Từ bổ nghĩa cho động từ là trạng từ, nên đáp án là “politely”, (B).',
  },
  'toeic.sentences.verbs': {
    idea: 'Kiểm tra lần lượt ba điều: chủ ngữ, chủ động hay bị động, và thời gian.',
    steps: [
      'Tìm chủ ngữ thật và bỏ qua những cụm như “of the products”.',
      'Hỏi xem chủ ngữ thực hiện hay chịu tác động của hành động.',
      'Tìm từ chỉ thời gian như yesterday, since, by next month.',
    ],
    trap: 'Chia động từ theo danh từ gần nhất thay vì theo chủ ngữ.',
    walk: 'Hóa đơn không tự gửi mà được người khác gửi, nên cần thể bị động. “Yesterday” là quá khứ, vậy đáp án là “were sent”, (B).',
  },
  'toeic.sentences.connectors': {
    idea: 'Chỉ cần kiểm tra hai điều: sau chỗ trống là gì, và hai phần liên hệ với nhau thế nào.',
    steps: [
      'Xem sau chỗ trống là cụm danh từ hay mệnh đề (chủ ngữ + động từ).',
      'Giới từ đứng trước danh từ, liên từ đứng trước mệnh đề.',
      'Sau đó chọn đúng quan hệ: lý do, tương phản, thời gian hay điều kiện.',
    ],
    trap: 'Although và despite gần như cùng nghĩa, nhưng chỉ một từ đúng ngữ pháp.',
    walk: '“The rain” là cụm danh từ nên không dùng “Although”. Trời mưa mà vẫn bắt đầu đúng giờ là tương phản, vậy đáp án là “Despite”, (B).',
  },
  'toeic.sentences.vocabulary': {
    idea: 'Mọi lựa chọn đều đúng ngữ pháp. Từ đúng là từ kết hợp tự nhiên với từ bên cạnh.',
    steps: [
      'Tìm từ đi cùng chỗ trống, thường là danh từ phía sau.',
      'Nhớ lại các cụm cố định như “meet a deadline”, “place an order”.',
      'Kiểm tra nghĩa của cả câu.',
    ],
    trap: 'Từ có nghĩa hoặc cách viết gần giống nhưng không đi với danh từ đó.',
    walk: 'Từ đi cùng là “a survey”. Tiếng Anh nói “conduct a survey”, nên đáp án là (A). “Conclude” chỉ có hình thức gần giống.',
  },
  'text.flow': {
    idea: 'Chỗ trống phụ thuộc vào các câu xung quanh. Hãy đọc ít nhất một câu trước và một câu sau.',
    steps: [
      'Đọc câu trước và tự nói mối quan hệ: nhưng, vì vậy, ví dụ hay sau đó?',
      'Đọc câu sau và tìm những từ chỉ ngược lại phía trước như this, they, one.',
      'Đặt lựa chọn vào chỗ trống rồi đọc lại cả đoạn.',
    ],
    trap: 'Lựa chọn nghe ổn trong riêng câu đó nhưng làm đứt mạch bài.',
    walk: 'Thang máy đang được sửa nên chỉ dùng cầu thang trong thời gian này. “Until it is fixed” nêu khoảng thời gian đó, nên đáp án là (C).',
  },
  'toeic.passages.purpose': {
    idea: 'Mục đích là lý do bài được viết: người viết muốn người đọc biết hoặc làm gì.',
    steps: [
      'Xem ai viết và ai sẽ đọc.',
      'Đọc hai câu đầu và những lời đề nghị như please, could you.',
      'Chọn đáp án bao quát cả bài, không chỉ một dòng.',
    ],
    trap: 'Chi tiết đúng nhưng chỉ là một phần nhỏ của bài.',
    walk: 'Cốc đã bán hết và người viết hỏi khách chọn cốc màu xanh lá hay hoàn tiền. Đáp án là (B). Cốc màu xanh lá chỉ là một trong các lựa chọn.',
  },
  'reading.detail': {
    idea: 'Đáp án có trong bài nhưng thường được diễn đạt khác. Điều kiện và ngoại lệ là quan trọng nhất.',
    steps: [
      'Đánh dấu từ khóa trong câu hỏi: tên, ngày hoặc con số.',
      'Tìm chỗ đó trong bài và đọc hết câu.',
      'Xem gần đó có except, only, unless hay but không.',
    ],
    trap: 'Lựa chọn dùng lại từ trong bài nhưng bỏ sót ngoại lệ.',
    walk: 'Trẻ dưới sáu tuổi (six) được miễn phí, “except on holidays”. Câu hỏi nói về ngày lễ nên thuộc ngoại lệ, và em bé phải trả $12.',
  },
  'toeic.passages.inference': {
    idea: 'Có câu cần hai thông tin, đôi khi nằm ở hai bài. Hãy ghép lại rồi suy ra một bước nhỏ.',
    steps: [
      'Đọc câu hỏi và xác định cần những thông tin nào.',
      'Nếu một bài nêu quy định, hãy tìm trường hợp tương ứng ở bài kia.',
      'Chỉ chọn điều mà hai thông tin cùng chứng minh.',
    ],
    trap: 'Đáp án chỉ dựa vào một bài và quên điều kiện ở bài kia.',
    walk: 'Đơn hàng trên $50, nhưng phần lớn là chiếc ghế, mà đồ nội thất không được tính. Bỏ chiếc ghế ra chỉ còn $20, nên khách có lẽ phải trả phí giao hàng.',
  },
  'eiken2.words': {
    idea: 'Phần còn lại của câu cho biết nghĩa cần tìm. Hãy xác định nghĩa trước rồi mới tìm từ.',
    steps: [
      'Đọc đến hết và tìm manh mối: lý do, kết quả hoặc ví dụ.',
      'Nói từ còn thiếu bằng tiếng mẹ đẻ của bạn.',
      'Chọn từ có nghĩa đó và kiểm tra xem có hợp với câu không.',
    ],
    trap: 'Từ cùng chủ đề nhưng không khớp với manh mối.',
    walk: 'Nhiều tuần không mưa nghĩa là đất không có nước. Đáp án là “dry”, (A). “Weather” liên quan đến chủ đề nhưng không miêu tả mặt đất.',
  },
  'eiken2.phrases': {
    idea: 'Cụm từ có nghĩa riêng, thường không thể đoán từ từng từ một.',
    steps: [
      'Tìm manh mối ở nửa còn lại của câu hoặc câu kế tiếp.',
      'Xác định chỗ đó cần hành động gì.',
      'Học cụm từ cùng một câu ví dụ, đừng học từng từ.',
    ],
    trap: 'Các cụm dùng chung động từ như put off, put on, put out.',
    walk: 'Cậu ấy mệt và làm bài tập vào “the next day”, tức là đã hoãn lại. “Put off” nghĩa là hoãn, nên đáp án là (A).',
  },
  'act.topic-development': {
    idea: 'Mỗi câu phải phục vụ ý chính của đoạn. Chỉ thú vị thôi thì chưa đủ lý do để giữ lại.',
    steps: [
      'Nói trọng tâm của đoạn bằng vài từ.',
      'Hỏi xem câu đó thêm gì cho trọng tâm. Nếu đề cho mục tiêu, chỉ kiểm tra mục tiêu đó.',
      'Quyết định giữ hay bỏ trước, rồi chọn lý do đúng sự thật.',
    ],
    trap: 'Chọn đúng keep hoặc delete nhưng lý do lại sai.',
    walk: 'Trọng tâm là cách nấu ăn của bà. Nơi trồng cardamom không giúp gì cho trọng tâm, nên cần bỏ câu đó.',
  },
  'act.concision': {
    idea: 'Lựa chọn tốt nhất nói đủ ý cần thiết đúng một lần, bằng từ chính xác và hợp giọng văn.',
    steps: [
      'Tìm chỗ một ý được nói hai lần.',
      'Thử lựa chọn ngắn nhất trước. Nếu không mất ý nào thì giữ nó.',
      'Nếu độ dài gần bằng nhau, chọn từ chính xác nhất trong ngữ cảnh.',
    ],
    trap: 'Cụm từ dài, trang trọng nhưng không thêm ý mới.',
    walk: '“Twins” đã có nghĩa là hai người, “returned” đã có nghĩa là quay về. “The twins returned to the house where they had been born” là đủ.',
  },
  'act.number': {
    idea: 'Lũy thừa, số phức và ma trận đều có vài quy tắc cố định. Hãy viết quy tắc ra trước khi dùng.',
    steps: [
      'Xác định quy tắc cần dùng: nhân hai lũy thừa thì cộng số mũ, lũy thừa của lũy thừa thì nhân số mũ.',
      'Với số mũ phân số, mẫu số cho biết căn bậc mấy, tử số cho biết lũy thừa bậc mấy. Với i, hãy thay i² bằng −1.',
      'Tính từng bước và kiểm tra dấu ở cuối.',
    ],
    trap: 'Coi số mũ phân số là phép nhân với phân số đó.',
    walk: 'Mẫu số 3 là căn bậc ba: căn bậc ba của 8 là 2. Tử số 2 là bình phương: 2² = 4.',
  },
  'act.area-volume': {
    idea: 'Viết công thức trước rồi mới thay số. ACT không cho bảng công thức, nên hãy học thuộc các công thức thường gặp.',
    steps: [
      'Viết công thức, ví dụ hình trụ (cylinder) là V = πr²h.',
      'Kiểm tra xem đề cho bán kính (radius) hay đường kính (diameter).',
      'Khi hình phóng to k lần, diện tích tăng k² lần và thể tích tăng k³ lần.',
    ],
    trap: 'Dùng đường kính trong công thức cần bán kính.',
    walk: 'Đường kính là 6 nên bán kính là 3. V = π × 3² × 5 = 45π inch khối.',
  },
};
