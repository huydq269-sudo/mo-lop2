(function () {
  'use strict';

  const IOE_PARENT_GUIDE = {
  "1-1": {
    "why": "Quả chuối chín có màu vàng (yellow).",
    "teachTip": "Mẹ hỏi bé Mỡ: Chuối chín màu gì? Tiếng Anh là Yellow."
  },
  "1-2": {
    "why": "Một bàn tay có 5 ngón (five).",
    "teachTip": "Cùng Mỡ xòe 1 bàn tay và đếm One, two, three, four, five!"
  },
  "1-3": {
    "why": "Con mèo (cat) kêu meo meo.",
    "teachTip": "Nhắc bé: Cat là con mèo, Dog là con chó."
  },
  "1-4": {
    "why": "Ta viết vào quyển vở (notebook).",
    "teachTip": "Cầm quyển vở của Mỡ lên và đọc to 'notebook'."
  },
  "1-5": {
    "why": "Apple (quả táo) là trái cây.",
    "teachTip": "Cho bé phân biệt đồ dùng học tập và trái cây."
  },
  "1-6": {
    "why": "Bầu trời ngày nắng có màu xanh dương (blue).",
    "teachTip": "Chỉ lên bầu trời và hỏi 'What color?' -> Blue."
  },
  "1-7": {
    "why": "2 + 3 = 5 (five).",
    "teachTip": "Kết hợp toán lớp 2: hai cộng ba bằng năm, tiếng Anh là Five."
  },
  "1-8": {
    "why": "Cục tẩy (eraser) dùng để xóa nét bút chì.",
    "teachTip": "Chỉ vào cục tẩy trên bàn học: 'This is an eraser'."
  },
  "1-9": {
    "why": "Mẹ của mẹ là bà ngoại (grandmother).",
    "teachTip": "Ôn từ gia đình: mother (mẹ), grandmother (bà)."
  },
  "1-10": {
    "why": "Chúng ta nhìn bằng đôi mắt (eyes).",
    "teachTip": "Chỉ vào mắt Mỡ và nói 'Two eyes'."
  },
  "1-11": {
    "why": "Con cá (fish) bơi dưới nước.",
    "teachTip": "Nhắc lại từ 'fish' (con cá) và động tác bơi."
  },
  "1-12": {
    "why": "Màu đỏ pha màu trắng ra màu hồng (pink) yêu thích của bé Mỡ!",
    "teachTip": "Hỏi bé màu hồng tiếng Anh là gì -> Pink."
  },
  "1-13": {
    "why": "Chúng ta ngồi trên chiếc ghế (chair).",
    "teachTip": "Chỉ vào cái ghế đang ngồi: 'chair'."
  },
  "1-14": {
    "why": "10 trừ 2 bằng 8 (eight).",
    "teachTip": "Cho bé đếm ngược từ ten: ten, nine, eight!"
  },
  "1-15": {
    "why": "Trái nghĩa với to (big) là nhỏ (small).",
    "teachTip": "Làm động tác tay rộng 'big' và tay khép nhỏ 'small'."
  },
  "2-1": {
    "why": "Hỏi tên ('What's your name?') thì đáp 'My name is ...'.",
    "teachTip": "Bố mẹ đóng vai hỏi tên để bé tự trả lời 'My name is Mo'."
  },
  "2-2": {
    "why": "Hỏi tuổi ('How old are you?') trả lời bằng số tuổi: 'I'm seven years old.'",
    "teachTip": "Nhấn mạnh 'How old' là hỏi tuổi nhé."
  },
  "2-3": {
    "why": "'How are you?' hỏi thăm sức khỏe -> 'I'm fine, thank you.'",
    "teachTip": "Luyện phản xạ chào hỏi lịch sự hàng ngày."
  },
  "2-4": {
    "why": "Đáp lại lời tạm biệt 'Goodbye' là 'Bye-bye!'.",
    "teachTip": "Vẫy tay chào mỗi sáng đi học: 'Goodbye! - Bye-bye!'"
  },
  "2-5": {
    "why": "Câu hỏi 'What color' hỏi màu sắc -> trả lời bằng tên màu (It's pink).",
    "teachTip": "Hỏi thử màu chiếc bút trên bàn để bé trả lời."
  },
  "2-6": {
    "why": "Câu hỏi Yes/No với 'Is this...?' khi đồng ý đáp 'Yes, it is.'",
    "teachTip": "Nhắc bé: Yes đi với is, No đi với isn't."
  },
  "2-7": {
    "why": "Câu hỏi bắt đầu bằng 'Do you...?' thì trả lời 'Yes, I do.' hoặc 'No, I don't.'",
    "teachTip": "Cho bé nhớ cặp hỏi-đáp: Do you -> Yes, I do."
  },
  "2-8": {
    "why": "Hỏi 1 đồ vật 'What is this?' trả lời 'It's a ...'.",
    "teachTip": "Chỉ vào 1 cái thước kẻ rồi đọc 'It's a ruler'."
  },
  "2-9": {
    "why": "Đáp lại 'Rất vui được gặp bạn' là 'Nice to meet you, too.'",
    "teachTip": "Từ 'too' ở cuối nghĩa là 'cũng vậy'."
  },
  "2-10": {
    "why": "Đáp lại lời cảm ơn lịch sự là 'You're welcome' (Không có gì đâu).",
    "teachTip": "Dạy bé nói 'Thank you' và đáp lại tự nhiên."
  },
  "2-11": {
    "why": "Từ 2 vật trở lên (three books) dùng 'There are'.",
    "teachTip": "1 đồ vật dùng There is, nhiều đồ vật dùng There are."
  },
  "2-12": {
    "why": "Chào buổi sáng thì cô giáo chào lại 'Good morning'.",
    "teachTip": "Nhắc giờ buổi sáng dùng Good morning."
  },
  "2-13": {
    "why": "'Who' dùng để hỏi về NGƯỜI -> chọn sister (chị/em gái).",
    "teachTip": "Giải thích: Who = ai, nên phải chọn từ chỉ người."
  },
  "2-14": {
    "why": "Câu hỏi với 'Can you...?' đáp lại bằng 'Yes, I can.'",
    "teachTip": "Lấy đúng chữ đứng đầu câu hỏi (Can) để trả lời nhé!"
  },
  "2-15": {
    "why": "Trời nắng vàng là 'sunny' (sun = mặt trời).",
    "teachTip": "Nhìn qua cửa sổ xem hôm nay có sunny không."
  },
  "3-1": {
    "why": "Với 'I' (tôi/em) luôn đi với động từ to be 'am'.",
    "teachTip": "Cho bé đọc thuộc cụm 'I am seven' (I'm seven)."
  },
  "3-2": {
    "why": "'She' (cô ấy/bạn nữ) chỉ 1 người nên dùng 'is'.",
    "teachTip": "Nhớ: He/She/It đi với 'is'."
  },
  "3-3": {
    "why": "'apple' bắt đầu bằng nguyên âm 'a' nên dùng 'an'.",
    "teachTip": "Nhắc mẹo 5 chữ cái u-e-o-a-i đứng đầu từ thì dùng 'an'."
  },
  "3-4": {
    "why": "'blue' bắt đầu bằng phụ âm 'b' nên dùng 'a'.",
    "teachTip": "Một chiếc xe đạp màu xanh -> a blue bike."
  },
  "3-5": {
    "why": "'We' (chúng tôi) đi với động từ 'have' (có).",
    "teachTip": "Đọc to câu mẫu: 'We have two cats'."
  },
  "3-6": {
    "why": "'your name' là số ít nên đi với 'is' (What is your name?).",
    "teachTip": "Ghép What + is = What's."
  },
  "3-7": {
    "why": "Ở bên trong hộp dùng giới từ 'in'.",
    "teachTip": "Đặt cục tẩy vào trong hộp bút làm mẫu 'in the box'."
  },
  "3-8": {
    "why": "Ở trên bề mặt bàn dùng 'on'.",
    "teachTip": "Đặt cây bút lên trên bàn -> 'on the desk'."
  },
  "3-9": {
    "why": "Ở phía dưới dùng giới từ 'under'.",
    "teachTip": "Cúi nhìn gầm ghế: 'under the chair'."
  },
  "3-10": {
    "why": "Cụm 'I like ...' nghĩa là em thích cái gì đó.",
    "teachTip": "Hỏi Mỡ thích món gì: 'I like...'"
  },
  "3-11": {
    "why": "Hỏi số lượng vật đếm được dùng 'How many'.",
    "teachTip": "Mỗi khi đếm đồ vật 1, 2, 3... ta hỏi 'How many'."
  },
  "3-12": {
    "why": "'They' (họ/các bạn ấy) là số nhiều nên dùng 'are'.",
    "teachTip": "We/You/They đi với 'are'."
  },
  "3-13": {
    "why": "Chim có thể bay -> dùng 'can' (có thể).",
    "teachTip": "Vỗ tay làm cánh chim và đọc 'A bird can fly'."
  },
  "3-14": {
    "why": "Lời yêu cầu trong lớp: 'Open your book' (Hãy mở sách của con ra).",
    "teachTip": "Tập khẩu lệnh lớp học: Open your book / Close your book."
  },
  "3-15": {
    "why": "Có 1 chú chó -> dùng 'a' hoặc 'one'.",
    "teachTip": "Một chú chó dùng 'a dog'."
  },
  "4-1": {
    "why": "Từ đúng là 'apple' (quả táo) -> thiếu chữ 'p'.",
    "teachTip": "Đánh vần chậm cùng Mỡ: a - p - p - l - e."
  },
  "4-2": {
    "why": "Từ đúng là 'cat' (con mèo) -> thiếu chữ 'a'.",
    "teachTip": "Đánh vần 3 chữ cái: c - a - t."
  },
  "4-3": {
    "why": "Từ đúng là 'dog' (con chó) -> thiếu chữ 'o'.",
    "teachTip": "Đọc to 'dog' và đánh vần d - o - g."
  },
  "4-4": {
    "why": "Từ đúng là 'book' (quyển sách) -> thiếu chữ 'o'.",
    "teachTip": "Nhắc từ book có hai chữ 'o' đứng cạnh nhau."
  },
  "4-5": {
    "why": "Từ đúng là 'pen' (bút mực) -> thiếu chữ 'e'.",
    "teachTip": "Đánh vần p - e - n."
  },
  "4-6": {
    "why": "Từ đúng là 'bag' (cặp sách) -> thiếu chữ 'a'.",
    "teachTip": "Từ ngắn 3 chữ cái: b - a - g."
  },
  "4-7": {
    "why": "Từ đúng là 'sun' (mặt trời) -> thiếu chữ 'u'.",
    "teachTip": "Đọc 'sun' gần giống tiếng 'săn', nhưng viết s - u - n."
  },
  "4-8": {
    "why": "Từ đúng là 'fish' (con cá) -> thiếu chữ 'i'.",
    "teachTip": "Đánh vần f - i - s - h."
  },
  "4-9": {
    "why": "Từ đúng là 'banana' (quả chuối) -> thiếu chữ 'a'.",
    "teachTip": "Chia nhịp ba âm tiết: ba - na - na."
  },
  "4-10": {
    "why": "Từ đúng là 'milk' (sữa) -> thiếu chữ 'i'.",
    "teachTip": "Mỗi sáng uống 'milk', viết là m - i - l - k."
  },
  "4-11": {
    "why": "Từ đúng là 'cake' (bánh kem) -> thiếu chữ 'a'.",
    "teachTip": "Bánh sinh nhật: c - a - k - e."
  },
  "4-12": {
    "why": "Từ đúng là 'bird' (con chim) -> thiếu chữ 'i'.",
    "teachTip": "Đánh vần b - i - r - d."
  },
  "4-13": {
    "why": "Từ đúng là 'car' (xe ô tô) -> thiếu chữ 'a'.",
    "teachTip": "Chỉ chiếc xe đua của Mỡ: c - a - r."
  },
  "4-14": {
    "why": "Từ đúng là 'flower' (bông hoa) -> thiếu chữ 'o'.",
    "teachTip": "Đánh vần f - l - o - w - e - r."
  },
  "4-15": {
    "why": "Từ đúng là 'hat' (cái mũ) -> thiếu chữ 'a'.",
    "teachTip": "Từ 3 chữ cái rất dễ nhớ: h - a - t."
  },
  "5-1": {
    "why": "Xếp lại thành 'red' (màu đỏ).",
    "teachTip": "Nhìn hình tròn đỏ và ghép 3 chữ r - e - d."
  },
  "5-2": {
    "why": "Xếp lại thành 'blue' (màu xanh dương).",
    "teachTip": "Ghép từ bắt đầu bằng chữ b: b - l - u - e."
  },
  "5-3": {
    "why": "Xếp lại thành 'duck' (con vịt).",
    "teachTip": "Âm đầu /d/ -> d - u - c - k."
  },
  "5-4": {
    "why": "Xếp lại thành 'pig' (con lợn).",
    "teachTip": "3 chữ cái ngắn gọn: p - i - g."
  },
  "5-5": {
    "why": "Xếp lại thành 'milk' (sữa).",
    "teachTip": "Từ quen thuộc bắt đầu bằng m: m - i - l - k."
  },
  "5-6": {
    "why": "Xếp lại thành 'ball' (quả bóng).",
    "teachTip": "Nhắc bé có 2 chữ l ở cuối: b - a - l - l."
  },
  "5-7": {
    "why": "Xếp lại thành 'bike' (xe đạp).",
    "teachTip": "Xe đạp nhỏ của bé: b - i - k - e."
  },
  "5-8": {
    "why": "Xếp lại thành 'star' (ngôi sao).",
    "teachTip": "Ngôi sao thưởng của Mỡ: s - t - a - r."
  },
  "5-9": {
    "why": "Xếp lại thành 'tree' (cái cây).",
    "teachTip": "Nhớ cặp chữ 'ee' ở cuối: t - r - e - e."
  },
  "5-10": {
    "why": "Xếp lại thành 'house' (ngôi nhà).",
    "teachTip": "Bắt đầu bằng chữ h: h - o - u - s - e."
  },
  "5-11": {
    "why": "Xếp lại thành 'water' (nước).",
    "teachTip": "Bắt đầu bằng w: w - a - t - e - r."
  },
  "5-12": {
    "why": "Xếp lại thành 'pencil' (bút chì).",
    "teachTip": "Bút chì của bé: p - e - n - c - i - l."
  },
  "5-13": {
    "why": "Xếp lại thành 'ruler' (thước kẻ).",
    "teachTip": "Bắt đầu bằng chữ r: r - u - l - e - r."
  },
  "5-14": {
    "why": "Xếp lại thành 'cake' (bánh ngọt).",
    "teachTip": "Bánh kem ngon: c - a - k - e."
  },
  "5-15": {
    "why": "Xếp lại thành 'toy' (đồ chơi).",
    "teachTip": "3 chữ cái: t - o - y."
  },
  "6-1": {
    "why": "'red, blue, pink' là màu sắc; 'cat' (con mèo) là con vật.",
    "teachTip": "Hỏi Mỡ xem 3 từ nào chỉ màu sắc để loại từ còn lại."
  },
  "6-2": {
    "why": "'dog, duck, pig' là động vật; 'pen' là bút mực.",
    "teachTip": "Tìm 3 bạn động vật rồi khoanh đồ dùng khác nhóm."
  },
  "6-3": {
    "why": "'apple, banana, orange' là hoa quả; 'ruler' là thước kẻ.",
    "teachTip": "3 loại quả ăn được, thước kẻ không phải quả!"
  },
  "6-4": {
    "why": "'one, five, ten' là số đếm; 'book' là quyển sách.",
    "teachTip": "Đọc theo số đếm 1, 5, 10 để thấy 'book' khác loại."
  },
  "6-5": {
    "why": "'pen, pencil, eraser' là đồ dùng học tập; 'milk' là đồ uống.",
    "teachTip": "Đồ dùng trong hộp bút khác với sữa uống."
  },
  "6-6": {
    "why": "'mother, father, sister' là người trong gia đình; 'chair' là cái ghế.",
    "teachTip": "Nhắc lại nghĩa các từ gia đình."
  },
  "6-7": {
    "why": "'eye, ear, nose' là bộ phận trên khuôn mặt; 'bus' là xe buýt.",
    "teachTip": "Cùng Mỡ chỉ lên mắt, tai, mũi mình nhé."
  },
  "6-8": {
    "why": "'car, bike, bus' là xe cộ; 'cake' là bánh ngọt.",
    "teachTip": "3 phương tiện đi lại và 1 món ăn."
  },
  "6-9": {
    "why": "'happy, sad, big' là từ miêu tả; 'hat' là cái mũ (đồ vật).",
    "teachTip": "Tìm từ chỉ đồ vật khác với các từ chỉ cảm xúc/kích thước."
  },
  "6-10": {
    "why": "'run, jump, swim' là hoạt động; 'table' là cái bàn.",
    "teachTip": "Thử làm động tác chạy, nhảy, bơi cho bé nhớ nghĩa."
  },
  "6-11": {
    "why": "'Monday, Sunday, Friday' là ngày trong tuần; 'Apple' là quả táo.",
    "teachTip": "Các thứ trong tuần luôn viết hoa và có đuôi -day."
  },
  "6-12": {
    "why": "'water, milk, juice' là đồ uống; 'ruler' là thước kẻ.",
    "teachTip": "Hỏi bé 3 thứ nào uống được?"
  },
  "6-13": {
    "why": "'sun, moon, star' ở trên bầu trời; 'bag' là cặp sách.",
    "teachTip": "Ngước lên trời có mặt trời, mặt trăng, ngôi sao."
  },
  "6-14": {
    "why": "'desk, chair, board' có trong lớp học; 'fish' là con cá.",
    "teachTip": "Tìm 3 đồ vật ở lớp học của Mỡ."
  },
  "6-15": {
    "why": "'morning, afternoon, evening' chỉ buổi trong ngày; 'yellow' là màu vàng.",
    "teachTip": "Ôn 3 buổi sáng, trưa/chiều, tối."
  },
  "7-1": {
    "why": "Apple nghĩa là quả táo.",
    "teachTip": "Gắn hình quả táo đỏ với chữ apple."
  },
  "7-2": {
    "why": "Cat nghĩa là con mèo.",
    "teachTip": "Đọc 'cat' - con mèo kêu meo meo."
  },
  "7-3": {
    "why": "Pink là màu hồng.",
    "teachTip": "Màu hồng dâu rất hợp với bé Mỡ!"
  },
  "7-4": {
    "why": "Bag là cái túi / cặp sách.",
    "teachTip": "Sáng đi học Mỡ đeo 'bag'."
  },
  "7-5": {
    "why": "Flower là bông hoa.",
    "teachTip": "Đọc chậm hai âm: flau-ờ -> flower."
  },
  "7-6": {
    "why": "Book là quyển sách.",
    "teachTip": "Mở sách ra: Open your book."
  },
  "7-7": {
    "why": "Dog là con chó.",
    "teachTip": "Đọc rõ âm /g/ ở cuối: dog."
  },
  "7-8": {
    "why": "House là ngôi nhà.",
    "teachTip": "Phân biệt 'house' (ngôi nhà) và 'home' (tổ ấm)."
  },
  "7-9": {
    "why": "Cake là bánh ngọt.",
    "teachTip": "Bánh sinh nhật gọi là birthday cake."
  },
  "7-10": {
    "why": "Milk là sữa.",
    "teachTip": "Uống sữa mỗi ngày để cao lớn: drink milk."
  },
  "7-11": {
    "why": "Ruler là thước kẻ.",
    "teachTip": "Đồ dùng kẻ gạch chân trong vở."
  },
  "7-12": {
    "why": "Eyes là đôi mắt (số nhiều có -s).",
    "teachTip": "2 mắt nên thêm chữ s: two eyes."
  },
  "7-13": {
    "why": "Friend là người bạn.",
    "teachTip": "Đọc 'fren' -> bạn thân là best friend."
  },
  "7-14": {
    "why": "Teacher là giáo viên.",
    "teachTip": "Chào cô giáo mỗi sáng: Hello teacher!"
  },
  "7-15": {
    "why": "Sun là mặt trời.",
    "teachTip": "Mặt trời nắng ấm -> sunny."
  },
  "8-1": {
    "why": "Giới thiệu tên: My name is Mo.",
    "teachTip": "Từ viết hoa 'My' đứng đầu câu, tên riêng 'Mo.' có dấu chấm ở cuối."
  },
  "8-2": {
    "why": "Nói tuổi: I am seven. (Em 7 tuổi.)",
    "teachTip": "Chữ 'I' đứng đầu, rồi đến 'am', cuối cùng là số tuổi."
  },
  "8-3": {
    "why": "Đây là bút của em: This is my pen.",
    "teachTip": "Ghép cụm 'This is' (Đây là) rồi tới 'my pen' (bút của tôi)."
  },
  "8-4": {
    "why": "Em thích mèo: I like cats.",
    "teachTip": "Theo thứ tự: Ai (I) + thích (like) + con gì (cats.)."
  },
  "8-5": {
    "why": "Nó màu hồng: It is pink.",
    "teachTip": "Cụm 'It is' đứng trước rồi tới tên màu có dấu chấm."
  },
  "8-6": {
    "why": "Em có một chú chó: I have a dog.",
    "teachTip": "Thứ tự: I (em) + have (có) + a dog. (một chú chó)."
  },
  "8-7": {
    "why": "Hỏi thăm: How are you?",
    "teachTip": "'How' viết hoa đứng đầu, cuối câu có dấu chấm hỏi."
  },
  "8-8": {
    "why": "Cô ấy là giáo viên: She is a teacher.",
    "teachTip": "Ai (She) + is + nghề nghiệp (a teacher.)."
  },
  "8-9": {
    "why": "Quả táo màu đỏ: The apple is red.",
    "teachTip": "'The' viết hoa đầu câu -> The apple + is + red."
  },
  "8-10": {
    "why": "Em có hai quyển sách: I have two books.",
    "teachTip": "Số lượng đứng trước danh từ: two books."
  },
  "8-11": {
    "why": "Rất vui được gặp bạn: Nice to meet you.",
    "teachTip": "Cho bé đọc thành nhịp quen thuộc Nice - to - meet - you."
  },
  "8-12": {
    "why": "Quyển sách ở trên bàn: The book is on the desk.",
    "teachTip": "Vật (The book) + is + vị trí (on the desk)."
  },
  "8-13": {
    "why": "Em biết hát: I can sing.",
    "teachTip": "I + can (có thể) + hành động (sing.)."
  },
  "8-14": {
    "why": "Tên bạn là gì?: What is your name?",
    "teachTip": "'What' viết hoa đầu câu, 'name?' có dấu hỏi ở cuối."
  },
  "8-15": {
    "why": "Em yêu mẹ của em: I love my mom.",
    "teachTip": "Câu ấm áp: I + love + my mom."
  },
  "9-1": {
    "why": "Đoạn văn nói: 'My name is Mo.' -> Đúng (True).",
    "teachTip": "Tìm tên 'Mo' ngay câu thứ hai."
  },
  "9-2": {
    "why": "Đoạn văn ghi 'seven' (7 tuổi), không phải 'eight' (8) -> Sai (False).",
    "teachTip": "Cho bé đối chiếu số tuổi seven vs eight."
  },
  "9-3": {
    "why": "'I have a pink bag' -> Đúng (True).",
    "teachTip": "Tìm từ khóa 'pink bag' trong bài."
  },
  "9-4": {
    "why": "Bài viết 'two blue pens' (2 bút), không phải 'three' (3) -> Sai.",
    "teachTip": "So sánh chữ số 'two' trong bài với 'three' ở câu hỏi."
  },
  "9-5": {
    "why": "Câu cuối ghi 'I like cats and apples.' -> Đúng.",
    "teachTip": "Đọc câu cuối cùng để kiểm chứng."
  },
  "9-6": {
    "why": "Bài viết 'a white desk' (bàn màu trắng) -> Đúng.",
    "teachTip": "Tìm từ 'desk' xem màu đứng trước nó."
  },
  "9-7": {
    "why": "Bài viết 'on the desk' (trên bàn), không phải 'under' (dưới) -> Sai.",
    "teachTip": "So sánh hai từ chỉ vị trí: on (trên) vs under (dưới)."
  },
  "9-8": {
    "why": "'My cute teddy bear is on the bed.' -> Đúng.",
    "teachTip": "Tìm cụm 'teddy bear' trong đoạn."
  },
  "9-9": {
    "why": "Bài viết 'a small bed' (giường nhỏ), không phải 'big' -> Sai.",
    "teachTip": "Nhớ small = nhỏ, big = to."
  },
  "9-10": {
    "why": "Câu cuối: 'The room is very clean.' -> Đúng.",
    "teachTip": "Từ 'clean' nghĩa là sạch sẽ."
  },
  "9-11": {
    "why": "Bài ghi 'Today is Sunday.' (Chủ Nhật) -> Sai.",
    "teachTip": "Kiểm tra tên thứ ngay câu đầu tiên."
  },
  "9-12": {
    "why": "'Nam and his family go to the zoo.' -> Đúng.",
    "teachTip": "'zoo' là sở thú."
  },
  "9-13": {
    "why": "Bài ghi 'one big elephant' (1 con voi), không phải 'two' -> Sai.",
    "teachTip": "Đối chiếu 'one' với 'two'."
  },
  "9-14": {
    "why": "Câu 'The monkeys like bananas.' giống hệt trong bài -> Đúng.",
    "teachTip": "Nhớ từ monkey (khỉ) và banana (chuối)."
  },
  "9-15": {
    "why": "Câu cuối 'They are very happy!' -> Đúng.",
    "teachTip": "Happy là vui vẻ."
  },
  "10-1": {
    "why": "Câu nghe nói: 'My favorite color is pink.' (Màu yêu thích là màu hồng).",
    "teachTip": "Nghe từ khóa 'pink' ở cuối câu."
  },
  "10-2": {
    "why": "Câu nghe nhắc tới 'cat' (con mèo dễ thương).",
    "teachTip": "Bắt từ khóa con vật ở cuối: 'cat'."
  },
  "10-3": {
    "why": "Bé nói 'I am seven years old' -> 7 tuổi.",
    "teachTip": "Nghe số đứng trước 'years old': seven."
  },
  "10-4": {
    "why": "Cô giáo bảo 'Please open your book.' (Mở sách ra).",
    "teachTip": "Nghe từ cuối câu: 'book'."
  },
  "10-5": {
    "why": "Câu nói 'I like eating sweet bananas.' (Thích ăn chuối ngọt).",
    "teachTip": "Nghe rõ tiếng 'ba-na-nas'."
  },
  "10-6": {
    "why": "Bé xin mẹ uống sữa ('some milk').",
    "teachTip": "Nghe âm cuối câu: 'milk'."
  },
  "10-7": {
    "why": "'It is sunny today.' (Hôm nay trời nắng).",
    "teachTip": "Nghe từ đứng sau 'It is': sunny."
  },
  "10-8": {
    "why": "Gia đình đi công viên vào Chủ Nhật ('Sunday').",
    "teachTip": "Chủ Nhật tiếng Anh đọc là Săn-đây (Sunday)."
  },
  "10-9": {
    "why": "Câu nghe nói 'pink bag' (cặp hồng), không phải 'blue' -> False.",
    "teachTip": "Cho bé nghe chữ màu sắc 'pink' hay 'blue'."
  },
  "10-10": {
    "why": "Câu nghe đếm đúng tới 'five stars' -> True.",
    "teachTip": "Cùng đếm theo giọng đọc 1, 2, 3, 4, 5!"
  },
  "10-11": {
    "why": "Câu nghe nói 'cannot fly' (không thể bay) -> False.",
    "teachTip": "Chú ý từ 'cannot' (không thể)."
  },
  "10-12": {
    "why": "Câu nghe nói 'she is very happy today' -> True.",
    "teachTip": "Nghe từ khóa cảm xúc 'happy'."
  },
  "10-13": {
    "why": "Quả bóng ở dưới ghế ('under the chair').",
    "teachTip": "Nhớ nghĩa 'under' = ở dưới."
  },
  "10-14": {
    "why": "Đi học bằng xe đạp ('by bike').",
    "teachTip": "Nghe cụm cuối 'by bike'."
  },
  "10-15": {
    "why": "Câu nghe nói 'It is a small bird' -> True.",
    "teachTip": "Nghe kỹ cụm 'small bird' ở cuối câu."
  }
};

  window.IOE_PARENT_GUIDE = IOE_PARENT_GUIDE;
  window.getIoeParentGuide = function (section, group, q, getAnswerFn) {
    const key = `${section.id}-${q.id}`;
    const entry = IOE_PARENT_GUIDE[key] || {};
    let answerText = '';
    try {
      answerText = typeof getAnswerFn === 'function' ? getAnswerFn(section, q) : '';
    } catch (e) {}
    return {
      answerText: answerText || String(q.answer || ''),
      why: entry.why || 'Đối chiếu từ khóa và nghĩa tiếng Việt trong câu.',
      teachTip: entry.teachTip || 'Bố mẹ cho bé đọc to cả câu tiếng Anh và nhắc lại nghĩa tiếng Việt.'
    };
  };
})();
