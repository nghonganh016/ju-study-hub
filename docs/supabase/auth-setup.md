# Thiết lập đăng nhập Google (Stage 4A)

Cập nhật: 20/11/2026. Tài liệu này là checklist để Ju tạo Google OAuth client và bật đăng nhập Google trên Supabase **local**. Thiết kế dữ liệu và quyết định D1 đến D10 nằm ở [decisions.md](decisions.md); kế hoạch theo stage ở [implementation-plan.md](implementation-plan.md). **Chưa có code đăng nhập nào trong ứng dụng**; đây mới là bước chuẩn bị môi trường.

## Quyết định đã chốt cho Stage 4 (Ju duyệt ngày 20/11/2026)

| Mục | Chọn | Nghĩa là |
| --- | --- | --- |
| A. Môi trường | Supabase local trước | Cloud sau, khi local đã chạy ổn. |
| B. Giữ phiên | Client-only | Chỉ `@supabase/supabase-js`, phiên ở trình duyệt, không `proxy.ts`, không `@supabase/ssr`. Mọi trang tĩnh vẫn tĩnh. |
| C. Tách dữ liệu | Khóa riêng theo tài khoản | Khóa khách giữ nguyên từng byte; khóa tài khoản dùng tiền tố khác `ju-study-hub:` (nếu không, cổng Stage 1 coi là "khóa lạ" và chặn cả ứng dụng). Đổi danh tính thì tải lại trang. |
| D. Đăng nhập | Chỉ Google | Không có đăng nhập email trên giao diện. Kiểm thử tự động dùng user email tạo qua API, chỉ trên local. |
| E. Dependency | Chỉ `@supabase/supabase-js` | Thêm ở 4D, không phải bây giờ. |

Đăng nhập lần đầu sẽ thấy tiến độ **trống**, vì dữ liệu khách chưa được nhập (Stage 5, 6). Dữ liệu khách vẫn nằm nguyên trên thiết bị.

## Các task của Stage 4

| Task | Nội dung | Trạng thái |
| --- | --- | --- |
| 4A | Cấu hình và tài liệu (tài liệu này) | **Xong 20/11/2026**: Ju đã tạo OAuth client và bật Google trên local; phía Supabase đã được kiểm tra (xem cuối tài liệu) |
| 4B | Hàm thuần: kiểu danh tính, tiền tố khóa, adapter tách theo danh tính, kèm test | **Xong 20/11/2026** (`lib/identity.ts`, `lib/scoped-storage.ts`, 10 test); chưa nối vào ứng dụng. Chi tiết và việc còn lại cho 4C ở [storage-architecture.md](../storage-architecture.md) |
| 4C | Nối adapter vào cổng khởi động, sửa 4 chỗ nghe `storage`, tải lại khi đổi danh tính | **Xong 20/11/2026**: `localStudyStorage` đi qua danh tính, cổng xác định danh tính trước khi mount, 4 listener theo danh tính, tải lại khi đổi. Chưa có đăng nhập thật (4D). Chi tiết ở [storage-architecture.md](../storage-architecture.md) |
| Allowlist | Bảng `public.allowed_emails`, hook chặn tạo user, RLS chặn dữ liệu (D11) | **Xong trên local 22/12/2026**, xem mục "Danh sách email được phép" |
| 4D | Thêm SDK, trạng thái đăng nhập, nút Google, đăng xuất, trang callback | **Xong 22/12/2026** (chưa thử với Google thật), xem mục "Đăng nhập trong ứng dụng (4D)" |
| 4E | Nghiệm thu: đổi tài khoản, reload, storage bị chặn, hồi quy | Chưa làm |

4B và 4C không cần Google OAuth client. 4D là bước đầu tiên cần nó (đã sẵn sàng trên local).

## Việc Ju làm

**Không dán Client ID hay Client Secret vào chat, commit, issue hoặc ảnh chụp.** Secret chỉ nằm trong file `.env` cục bộ (đã bị Git bỏ qua).

