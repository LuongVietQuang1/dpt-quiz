# Ôn tập DPT

Web ôn trắc nghiệm từ file `DPT_Tra.docx` (118 câu). Không cần cài đặt: **mở `index.html` bằng trình duyệt** là chạy.

## Cách học
1. Chọn phạm vi + tùy chọn ở trang chủ → **Bắt đầu**.
2. Làm hết → **Nộp bài** → xem câu đúng (kèm đáp án đúng) và câu sai (kèm đáp án bạn đã chọn).
3. Bấm **Làm lại N câu sai** → lặp lại cho đến khi đúng hết.

## Tính năng thêm
- Chế độ luyện tập (nút "Kiểm tra" xem đúng/sai ngay), xáo trộn câu/đáp án, đồng hồ
- Đánh dấu ★ câu cần ôn, ôn riêng câu đã đánh dấu / câu hay sai / câu chưa làm
- Lưu tiến độ tự động (localStorage) — đóng tab vẫn tiếp tục được bài đang làm dở
- Trang "Xem câu hỏi": tìm kiếm, che/hiện đáp án để tự kiểm tra
- Thống kê, xuất/nhập tiến độ, giao diện sáng/tối, phím tắt (← → chuyển câu, 1–9 chọn đáp án, F đánh dấu)

## Dữ liệu
Ngân hàng câu hỏi nằm ở `questions.js`. Câu có `d: true` là câu file gốc không đánh dấu đáp án (đáp án do người soạn tự suy ra) — web hiện cảnh báo ở các câu này.
Đừng đổi thứ tự/ID các câu đã có (thống kê lưu theo ID); câu mới thêm vào cuối.
