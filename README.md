# VoiceLite — Web gọi thoại siêu nhẹ (Rust + Vercel & Supabase)

Web gọi thoại **chỉ dùng âm thanh (không camera)**, tối ưu pin cho **iOS ↔ Android**, hỗ trợ 1-1 hoặc nhóm nhỏ (tối đa 6 người) qua mã/link phòng không cần đăng nhập.

## Tính năng chính
- **Không camera, siêu nhẹ, tiết kiệm pin:**
  - Chỉ dùng WebRTC Audio với Opus tối ưu cho giọng nói (`usedtx=1` — ngắt truyền gói tin khi im lặng, `useinbandfec=1`, mono `28kbps`).
  - Giao diện OLED tối giản, không chạy canvas/WebAudio 60fps.
- **Giữ phòng khi 1 người thoát ra:**
  - Người còn lại vẫn ở yên trong phòng chờ người kia vào lại cùng link/mã phòng.
  - Khi ở một mình trong phòng, web tự **nhả hẳn micro phần cứng (`track.stop()`)** để tiết kiệm pin và tắt biểu tượng mic trên iOS cho đến khi người kia vào lại.
- **Hỗ trợ iOS & Android gọi cho nhau:**
  - Tự mở khóa audio theo chính sách autoplay của iOS Safari (`playsinline`, gesture unlock + nút dự phòng nếu iOS tạm dừng).
  - Tự nối lại (reconnect + ICE restart) khi đổi Wi-Fi ↔ 4G hoặc khóa màn hình.
- **Chế độ Nhấn để nói (Push-to-Talk) & Tắt mic nhả phần cứng:**
  - Khi bấm **Tắt mic** hoặc thả nút **Nhấn để nói**, web dừng hẳn track micro (`track.stop()`) thay vì chỉ mute mềm -> vừa đỡ hao pin, vừa tắt icon micro góc trên bên trái trên iOS lúc không nói.
- **Chạy được 2 chế độ (tự động nhận diện):**
  1. **Deploy Vercel + Supabase (HTTPS sẵn cho iOS/Android):** Frontend trên Vercel + Signaling/Presence dùng **Supabase Realtime** (không cần tạo bảng database).
  2. **Chạy trực tiếp bằng Rust (Axum + WebSocket):** `cargo run` -> đóng gói thành 1 file binary độc lập (đã nhúng sẵn `public/`).

---

## Lưu ý trung thực về biểu tượng mic/điện thoại góc trên bên trái trên iOS
- Trên iOS, dấu chấm/biểu tượng micro màu cam (hoặc thanh trạng thái thu âm góc trên bên trái / Dynamic Island) là **cơ chế bảo mật bắt buộc ở mức hệ điều hành của Apple**. Không một website hay ứng dụng hợp lệ nào có thể ẩn nó **trong lúc micro đang thu âm**.
- Những gì VoiceLite tối ưu hợp lệ để giảm tối đa thời gian hiện biểu tượng đó:
  1. **Khi đang chờ một mình trong phòng:** micro tự ngắt hẳn -> biểu tượng tắt ngay.
  2. **Khi bấm Tắt mic:** nhả hẳn phần cứng micro -> biểu tượng tắt ngay.
  3. **Chế độ Nhấn để nói (PTT):** chỉ mở micro đúng lúc bạn giữ nút nói, thả tay là tắt biểu tượng ngay.

---

## 1. Deploy lên Vercel + Supabase (Khuyên dùng cho iOS & Android)

### Bước 1: Tạo project Supabase (miễn phí, không cần tạo bảng SQL)
1. Vào [Supabase](https://supabase.com) -> **New Project**.
2. Vào **Project Settings -> API** (hoặc **Connect / API Keys**), sao chép:
   - **Project URL** (`SUPABASE_URL`, dạng `https://xxxx.supabase.co`)
   - **anon / publishable public key** (`SUPABASE_ANON_KEY`)

### Bước 2: Deploy lên Vercel
1. Đẩy thư mục `voice-call` lên GitHub (hoặc deploy trực tiếp bằng Vercel CLI).
2. Vào [Vercel](https://vercel.com) -> **Add New Project** -> chọn repo.
3. Trong mục **Environment Variables**, thêm 2 biến:
   - `SUPABASE_URL` = URL ở Bước 1
   - `SUPABASE_ANON_KEY` = key ở Bước 1
4. *(Tuỳ chọn cho mạng 4G/5G NAT chặt)*: thêm TURN server miễn phí (ví dụ từ Metered.ca hoặc Cloudflare Calls):
   - `TURN_URLS` = `turn:...,turns:...`
   - `TURN_USERNAME` = `...`
   - `TURN_CREDENTIAL` = `...`
5. Bấm **Deploy** -> Vercel cấp ngay link `https://xxx.vercel.app` chạy tốt trên cả iPhone và Android.

---

## 1b. Kết nối Muse AI (`/api/muse-notify`)

Cho phép bấm 2 nút riêng **"Báo Huynh"** / **"Báo Như"** trên web (ẩn hoàn toàn khi úp Mask AI) để đưa tín hiệu vào hàng chờ Supabase cho Muse tự poll mỗi ~30 giây và nhắn đúng người nhận (cooldown tính riêng theo phòng + người nhận).

1. **Chạy SQL trên Supabase trước khi deploy bản mới:** Mở **Supabase Dashboard -> SQL Editor** (hoặc **Vercel Storage -> Query**, bỏ tick `Read-only`), dán nội dung file `supabase_muse.sql` rồi bấm **Run** (an toàn khi chạy lại nhiều lần, tự thêm cột `target` nếu bảng đã có từ trước).
2. **Thêm biến môi trường trên Vercel** (**Project Settings -> Environment Variables**):
   - `SUPABASE_URL` *(đã có)*
   - `SUPABASE_SERVICE_ROLE_KEY` *(lấy trong Supabase -> Project Settings -> API -> khóa `service_role` secret)*
   - `MUSE_POLL_SECRET` *(chuỗi bí mật bạn tự tạo để Muse gửi trong header `Authorization: Bearer <MUSE_POLL_SECRET>` khi gọi `ack`)*
   - `MUSE_NOTIFY_COOLDOWN_SECONDS` = `60` *(tuỳ chọn, mặc định 60 giây chống bấm trùng theo phòng + người nhận)*
3. **Redeploy** trên Vercel để áp dụng biến môi trường và bản API mới.

---

## 2. Chạy bằng Rust cục bộ / VPS

```powershell
cd voice-call
cargo run
```

Mở trình duyệt tại `http://localhost:3000`.
Muốn build 1 file binary duy nhất (đã nhúng sẵn HTML/CSS/JS):

```powershell
cargo build --release
```

File binary nằm tại `target/release/voice-call.exe`.