1. **Chọn một origin khi phát triển** và dùng nhất quán: `http://localhost:3000` hoặc `http://127.0.0.1:3000`. `localStorage` tách theo origin, nên đổi qua lại sẽ thấy dữ liệu khách "biến mất". Cả hai đều có trong danh sách redirect.
2. **Trong Google Cloud Console** (mục Google Auth Platform; tên và vị trí menu có thể khác tùy giao diện hiện hành):
   - Chọn hoặc tạo một project, điền thông tin thương hiệu cơ bản (tên ứng dụng, email hỗ trợ).
   - Audience: loại External. Nếu ứng dụng ở trạng thái Testing, thêm tài khoản Google của Ju vào danh sách người dùng thử. *Theo hiểu biết của mình, chưa kiểm chứng trong tài liệu đã đọc: ở trạng thái Testing chỉ các tài khoản trong danh sách mới đăng nhập được. Hãy kiểm tra trên màn hình thực tế.*
   - Clients, tạo client loại **Web application**.
   - **Authorized JavaScript origins:** origin đã chọn ở bước 1 (ví dụ `http://localhost:3000`).
   - **Authorized redirect URIs:** `http://127.0.0.1:54321/auth/v1/callback`. Đây là địa chỉ của Supabase Auth local, không phải của ứng dụng.
   - Phạm vi (scopes): chỉ cần `openid`, email và profile. Không thêm phạm vi nhạy cảm, vì chúng có thể đòi xác minh mất nhiều thời gian.
   - Lưu lại Client ID và Client Secret.
3. **Tạo file môi trường cho Supabase local:**

   ```powershell
   Copy-Item supabase\.env.example supabase\.env
   ```

   Mở `supabase/.env` và điền hai giá trị `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID` và `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_SECRET`.
4. **Bật Google** trong `supabase/config.toml`: ở mục `[auth.external.google]` đổi `enabled = false` thành `enabled = true`. Chỉ bật sau khi `supabase/.env` đã có hai giá trị: mình chưa xác minh CLI có khởi động được với Google bật mà thiếu giá trị hay không. Vì vậy **máy mới (clone mới) phải tạo `supabase/.env` trước khi chạy `supabase start`**, hoặc tạm đặt `enabled = false`.
5. **Áp cấu hình** bằng cách dừng rồi khởi động lại stack. Container Auth đọc cấu hình lúc khởi động (mình đã thấy container đang chạy vẫn giữ danh sách redirect cũ `https://127.0.0.1:3000`). Dữ liệu nằm trong volume nên được giữ; **không dùng `--no-backup`**.

   ```powershell
   npx supabase stop
   ```

   ```powershell
   npx supabase start
   ```

   Sau khi khởi động lại máy, Windows có thể giữ chỗ các cổng `54321` đến `54329` và Docker không bind được; xem mục "Ghi chú môi trường (Windows)" trong [cas-rpc-design.md](cas-rpc-design.md).
6. **Kiểm tra mà không lộ secret:**

   ```powershell
   docker exec supabase_auth_ju-study-hub sh -c 'echo enabled=$GOTRUE_EXTERNAL_GOOGLE_ENABLED; printenv GOTRUE_EXTERNAL_GOOGLE_CLIENT_ID | wc -c; printenv GOTRUE_EXTERNAL_GOOGLE_SECRET | wc -c; echo allow=$GOTRUE_URI_ALLOW_LIST'
   ```

   Kết quả đúng: `enabled=true`, hai số lớn hơn 1 (độ dài Client ID và Secret kèm ký tự xuống dòng; `0` nghĩa là chưa có giá trị), và `allow=` chứa hai URL `.../auth/callback`. Lệnh chỉ in độ dài, không in giá trị.
