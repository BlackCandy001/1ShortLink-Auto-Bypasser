# 1ShortLink Auto Bypasser PRO

**Author:** BlackCandy

## Giới Thiệu
1ShortLink Auto Bypasser PRO là một tiện ích mở rộng (Chrome Extension) mạnh mẽ, được thiết kế chuyên biệt để vượt qua các liên kết mã hóa của **1shortlink.com** và tự động trích xuất liên kết đích thực sự (như Google Drive, Yandex Disk, Fshare...) được ẩn giấu bên trong các lớp vỏ bọc rút gọn (ví dụ: Blitly).

## Tính Năng Nổi Bật
- **Bắt Link Tự Động:** Hoạt động âm thầm trên trang `1shortlink.com`. Tự động tìm kiếm và trích xuất dữ liệu gốc mà không yêu cầu người dùng phải click vào các quảng cáo độc hại.
- **Smart URL Resolution:** Không chỉ lấy link rút gọn rác, tiện ích sử dụng Background Service Worker để bí mật quét qua bộ đếm thời gian và lớp chuyển hướng (Redirects), lấy về thẳng Link Đích (Destination URL).
- **Tránh Chặn / Bỏ Qua CORS:** Sử dụng kỹ thuật mở Tab ảo (Virtual Background Tabs) thông minh nhằm vượt qua chặn hiển thị bot (Cloudflare) hoặc vi phạm chính sách CORS.
- **Giao Diện Hiện Đại (Glassmorphism):** Trình quản lý link được tích hợp thẳng vào Side Panel của trình duyệt với thiết kế Kính Chuyển Động (Glassmorphism), Dark Mode, hiệu ứng viền sáng (Glow), typography hiện đại (Outfit font).
- **Quản Lý Link Tiện Lợi:** Hỗ trợ lưu trữ lịch sử các link đã bắt, sao chép nhanh với 1 Click, xuất ra file dưới dạng *Text* hoặc *JSON*, xóa từng link, và Mở một loạt tất cả các link (Open All).

## Cài Đặt (Dành cho Developer/Cài đặt thủ công)
Bởi vì đây là phiên bản chưa được đóng gói trên Chrome Web Store, vui lòng làm theo các bước sau để cài đặt:

1. Tải Source Code về máy tính và giải nén (nếu ở dạng file nén).
2. Khởi động trình duyệt Google Chrome (hoặc các trình duyệt lõi Chromium tương đương).
3. Nhập truy cập vào thanh địa chỉ: `chrome://extensions/`
4. Ở góc trên cùng bên phải cửa sổ, bật công tắc **Chế độ dành cho nhà phát triển (Developer mode)**.
5. Nhấp vào nút **Tải tiện ích đã giải nén (Load unpacked)** ở góc trên cùng bên trái.
6. Duyệt đến thư mục chứa toàn bộ mã nguồn của tiện ích này (`manifest.json` nằm ngay thư mục ngoài cùng) và chọn Select Folder.

## Hướng Dẫn Sử Dụng
1. (Tùy chọn) Pin biểu tượng tiện ích (Logo) lên thanh công cụ của Chrome.
2. Bạn có thể Click vào Icon trên thanh công cụ bất kỳ lúc nào để mở Side Panel (Giao diện bảng điều khiển).
3. Truy cập vào bất kì một trang web nào thuộc hệ thống `1shortlink.com` đang bắt bạn chờ đợi.
4. Extension sẽ hoạt động, và biểu tượng sẽ hiện số đếm `1`. Tức là tiện ích đã chộp lấy được URL và xử lý phân giải thành công.
5. Kiểm tra Side Panel để lấy kết quả.

## Sơ Đồ Cấu Trúc
- `manifest.json`: Chứa các quyền thiết lập API nâng cao của Manifest V3 (Side Panel, Host Permissions, Service Worker, Tab creation).
- `content.js`: Hoạt động trên trang web nhằm theo dõi DOM và lấy dữ liệu mồi, gửi cho Background.
- `background.js`: Cốt lõi của tiện ích. Mở tab ảo vượt qua các rào cản chuyển hướng, phân giải ra link gốc thật sự và lưu vào bộ nhớ Local Storage.
- `sidebar.html`, `sidebar.js`, `styles.css`: Giao diện dành riêng cho Side Panel với những hiệu ứng thị giác đỉnh cao được tác giả tuỳ biến.

---
*Phát triển bởi BlackCandy - 2026*
