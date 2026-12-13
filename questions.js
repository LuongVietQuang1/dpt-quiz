/* =====================================================================
   Ngân hàng câu hỏi — trích từ DPT_Tra.docx
   Loại câu:  single (1 đáp án) · multi (nhiều đáp án) · text (điền) · match (nối)
   - label : số câu trong file gốc
   - d:true: đáp án KHÔNG có trong file gốc (do mình tự suy ra) -> hiển thị cảnh báo
   - note  : ghi chú thêm hiện ở phần kết quả
   Đừng đổi thứ tự câu đã có (id dùng để lưu thống kê); câu mới thêm vào cuối.
   ===================================================================== */
(function () {
  const MM = "Đa phương tiện";
  const TD = "Truyền thông & mã hóa";
  const list = [];
  let n = 0;
  const add = (type, label, topic, q, data, extra) => {
    n++;
    list.push(Object.assign({ id: "q" + String(n).padStart(3, "0"), type, label, topic, q }, data, extra || {}));
  };
  const S = (label, topic, q, opts, ans, extra) => add("single", label, topic, q, { opts, ans: [ans] }, extra);
  const M = (label, topic, q, opts, ans, extra) => add("multi", label, topic, q, { opts, ans }, extra);
  const T = (label, topic, q, accept, extra) => add("text", label, topic, q, { accept }, extra);
  const X = (label, topic, q, left, right, ans, extra) => add("match", label, topic, q, { left, right, ans }, extra);

  /* ------------------------- PHẦN 1: ĐA PHƯƠNG TIỆN ------------------------- */
  T("Câu 1", MM, "Hình ảnh này là một _____ animation.", ["2D"], { note: "Đề gốc không kèm hình; đáp án trong file là 2D." });
  S("Câu 2", MM, "Nó là một bản ghi lại các hình ảnh trực quan chuyển động được thực hiện bằng kỹ thuật số.", ["Audio", "Video", "Text", "Picture"], 1);
  S("Câu 3", MM, "Hoạt ảnh đề cập đến:", ["Chuyển động của bức tranh đã tạo", "Hình ảnh thực tế trong chuyển động", "Video đã tạo", "Bức tranh tĩnh vật"], 0);
  S("Câu 4", MM, "“Media” là dạng số nhiều của từ “medium” và nó có nghĩa là:", ["Cách bạn nhập tin nhắn", "Hình thức bạn sử dụng để gửi một thông điệp", "Một thông điệp quan trọng được gửi đến một nhóm nhỏ khán giả", "Một thông điệp không quan trọng được gửi đến một lượng lớn khán giả"], 1);
  S("Câu 5", MM, "Nếu bạn muốn giúp người xem hình dung một câu chuyện hoặc tình huống, bạn sẽ sử dụng phương tiện nào?", ["Từ trên một trang hoặc màn hình", "Bản vẽ hoặc ảnh trên trang hoặc màn hình", "Văn bản được đọc to", "Hiệu ứng âm thanh hoặc âm nhạc"], 1);
  T("Câu 6", MM, "_______ cho phép người dùng điều hướng giữa các liên kết của các sản phẩm trên Shopee.", ["link"]);
  T("Câu 7", MM, "Người dùng có thể kiểm soát việc phân phối các yếu tố trong trò chơi trực tuyến bằng cách sử dụng ____ multimedia.", ["interactive"]);
  S("Câu 8", MM, "Ví dụ nào sau đây về tính đa phương tiện trong giải trí?", ["Trò chơi", "Tin nhắn tức thời", "Trạm vận chuyển", "Học liệu"], 0, { note: "Theo bài giảng 02 (slide 28): Game thuộc “Multimedia Entertainment Systems” (giải trí), còn nhắn tin/VoIP thuộc nhóm truyền thông. File Word tô “Tin nhắn tức thời” — mình sửa theo bài giảng." });
  S("Câu 9", MM, "Chọn câu trả lời đúng nhất để giải thích ứng dụng của đa phương tiện ở những nơi công cộng.", ["Bảng quảng cáo kỹ thuật số - Màn hình plasma với lớp phủ tương tác cho phép tương tác cảm ứng trực tiếp", "Áp phích Plasma - Chủ yếu được sử dụng để quảng cáo, nhưng chúng cũng có thể phục vụ các mục đích dịch vụ công cộng", "Ki-ốt thông tin - Đa phương tiện sẽ có sẵn tại các thiết bị đầu cuối hoặc ki-ốt độc lập để cung cấp thông tin và trợ giúp", "Áp phích Plasma - Đa phương tiện sẽ có sẵn tại các thiết bị đầu cuối hoặc ki-ốt độc lập để cung cấp thông tin và trợ giúp"], 2);
  S("Câu 10", MM, "Video call là ứng dụng gì?", ["Virtual greeting card", "Real time conferencing", "Online movies", "Image catalogs"], 1);
  T("Câu 11", MM, "Hình ảnh này là một _____ animation.", ["3D"], { img: "images/shrek.jpg" });
  M("Câu 12", MM, "Phát biểu nào không đúng?", ["Đa phương tiện yêu cầu kết nối internet để người dùng có thể điều hướng nội dung phương tiện.", "Hoạt ảnh có thể được sử dụng như một mô phỏng của môi trường thực tế."], [0, 1], { note: "File gốc chỉ còn 2 lựa chọn và cả hai đều được tô vàng." });
  M("Câu 13", MM, "Đâu KHÔNG phải là thành phần đa phương tiện?", ["Audio", "Video", "Text", "Picture", "Movie", "Music", "Link", "PowerPoint"], [4, 5, 6, 7]);
  T("Câu 14", MM, "Thuật ngữ viết tắt nào đề cập đến việc sử dụng các công nghệ truyền thông khác nhau (đài, truyền hình, máy tính, điện thoại thông minh, phần cứng/phần mềm mạng, vệ tinh, v.v.) để định vị, lưu, gửi và chỉnh sửa thông tin?", ["ICT"]);
  M("Câu 15", MM, "Đâu là vai trò của hoạt ảnh?", ["Hoạt ảnh thường xuyên được sử dụng trong các trò chơi để thu hút sự chú ý của người dùng.", "Kể một câu chuyện", "Các nút dưới dạng tương tác", "Là yếu tố bổ sung"], [0, 1]);
  M("Câu 16", MM, "Nêu ví dụ về tương tác.", ["Trang web", "Phần mềm học liệu", "Movie", "Video Clip"], [0, 1]);
  M("Câu 18", MM, "Tần số của tín hiệu khi truyền dẫn có ảnh hưởng tới?", ["Độ to của tín hiệu", "Băng thông", "Cao độ của tín hiệu", "Chu kì của tín hiệu"], [1, 2, 3]);
  T("Câu 19", MM, "Thời gian truyền một mức tín hiệu gọi là gì?", ["độ trễ", "trễ"]);
  S("Câu 20", MM, "Quá trình truyền thông tin từ nơi gửi tới nơi nhận có những loại thời gian nào luôn tồn tại?", ["Trễ truyền dẫn", "Trễ đóng gói", "Trễ xử lý", "Trễ thu phát"], 0);
  T("Câu 21", MM, "Phương tiện trong truyền thông di động là loại phương tiện nào? (Ghi thuật ngữ Tiếng Anh)", ["voice"]);
  M("Câu 22", TD, "Đâu là đặc điểm của các từ mã sau khi được mã hóa PCM từ một nguồn?", ["Các từ mã có chiều dài từ mã khác nhau", "Các từ mã có khoảng cách Haming khác 0", "Các từ mã thu được chỉ chứa các ký tự 0 và 1", "Các từ mã có chiều dài từ mã giống nhau", "Các từ mã có khoảng cách Haming bằng 0 được tạo thành từ các tín hiệu có mức biên độ giống nhau", "Các từ mã có khoảng cách Haming khác 0 được tạo thành từ các tín hiệu có mức biên độ khác nhau"], [2, 3]);
  S("Câu 23", MM, "Dựa vào hình này, câu nào đúng?", ["Drawing", "Image", "Illustration", "Picture"], 0, { img: "images/spongebob.jpg" });
  T("Câu 24", MM, "Hình ảnh này là một _____ animation.", ["3D"], { img: "images/cube.png" });
  S("Câu 25", MM, "Định dạng hình ảnh nào được sử dụng tốt nhất cho ảnh và cung cấp kích thước tệp nhỏ?", ["PNG", "GIF", "JPEG", "BMP"], 2);
  S("Câu 26", MM, "Đâu là ưu điểm của ảnh bitmap?", ["Không có nền", "Hỗ trợ trong suốt tối thiểu", "Dễ dàng chuyển đổi", "Dễ dàng mở rộng"], 2);
  S("Câu 27", MM, "Hãy chọn một câu trả lời đúng nhất để giải thích về ứng dụng của đa phương tiện trong giáo dục.", ["Phần mềm học liệu - Bất kỳ tài liệu giáo dục nào dùng làm bộ dụng cụ cho giáo viên hoặc giảng viên hoặc hướng dẫn cho sinh viên, thường được đóng gói để sử dụng với máy tính", "Đào tạo dựa trên máy tính - Một hệ thống thông tin liên quan đến E-learning. Vd: WebCT", "Môi trường học tập ảo - Môi trường học tập được tạo ra để tự học, cho phép giáo viên sử dụng môi trường học tập dựa trên máy tính mà không cần bất kỳ sự hỗ trợ nào của giảng viên, trợ giảng hoặc người học.", "Đào tạo dựa trên web - Bất kỳ tài liệu giáo dục nào được dùng làm bộ dụng cụ cho giáo viên hoặc giảng viên hoặc hướng dẫn cho sinh viên, thường được đóng gói để sử dụng với máy tính"], 0);
  S("Câu 28", MM, "Điều gì được định nghĩa là các hành vi được thể hiện bởi người hoặc cá nhân sử dụng ứng dụng hoặc sản phẩm qua mạng?", ["Nhu cầu của người dùng", "Kinh nghiệm người dùng", "Sự tham gia của người dùng"], 1);
  S("Câu 29", MM, "Sự tích hợp của các yếu tố tương tác như văn bản, đồ họa, hình ảnh động, âm thanh và video bằng công nghệ máy tính là:", ["Multimedia", "Interactive media", "Rich media", "Java"], 0);
  S("Câu 30", MM, "Netflix là ứng dụng gì?", ["Virtual greeting card", "Real time conferencing", "Online movies", "Image catalogs"], 2);
  M("Câu 31", MM, "Đâu là các định dạng tệp đa phương tiện cho ảnh / hình ảnh / hoạt ảnh?", ["TIFF", "AIFF", "JIF", "PNG"], [0, 2, 3]);
  S("Câu 32", MM, "Đâu là phát biểu đúng về video?", ["Một nguồn trình bày thông tin hiệu quả cao", "Sản phẩm của ảo ảnh chuyển động được tạo ra bằng cách hiển thị liên tiếp các hình ảnh của các yếu tố tĩnh", "Sản phẩm của ảo ảnh chuyển động được tạo thành từ một loạt hình ảnh tĩnh khi nó được hiển thị nhanh chóng", "Sản phẩm ghi lại hình ảnh chuyển động bằng máy ảnh hoặc máy quay phim"], 3);
  S("Câu 33", MM, "Phương tiện truyền thông đề cập đến:", ["Thông tin", "Dữ liệu và hướng dẫn", "Cách mà thông tin có thể được chia sẻ", "Qua đó dữ liệu và hướng dẫn có thể được chia sẻ"], 2);
  M("Câu 34", MM, "Đâu là ví dụ về các ứng dụng đa phương tiện tương tác?", ["Mua sắm kĩ thuật số", "ATM", "Trình chiếu slide", "Game"], [0, 1, 2]);
  S("Câu 35", MM, "Nêu định dạng tệp IMAGE phù hợp để truyền tệp qua Internet.", ["PNG", "GIF", "Tiff", "JPEG"], 0);
  M("Câu 36", MM, "Yếu tố nào sau đây là phần tử động trong Đa phương tiện?", ["Animation", "Video", "Audio", "Text"], [0, 1, 2]);
  S("Câu 37", MM, "Đâu là định dạng tệp đồ họa?", ["Mp3", "Exe", "Docx", "PNG"], 3);
  S("Câu 38", MM, "Video có minh họa hiệu quả các khái niệm trừu tượng hay không?", ["Có", "Không"], 1);
  T("Câu 39", MM, "Âm thanh trong TikTok live là ............. audio.", ["analog"]);
  M("Câu 40", MM, "Chọn lý do chính để giao tiếp.", ["Để cung cấp sự yên tâm", "Để bày tỏ cảm xúc và / hoặc mối quan tâm", "Để hình thành / xây dựng các mối quan hệ", "Để làm việc hiệu quả"], [0, 1, 2, 3], { note: "Cả 4 lựa chọn đều là đáp án đúng." });
  M("Câu 41", MM, "Những yếu tố nào tham gia vào bộ phim này?", ["Text", "Graphic", "Video", "Audio", "Animation"], [0, 1, 3, 4], { img: "images/raya.jpg" });
  S("Câu 42", MM, "Đâu là ưu điểm của ảnh vector?", ["Không có nền", "Hỗ trợ sự trong suốt tối thiểu", "Dễ dàng chuyển đổi", "Dễ dàng mở rộng"], 0, { note: "File gốc tô vàng “Không có nền”. (Nhiều tài liệu coi “Dễ dàng mở rộng” là ưu điểm của ảnh vector — nên đối chiếu lại với bài giảng.)" });
  S("Câu 43", MM, "Voice call là ứng dụng gì?", ["Virtual greeting card", "Real time conferencing", "Online movies", "Image catalogs"], 1);
  T("Câu 44", MM, "E-Book là gì?", ["Sách có sẵn dưới dạng điện tử", "Sách điện tử"]);
  T("Câu 45", MM, "Phim trong đĩa CD là một loại ................. video.", ["digital"]);
  T("Câu 46", MM, "IMC là viết tắt của gì?", ["interactive multimedia communications"]);
  S("Câu 47", MM, "Nêu mục đích của việc sử dụng văn bản trong sản xuất đa phương tiện.", ["Cung cấp thông tin", "Để trình bày thông tin hấp dẫn hơn.", "Để truyền đạt ý tưởng, suy nghĩ và sự kiện.", "Có thể giúp tổ chức suy nghĩ và minh họa các quy trình"], 2);
  S("Câu 48", MM, "Nếu bạn muốn giúp người xem ghi nhớ từ ngữ, sự kiện và chi tiết, bạn sẽ sử dụng phương tiện nào?", ["Từ trên một trang hoặc màn hình", "Bản vẽ hoặc ảnh trên trang hoặc màn hình", "Văn bản được đọc to", "Hiệu ứng âm thanh hoặc âm nhạc"], 0);
  T("Câu 49", MM, "Vẽ, biểu đồ, sơ đồ, tranh vẽ, tranh ảnh hoặc ảnh chụp là tất cả các ví dụ về ...", ["Graphics", "Graphic"]);
  T("Câu 50", MM, "Một loạt các đồ họa phác thảo các chi tiết trực quan của một dự án đa phương tiện được gọi là ...", ["Storyboard", "a Storyboard"]);

  /* ----------------------- PHẦN 2: TRUYỀN THÔNG & MÃ HÓA ----------------------- */
  T("Câu 51", TD, "Sử dụng 5 bit để mã hóa cho một giá trị tự nhiên từ -5 thì giá trị lớn nhất sẽ mã hóa được có giá trị là bao nhiêu nếu mã hóa liên tiếp các giá trị tự nhiên?", ["31"], { note: "Đáp án 31 trong file tương ứng với bắt đầu từ 0 (2⁵ − 1). Chữ “-5” ở đề có thể là lỗi gõ." });
  M("Câu 53", TD, "Trong phương pháp truyền dị bộ, số bit Parity trong một lần truyền có thể là bao nhiêu?", ["0", "1", "2", "3", "4", "5"], [0, 1, 2], { note: "Câu xuất hiện 2 lần trong file, đã gộp thành một." });
  T("Câu 54", TD, "Một hệ thống truyền tin theo phương thức truyền song công giữa A và B. A có 22 gói tin. B có 13 gói tin. Hỏi cần ít nhất bao nhiêu lần truyền khi A và B trao đổi xong dữ liệu? (Nhập đáp án dạng số)", ["22"], { note: "Đề gốc bị cắt mất “A có … gói tin”; số 22 lấy từ các câu cùng dạng." });
  M("Câu 55", TD, "Khi thực hiện lấy mẫu tín hiệu, đâu là các giá trị cần lấy mẫu đúng nếu chu kì lấy mẫu là 2 và bắt đầu lấy mẫu từ 1?", ["1", "2", "3", "4"], [0, 2], { note: "File gốc chỉ còn lại 2 đáp án được tô (1 và 3); mình thêm 2 và 4 làm đáp án nhiễu." });
  T("Câu 56", TD, "Dữ liệu của người dùng được biểu diễn ở tầng mấy theo mô hình OSI? (Chỉ ghi số)", ["7"]);
  T("Câu 57", TD, "Một tín hiệu y = 3.3*x - 5 trong khoảng (-5;5) sử dụng bước lượng tử bằng 0.5 thì giá trị lớn nhất nhận được của tín hiệu sau khi lượng tử là bao nhiêu? (Đáp án dạng số)", ["8"], { note: "File có ghi chú lời giải rối (10 → 4.5); đáp án được tô vàng cuối cùng là 8. Hãy kiểm tra lại với giảng viên." });
  T("Câu 58", TD, "Bộ mã có các từ mã cơ sở: 0001, 0010, 0100 và 1000 thì sẽ có tối đa bao nhiêu từ mã? (Đáp án dạng số)", ["16"]);
  S("Câu 59", TD, "Tìm các từ mã có khoảng cách Haming là 3 với từ mã sau: 0000 1111", ["0001 0011", "1111 0000", "1111 1111", "0000 0000", "1100 1100", "0011 0011"], 0, { note: "File gốc tô thêm “1111 0000” và “1100 1100”, nhưng tính ra khoảng cách Hamming của chúng lần lượt là 8 và 4. Chỉ “0001 0011” có khoảng cách 3 (khớp với bản lặp lại của câu này trong file)." });
  T("Câu 60", TD, "Để biểu diễn 12 mức tín hiệu phải sử dụng ít nhất bao nhiêu bit để mã hóa cho một mức tín hiệu? (Nhập đáp án dạng số)", ["4", "4 bit", "4 bits"]);
  T("Câu 61", TD, "Một tín hiệu y = -3.3*x - 5 trong khoảng (-5;5) sử dụng bước lượng tử bằng 0.5 thì giá trị nhỏ nhất nhận được của tín hiệu sau khi lượng tử là bao nhiêu? (Đáp án dạng số)", ["-16.5"], { note: "Đáp án theo file; chưa kiểm chứng được cách tính." });
  T("(Bổ sung)", TD, "Số bit tối thiểu là bao nhiêu trong mỗi lần truyền ở chế độ dị bộ? (Nhập đáp án dạng số)", ["7"]);
  T("Câu 62", TD, "Số bit tối thiểu là bao nhiêu trong mỗi lần truyền ở chế độ dị bộ khi cần truyền 10 ký tự? (Nhập đáp án dạng số)", ["70"]);
  T("Câu 63", TD, "Số bit tối đa là bao nhiêu trong mỗi lần truyền ở chế độ dị bộ khi cần truyền 10 ký tự? (Nhập đáp án dạng số)", ["130"]);
  T("Câu 64", TD, "Có 100 ký tự cần truyền theo phương pháp dị bộ và có số bit parity và bit stop bằng nhau và khác với bit start. Hỏi cần truyền bao nhiêu bit? (1 ký tự là 8 bit) (Nhập đáp án dạng số)", ["1100"]);
  T("Câu 65", TD, "Một hệ thống truyền tin theo phương thức truyền bán song công giữa A và B. A có 22 gói tin. B có 13 gói tin. Hỏi cần ít nhất bao nhiêu lần truyền khi A và B trao đổi xong dữ liệu? (Nhập đáp án dạng số)", ["43"]);
  T("Câu 66", TD, "Có 100 ký tự cần truyền theo phương pháp dị bộ và có số bit parity, bit stop bằng với bit start. Hỏi cần bao nhiêu bit truyền? (Nhập đáp án dạng số)", ["1100"]);
  T("Câu 67", TD, "Có 100 ký tự cần truyền theo phương pháp dị bộ và có số bit parity, bit stop bằng với bit start. Hỏi cần bao nhiêu giây để phát xong dữ liệu biết vận tốc phát là 100 (b/s)? (Nhập đáp án dạng số)", ["11"]);
  T("Câu 68", TD, "Sử dụng 8 bit để mã hóa cho một mức tín hiệu thì có thể biểu diễn tối đa bao nhiêu mức tín hiệu khác nhau? (Nhập đáp án dạng số)", ["256"]);
  T("Câu 69", TD, "Sử dụng 5 bit để mã hóa cho một giá trị tự nhiên từ 5 thì giá trị lớn nhất sẽ mã hóa được có giá trị là bao nhiêu nếu mã hóa liên tiếp các giá trị tự nhiên? (Đáp án dạng số)", ["36"]);
  T("Câu 70", TD, "Có 100 ký tự cần truyền theo phương pháp dị bộ và có số bit parity và bit stop bằng nhau và khác với bit start. Hỏi cần bao nhiêu giây để phát xong dữ liệu biết vận tốc phát là 100 (b/s)? (Nhập đáp án dạng số)", ["11"]);
  X("Câu 71", MM, "Tìm phát biểu phù hợp với các thuật ngữ:", ["Phương tiện cho phép người dùng hoặc người xem tham gia tích cực", "Cái nào là ví dụ về đa phương tiện tuyến tính?", "Là phương pháp trong đó hình ảnh được điều khiển để xuất hiện dưới dạng hình ảnh chuyển động (2D phải được vẽ, 3D được tạo ra bằng máy…)", "Là một mô hình gồm một tập hợp các vấn đề hoặc sự kiện…"], ["Interactive media", "Movie", "Animation", "Simulation"], [0, 1, 2, 3]);
  X("Câu 72", MM, "Tìm thiết bị phần cứng được sử dụng trong ứng dụng phù hợp.", ["Microphone", "Màn hình", "Máy in"], ["Âm thanh", "Văn bản", "PowerPoint"], [0, 2, 1]);
  S("Câu 73", MM, "Đa phương tiện nâng cao thông tin cho:", ["Giao tiếp và hiểu biết tốt hơn", "Giao tiếp và hiểu biết kém", "Sự hiểu lầm"], 0);
  S("Câu 74", MM, "Trước khi bắt đầu phát triển bất kỳ dự án đa phương tiện nào, bạn KHÔNG nên:", ["Chấp nhận phản hồi và sửa đổi không giới hạn", "Phát triển một hệ thống liên lạc giữa bạn, khách hàng và nhóm", "Tổ chức một phương pháp để theo dõi việc nhận vật liệu", "Thiết lập cơ cấu quản lý với các mốc quan trọng"], 0);
  X("Câu 75", MM, "Tìm ví dụ phù hợp với loại phương tiện.", ["Podcast", "Phim tài liệu", "Tài liệu giấy", "Sơ đồ"], ["Photograph/Graphics", "Video", "Audio/Sound", "Text"], [2, 1, 3, 0]);
  T("Câu 77", MM, "Podcast là ví dụ về loại phương tiện nào?", ["Audio", "Sound", "Audio/Sound"]);
  T("Câu 78", TD, "Đơn vị dữ liệu của tầng 3 mô hình truyền dẫn là gì? (Ghi thuật ngữ tiếng Anh)", ["Packet"]);
  T("Câu 79", TD, "Hai từ mã sau: 0000 1111 và 0101 1010 có khoảng cách Haming bằng bao nhiêu? (Nhập đáp án dạng số)", ["4"]);
  S("Câu 80", TD, "Lọc thông cao là gì?", ["Cho tín hiệu tần số cao đi qua", "Cho tín hiệu tần số thấp đi qua"], 0);
  T("Câu 82", MM, "GIF viết tắt của gì?", ["Graphics Interchange Format"]);
  T("Câu 83", TD, "000 1111 sẽ đi qua bao nhiêu nhánh của cây mã? (Nhập đáp án trả lời dạng số)", ["8"], { note: "Đáp án theo file (8)." });
  X("Câu 85", TD, "Tìm phát biểu đúng với từng loại nhiễu.", ["Nhiễu nhiệt", "Nhiễu xung", "Nhiễu xuyên kênh", "Nhiễu điều chế"], ["Tín hiệu từ đường truyền này ảnh hưởng sang đường truyền khác", "Dòng điện không mong muốn gây ra trong mạch điện dưới tác động của chuyển động nhiệt của các hạt mang điện trong mạch điện (các điện tử)", "Đột biến điện được tạo ra trên đường truyền tín hiệu", "Là do sự kết hợp giữa hai hoặc nhiều tín hiệu có tần số khác nhau tạo thành tín hiệu không mong muốn"], [1, 2, 0, 3]);
  M("Câu 86", TD, "Trễ do truyền dẫn phụ thuộc vào?", ["Vận tốc lan truyền", "Khoảng cách truyền", "Tốc độ thu", "Tốc độ phát", "Dung lượng truyền"], [0, 1]);
  S("Câu 87", TD, "Tốc độ bit thể hiện điều gì?", ["Khả năng thu nhận thông tin", "Khối lượng thông tin cần truyền", "Thời gian truyền/phát tin", "Số mức tín hiệu truyền đi", "Được biểu diễn bằng điểm ảnh theo RGB", "Số lượng thông tin mà tín hiệu mang", "Dung lượng đường truyền"], 5, { note: "Theo bài giảng 03 (slide 5): “Tốc độ bit chỉ ra số lượng thông tin mà tín hiệu mang”. File Word ghi “Khối lượng thông tin được truyền đi” (không khớp nguyên văn lựa chọn nào) — mình sửa theo bài giảng." });
  S("Câu 89", TD, "Lọc thông thấp là gì?", ["Cho tín hiệu tần số cao đi qua", "Cho tín hiệu tần số thấp đi qua"], 1);
  M("Câu 91", TD, "Điểm giống nhau giữa truyền thông email và truyền thông di động là gì?", ["Điện thoại di động", "Thiết bị đầu cuối kết nối Internet có loa và mic", "Địa chỉ người nhận", "Kết nối mạng di động", "Thiết bị phát tin", "Mạng vô tuyến", "Mạng hữu tuyến", "Kết nối Internet", "Thiết bị thu tin", "Địa chỉ email người gửi", "Mạng truyền dẫn"], [1, 2, 4, 7, 8], { note: "Ảnh gốc của các lựa chọn có chất lượng thấp; đáp án map từ 4 dòng được tô vàng (“Thiết bị thu và thiết bị phát” = Thiết bị phát tin + Thiết bị thu tin)." });
  T("(Bổ sung)", TD, "Khi biểu diễn tín hiệu số cần 130 mức giá trị thì phải sử dụng bao nhiêu bit để biểu diễn cho mức tín hiệu để tối ưu thông lượng truyền dẫn?", ["8"]);

  /* ------------------ PHẦN 3: CÁC CÂU CHỌN Ô TICK / ẢNH TRONG FILE ------------------ */
  S("(Bổ sung)", TD, "Theo định luật lấy mẫu của Shannon thì tần số lấy mẫu phải thỏa mãn điều gì?", ["Không quá 2 lần tần số cao nhất", "Tích với 2 lần tần số cao nhất không nhỏ", "Tích với 2 lần tần số cao nhất không lớn", "Không cao hơn 2 lần tần số thấp nhất", "Không thấp hơn 2 lần tần số thấp nhất", "Không quá 2 lần tần số thấp nhất"], 2, { note: "Đáp án theo ô tick trong file. (Định lý Shannon thực tế: fs ≥ 2·fmax — nên đối chiếu với cách diễn đạt của giảng viên.)" });
  M("(Bổ sung)", TD, "Trong mã hóa PCM, số bit để mã hóa cho một ký tự phụ thuộc vào?", ["Số giá trị rời rạc", "Giá trị biên độ lớn nhất", "Bước lượng tử", "Giá trị biên độ nhỏ nhất"], [1, 2, 3]);
  T("(Bổ sung)", TD, "Quá trình “Transmission” thuộc tầng mấy của mô hình OSI? (Chỉ ghi số)", ["1"]);
  T("(Bổ sung)", TD, "Bộ mã cần 20 từ mã thì cần bao nhiêu từ mã cơ sở? (Trả lời bằng số)", ["5"]);
  S("(Bổ sung)", TD, "Sử dụng 8 bit để mã hóa 15 mức tín hiệu có được hay không?", ["Được", "Không được"], 0);
  M("(Bổ sung)", MM, "Đâu KHÔNG phải là đặc điểm của ảnh đồ họa?", ["Nội dung được bảo toàn khi trình chiếu", "Ảnh có thể chỉnh sửa được", "Ảnh được biểu diễn theo đối tượng", "Được biểu diễn bằng điểm ảnh theo nhị phân", "Ảnh có cấu trúc", "Được biểu diễn bằng điểm ảnh theo đa mức xám", "Được biểu diễn bằng điểm ảnh theo RGB"], [3, 5, 6]);
  T("(Bổ sung)", TD, "Từ mã có chiều dài là m thì bậc lớn nhất của đa thức biểu diễn mã là bao nhiêu?", ["m-1", "m - 1"]);
  T("(Bổ sung)", MM, "Có mấy loại đa phương tiện? (Trả lời bằng số)", ["2"]);
  T("(Bổ sung)", TD, "Trong truyền dẫn số, khi sử dụng 5 bit để biểu diễn cho 1 mức tín hiệu thì tối đa có thể biểu diễn được bao nhiêu tín hiệu?", ["32"]);
  M("(Bổ sung)", MM, "Đâu là thuộc tính của đa phương tiện?", ["Giải mã được", "Bảo toàn năng lượng", "Tương tác", "Kết nối Internet", "Chuyển tiếp", "Truyền tải", "Số hóa", "Tích hợp", "Lưu trữ"], [2, 5, 6, 7]);
  M("(Bổ sung)", TD, "Đâu là đặc điểm cần có trong truyền thông qua email?", ["Giao thức truyền tải email", "Số điện thoại người nhận", "Địa chỉ email người nhận", "Thiết bị đầu cuối kết nối Internet", "Mạng truyền dẫn", "Địa chỉ email người gửi", "Điện thoại di động", "Kết nối Internet", "Địa chỉ người nhận", "Địa chỉ người gửi", "Ứng dụng thư điện tử"], [0, 2, 4, 7, 10], { note: "Ảnh gốc bị cắt phía trên nên có thể còn thiếu lựa chọn." });
  S("(Bổ sung)", TD, "Cho bộ mã 8 mã và có ma trận từ mã cơ sở cho A, B, C như hình, biết ... (đề gốc bị cắt đoạn sau). Chọn đáp án đúng.", ["110", "1", "101", "0", "11", "100", "10", "111"], 2, { img: "images/matrix.png", note: "Đề gốc bị cắt phần sau chữ “biết …”; đáp án theo ô tick trong file." });
  T("(Bổ sung)", TD, "Phương tiện truyền thông email là loại phương tiện nào?", ["text", "văn bản"]);
  T("(Bổ sung)", TD, "Có mấy chế độ truyền thông tin không cần truyền gói trả lời?", ["0"]);
  T("(Bổ sung)", TD, "Một chương trình truyền hình là chế độ truyền thông tin nào? (đơn công / bán song công / song công)", ["đơn công", "simplex"], { note: "Đề gốc bị cắt (“Một chương trình truyền hình …….”); đáp án trong file là “Đơn công”." });
  T("(Bổ sung)", TD, "Từ mã nhị phân được biểu diễn theo mã đường như trong hình là gì?", ["01011010101"], { img: "images/waveform.png" });
  S("(Bổ sung)", TD, "Dạng sóng trong hình là loại mã đường nào?", ["HDB3", "Bipolar", "Polar", "Unipolar", "Manchester"], 4, { img: "images/manchester.png", note: "File gốc chỉ còn ảnh và tick “Manchester”; phần đề mình dựng lại." });
  T("(Bổ sung)", MM, "Ảnh được biểu diễn theo đa mức xám có mấy màu? (Trả lời bằng số)", ["256"]);

  /* --------- PHẦN 4: CÂU FILE GỐC KHÔNG ĐÁNH DẤU ĐÁP ÁN — ĐÁP ÁN DO MÌNH TỰ SUY RA --------- */
  M("(Bổ sung)", TD, "Hệ thống truyền thông cần sự tham gia tối thiểu của những thành phần nào?", ["Thu nhận tin", "Kênh truyền", "Nguồn tin"], [0, 1, 2], { d: true });
  M("(Bổ sung)", TD, "Đâu là yếu tố ảnh hưởng đến tín hiệu?", ["Méo", "Nhiễu"], [0, 1], { d: true });
  T("(Bổ sung)", TD, "Đơn vị dữ liệu của tầng 2 mô hình truyền dẫn là gì? (Ghi thuật ngữ tiếng Anh)", ["Frame"], { d: true });
  T("(Bổ sung)", TD, "Từ mã có chiều dài là m thì bậc bé nhất của đa thức biểu diễn mã là bao nhiêu?", ["0"], { d: true });
  S("(Bổ sung)", TD, "Đâu là băng tần của tín hiệu thoại?", ["300Hz-400Hz", "16KHz-20KHz", "300Hz-3400Hz", "20Hz-20KHz", "300Hz-400KHz", "300KHz-400KHz"], 2, { note: "Bài giảng 03 (slide 4): tín hiệu tiếng nói 20–20000 Hz; tín hiệu thoại sau khi loại tần số thấp và cao chỉ còn 300–3400 Hz." });
  T("(Bổ sung)", TD, "Một hệ thống truyền tin theo phương thức truyền đơn công từ A tới B. A có 22 gói tin. B có 13 gói tin. Hỏi cần ít nhất bao nhiêu lần truyền khi A và B trao đổi xong dữ liệu? (Nhập đáp án dạng số)", ["22"], { d: true, note: "Đơn công: chỉ A gửi được nên chỉ tính 22 gói của A." });
  T("(Bổ sung)", TD, "Một hệ thống truyền tin theo phương thức truyền đơn công từ B tới A. A có 22 gói tin. B có 13 gói tin. Hỏi cần ít nhất bao nhiêu lần truyền khi A và B trao đổi xong dữ liệu? (Nhập đáp án dạng số)", ["13"], { d: true, note: "Đơn công: chỉ B gửi được nên chỉ tính 13 gói của B." });
  T("(Bổ sung)", TD, "Trong biểu diễn mã theo phương pháp cây, một nhánh cây có thể chia ra bao nhiêu nhánh đối với mã cơ số q?", ["q"], { note: "Bài giảng 03 (slide 21): từ mỗi nút nhánh phân ra tối đa q nhánh." });
  T("(Bổ sung)", TD, "Có 100 ký tự cần truyền theo phương pháp dị bộ và có số bit parity và bit stop bằng nhau và khác với bit start. Hỏi cần bao nhiêu lần truyền? (Nhập đáp án dạng số)", ["300"], { d: true, note: "Đáp án 300 lấy từ “Câu 90” trong file (đề của câu đó bị cắt mất)." });
  T("(Bổ sung)", TD, "Có 100 ký tự cần truyền theo phương pháp dị bộ và có số bit parity và bit stop bằng với số bit start. Hỏi cần bao nhiêu lần truyền? (Nhập đáp án dạng số)", ["300"], { d: true, note: "Đáp án 300 lấy từ “Câu 90” trong file (đề của câu đó bị cắt mất)." });
  T("(Bổ sung)", TD, "Để biểu diễn 10 giá trị cần ít nhất bao nhiêu mức tín hiệu? (Nhập đáp án dạng số)", ["10"], { d: true });
  S("(Bổ sung)", TD, "Quá trình lấy mẫu thu được loại tín hiệu nào?", ["Tín hiệu số", "Tín hiệu rời rạc"], 1, { d: true });
  M("(Bổ sung)", TD, "Đâu là đặc điểm có trong truyền thông di động?", ["Mạng vô tuyến", "Số điện thoại người nhận", "Kết nối mạng di động", "Điện thoại di động"], [0, 1, 2, 3], { d: true });
  T("(Bổ sung)", TD, "Mã đường UNIPOLAR dùng mức điện áp +V để biểu diễn cho dữ liệu nào? (Nhập 0 hoặc 1)", ["1", "bit 1", "dữ liệu 1"], { note: "Bài giảng 03 (slide 38): mã Unipolar — bit 1 là mức +V, bit 0 là mức 0." });

  /* --------- PHẦN 5: CÂU KHÔI PHỤC TỪ BÀI GIẢNG (file Word thiếu đáp án) --------- */
  T("(Bổ sung)", TD, "Cho biết từ mã ở mức 5 là gì?", ["11001"], { img: "images/tree.png", note: "File Word để trống đáp án. Cây trong hình trùng với cây ở bài giảng 03 (slide 22) của bộ mã 00, 01, 10, 1101, 11001 — từ mã ở mức 5 là 11001." });
  T("(Bổ sung)", TD, "Để biến đổi PCM của tín hiệu f(t) (như hình) trong khoảng thời gian [-3, 3] với giá trị lấy mẫu là 0.5 và bước lượng tử là 1 thì cần tối thiểu bao nhiêu bit để mã hóa cho một mức giá trị?", ["2", "2 bit"], { img: "images/fx.png", note: "Đáp án 2 (có trong file Word). Cách giải theo bài giảng 03 (slide 34): làm tròn f(t) tại các điểm lấy mẫu → chỉ có 3 mức (1, 2, 3) → cần ⌈log₂3⌉ = 2 bit." });
  M("(Bổ sung)", MM, "Đâu KHÔNG phải là đặc điểm của ảnh tĩnh?", ["Nội dung được bảo toàn khi trình chiếu", "Ảnh có cấu trúc", "Ảnh có thể chỉnh sửa được", "Ảnh được biểu diễn theo đối tượng"], [1, 2, 3], { d: true, note: "File Word không đánh dấu đáp án. Theo bài giảng 02 (slide 9–10): ảnh tĩnh là tập hợp điểm ảnh, không chứa thông tin cấu trúc; còn đồ họa mới có cấu trúc, chỉnh sửa được." });

  window.QUESTIONS = list;
  window.TOPICS = [MM, TD];
})();