7. **Nếu số là `0`:** CLI chưa đọc được `supabase/.env`. Ngày 20/11/2026 trên máy của Ju, CLI **đã đọc** `supabase/.env` (kết quả 73 và 36), nên bước này chỉ là phương án dự phòng. Tài liệu Supabase mô tả `.env` ở thư mục gốc dự án; nếu cần, chép file ra đó (`Copy-Item supabase\.env .env`), khởi động lại stack và kiểm tra lại. File `.env` đã bị Git bỏ qua ở cả hai nơi.

## Danh sách email được phép (D11)

Chỉ email có trong `public.allowed_emails` mới tạo được tài khoản và đọc ghi dữ liệu cloud. Người chưa đăng nhập vẫn dùng chế độ khách như cũ. Migration: `supabase/migrations/20261222120000_email_allowlist.sql`; hook bật trong `supabase/config.toml` ở mục `[auth.hook.before_user_created]`.

Sau khi kéo migration này về máy, chạy `npx supabase migration up --local`, rồi `npx supabase stop` và `npx supabase start` để container Auth đọc cấu hình hook. Nếu chưa thêm email của Ju vào danh sách, đăng nhập Google lần đầu sẽ bị từ chối.

Thêm, xem và gỡ email (SQL editor của Dashboard, hoặc `docker exec -i supabase_db_ju-study-hub psql -U postgres -d postgres` ở local). Email phải viết thường, không có khoảng trắng; bảng từ chối giá trị sai định dạng.

```sql
insert into public.allowed_emails (email, note) values ('ban.cua.ju@gmail.com', 'bạn cùng lớp');
select email, note, created_at from public.allowed_emails order by created_at;
delete from public.allowed_emails where email = 'ban.cua.ju@gmail.com';
```

Gỡ một email có hiệu lực ngay: người đó vẫn đăng nhập được (hook chỉ chặn tạo tài khoản mới) nhưng không đọc ghi được dữ liệu cloud. Dữ liệu cũ vẫn được giữ và hiện lại nếu thêm email trở lại. Kiểm chứng: `node supabase/verification/stage4-allowlist.mjs` (cần stack local; tự tạo và xóa user thử).

**Khi lên cloud:** migration tạo hàm hook nhưng không tự bật hook trên project cloud. Phải bật ở Dashboard (Authentication, Hooks, "Before User Created", chọn hàm Postgres `public.studyhub_before_user_created`) rồi thử lại một email ngoài danh sách. Tên menu có thể khác tùy giao diện Dashboard hiện hành.

## Đăng nhập trong ứng dụng (4D)

- Nút "Đăng nhập với Google" ở góc phải trên mọi trang (màn hình hẹp: một hàng riêng phía trên). Đã đăng nhập thì hiện email và nút "Đăng xuất". Thiếu hai biến môi trường thì nút không hiện và SDK không được tải.
- Luồng PKCE: Google trả về `/auth/callback`, client đổi mã lấy phiên rồi chuyển về trang chủ kèm một thông báo một lần (sessionStorage `jsh-auth-notice`).
- Email bị hook từ chối, hủy đăng nhập hoặc lỗi khác: báo bằng tiếng Việt, người dùng ở lại chế độ khách. Tài khoản đã có nhưng email bị gỡ khỏi danh sách: sau khi tải trang, `studyhub_is_allowed()` trả `false` thì tự đăng xuất và báo (lỗi mạng không đăng xuất ai).
- Đổi danh tính luôn tải lại trang; đăng xuất ở tab khác làm các tab còn lại tải lại.
- Mã nguồn: `lib/auth-session.ts` (hàm thuần, có test), `lib/supabase-client.ts` (nơi duy nhất import SDK, chỉ qua `import()`), `lib/identity-source.ts`, `components/AuthControl.tsx`, `components/AuthCallback.tsx`, `app/auth/callback/page.tsx`.

Ju kiểm tra trên máy: tạo `.env.local` theo `.env.example` (URL và publishable key lấy từ `npx supabase status`), thêm email của mình vào `allowed_emails`, chạy app ở đúng `http://127.0.0.1:3000` hoặc `http://localhost:3000`, bấm đăng nhập. Thử thêm một tài khoản Google không có trong danh sách để thấy thông báo từ chối.

## Biến môi trường cho ứng dụng (chưa cần ở 4A)

Ở 4D, ứng dụng cần `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` trong `.env.local` (mẫu: `.env.example`). Hai giá trị này là công khai, được đóng vào bundle trình duyệt. **Thiếu một trong hai thì ứng dụng chạy như hiện nay, chỉ chế độ khách**, nên triển khai Vercel khi chưa cấu hình không bị hỏng. Không bao giờ đặt secret key hay `service_role` ở đây.

## Cloud (hoãn)

Chưa làm, theo quyết định A. Khi tới lúc: tạo project Supabase riêng cho dev, bật Google trên Dashboard với redirect URI lấy từ chính trang đó, thêm origin và URL callback vào danh sách cho phép, thêm hai biến `NEXT_PUBLIC_` vào Vercel. Dùng project, URL và key riêng cho từng môi trường để app dev không trỏ nhầm sang dữ liệu thật.

## Chưa xác minh

- **CLI có chịu Google bật mà thiếu giá trị hay không.** Mình không thử vì cần dừng và khởi động lại stack (cổng Windows từng bị chặn). Tạm coi là có thể lỗi; xem lưu ý ở bước 4.
- **Danh sách redirect có từ chối URL lạ hay không.** Mình chỉ xác minh được nội dung danh sách (qua container Auth). Việc từ chối chỉ lộ ra ở bước callback sau khi đăng nhập xong, nên cần kiểm tra ở 4D và 4E.
- **Danh sách redirect dạng "exact".** Mình dùng URL đầy đủ, không dùng ký tự đại diện. Nếu `next dev` chạy cổng khác `3000`, đăng nhập sẽ bị từ chối cho tới khi thêm URL đó.
- Trạng thái Testing của Google (mục 2) và giao diện Google Cloud hiện hành.
- Toàn bộ luồng đăng nhập thật. Chỉ Ju làm được bước đăng nhập Google; mình không nhập mật khẩu hay chọn tài khoản thay Ju.

## Đã kiểm tra ở 4A

- `supabase/config.toml` parse được: `supabase status` báo `CliConfigParseError` khi mình cố ý làm hỏng cú pháp, và đọc được file thật sau khi sửa.
- `.env.example` và `supabase/.env.example` không bị Git bỏ qua (quy tắc `!.env.example`); `.env`, `.env.local`, `supabase/.env` vẫn bị bỏ qua.
- Hai file mẫu không chứa giá trị giống secret.

Sau khi Ju hoàn tất bước 1 đến 6 (20/11/2026), mình kiểm tra thêm phía Supabase, không cần đăng nhập Google:

- Container Auth: `enabled=true`, Client ID 72 ký tự, Secret 35 ký tự (đúng kích thước thường thấy), danh sách redirect gồm hai URL `/auth/callback`.
- `GET /auth/v1/settings` báo `google: true`.
- `GET /auth/v1/authorize?provider=google&redirect_to=...` trả HTTP 302 sang `accounts.google.com/o/oauth2/v2/auth` với `response_type=code`, `scope=email profile`, Client ID 72 ký tự và `redirect_uri` **đúng** `http://127.0.0.1:54321/auth/v1/callback`, khớp từng ký tự với URI đã đăng ký ở Google. Cùng kết quả với cả hai origin dev.
- Sau khi khởi động lại: 4 Auth users và rows `4|2|3|3|3` nguyên vẹn, hai migration và RPC còn nguyên, mọi container khỏe. `supabase/.env` không bị Git theo dõi.
- **Chưa kiểm tra:** đăng nhập Google thật đến cùng (chỉ Ju làm được), và việc từ chối `redirect_to` lạ.
