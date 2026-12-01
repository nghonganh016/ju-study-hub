# Kiểm chứng RPC CAS `cas_quiz_progress` trên Supabase local (Stage 3C)

Ngày kiểm tra: 20/11/2026. Phạm vi: migration `supabase/migrations/20261022175648_quiz_progress_cas_rpc.sql` trên PostgreSQL 17.11 của Supabase CLI local, **không phải cloud**. Thiết kế và quyết định nằm ở [cas-rpc-design.md](cas-rpc-design.md). Kịch bản chạy lại được: `node supabase/verification/stage3c-cas-rpc.mjs` (xem cuối tài liệu). PASS chỉ nghĩa là điều kiện nêu trong cột "Kiểm tra" đúng trên stack local đó, ở đúng cách đã chạy.

**Kết luận:** với bảng `quiz_progress`, trên stack local, RPC cưỡng chế CAS ở tầng database: 25 PASS, 1 LIMIT (giới hạn đã nêu trong thiết kế), 1 N/A (GraphQL không bật), 0 FAIL, và đối chứng âm xác nhận bộ test phát hiện được lỗi. Điều này **không** mở rộng sang ba bảng core còn lại (chúng vẫn cho ghi trực tiếp), sang cloud, hay sang `supabase db reset` thật (xem "Chưa kiểm chứng").

## Cách kiểm chứng

- Hai user Auth **mới** (`stage3c-*@example.com`) đăng ký qua `/auth/v1/signup`, gọi RPC qua `/rest/v1/rpc/cas_quiz_progress` bằng JWT thật. Bốn user và 11 row có sẵn không bị đụng tới.
- Tranh chấp thật: nhiều request REST song song, và hai kết nối `psql` riêng, một bên giữ transaction mở sau khi gọi RPC để bên kia phải chờ khóa.
- Kiểm kê mọi đường ghi bằng truy vấn catalog, không chỉ thử vài đường.
- Mọi thứ script tạo (user, row, database tạm) được xóa ở cuối; số row quay về `4|2|3|3|3`, được kiểm tra lại độc lập.

## Kết quả

| ID | Kiểm tra | Kết quả | Bằng chứng |
| --- | --- | --- | --- |
| B01 | Hai owner cùng tạo một chapter | PASS | Mỗi owner nhận `applied`, revision 1, `user_id` của chính mình; `created_at = updated_at` do server đặt. |
| C01a | Mỗi owner chỉ đọc được row của mình qua REST | PASS | Lọc theo `user_id` của người kia trả mảng rỗng. |
| B02 | 25 lần tranh chấp tạo (2 request song song, expected 0) | PASS | Mọi lần đúng một `applied` và một `conflict`; revision cuối 1. |
| B03 | 20 lần tranh chấp cập nhật (6 request song song cùng revision) | PASS | Mọi lần đúng một `applied`, năm `conflict` kèm revision hiện tại; snapshot cuối và `last_operation_id` đúng của bên thắng. |
| B02b | Tranh chấp tạo, một kết nối giữ transaction mở | PASS | Kết nối thứ hai chờ khoảng 2,2 giây rồi trả `conflict` (không ghi đè). |
| B03b | Tranh chấp cập nhật, một kết nối giữ khóa | PASS | Kết nối thứ hai chờ khoảng 2,2 giây ở `FOR UPDATE` rồi trả `conflict`. |
| B04 | 22 lời gọi sai đầu vào | PASS | Tất cả bị từ chối bằng HTTP 4xx, 0 row được ghi. Gồm: expected thiếu, null, âm, `int64` max, vượt `int64`, số thực; operation null, nil, sai cú pháp; subject/chapter rỗng, trắng, null; action lạ, null; answers là mảng, null, chuỗi; cursor trắng; reset kèm dữ liệu; tham số `p_user_id` do client gửi. |
| B05a | Retry cùng operation | PASS | `already_applied`, revision và `updated_at` không đổi. |
| B05b | Mất response: refetch rồi retry | PASS | Refetch chứng minh được operation (ID, revision kế tiếp, snapshot); retry trả `already_applied`. |
| B06a | Cùng operation ID cuối, payload khác | PASS | Bị từ chối (HTTP 400, `operation_id_reused...`), row không đổi. |
| B06b | Operation cũ sau khi có write khác | PASS | Trả `conflict`, không ghi. Đúng như thiết kế: không nhận ra được ACK cũ khi không có sổ idempotency. |
| B06c | Dùng lại operation ID cũ ở revision hiện tại | LIMIT | Được coi là ý định mới (`applied`). Xác nhận giới hạn đã nêu: chỉ nhớ operation cuối; phát hiện mọi lần tái dùng ID cần idempotency ledger. |
| B07 | Reset, tombstone, save cũ, save từ tombstone, reset lặp | PASS | Reset tạo `reset_at`; save cũ `conflict`; save từ revision tombstone xóa dấu; reset lặp giữ nguyên `reset_at`; reset mới sau đó nhận thời điểm mới. |
| B08 | Trường do trigger sở hữu | PASS | Revision tăng đúng 1, `created_at` giữ nguyên, `updated_at` do server đặt và lớn hơn, `last_operation_id` được lưu; expected 0 trên row có sẵn và expected ≥ 1 trên row chưa có đều `conflict` (row chưa có trả `current = null`). |
| C01b | `anon`, `service_role`, hàm trợ giúp | PASS | Cả ba bị từ chối `42501`; không có row nào được ghi. |
| C01c | Row của B sau mọi thao tác của A | PASS | Revision và cursor của B không đổi. |
| C02a | Ghi trực tiếp qua REST dưới owner | PASS | INSERT, upsert, PATCH `answers`, PATCH `revision` và DELETE đều `42501`; checksum các row không đổi. |
| C02b | Đọc | PASS | Owner đọc được row của mình; `anon` bị `42501`. |
| C02c | Đường ghi GraphQL | N/A | `pg_graphql is not enabled` trên stack này, nên không có đường này. Cần kiểm lại nếu sau này bật. |
| C03a | Ai ghi được `quiz_progress` | PASS | Chỉ `postgres` (owner), `service_role`, `supabase_admin` (đều bypass RLS, là ranh giới tin cậy), cùng `studyhub_quiz_rpc` và vai trò dựng sẵn `pg_write_all_data`. `pg_write_all_data` không có thành viên nào; `anon`, `authenticated`, `authenticator`, `studyhub_quiz_rpc` đều không thuộc nó. |
| C03b | Đường vòng khác | PASS | Không có grant cho `PUBLIC`, không có view hay rule dựa trên bảng, chỉ một trigger (`quiz_progress_touch`), RLS bật. |
| C03c | Hàm gọi được từ client | PASS | Hàm duy nhất nhắc tới `quiz_progress` mà client gọi được là `cas_quiz_progress`; cũng là hàm `SECURITY DEFINER` duy nhất trong `public` mà `authenticated` gọi được. |
| C03d | Mô hình bảo mật của role hàm | PASS | `NOLOGIN`, `NOINHERIT`, `NOBYPASSRLS`, không superuser, sở hữu RPC, không có `CREATE` trên `public`, không ai giữ `SET` trên nó; cả hai hàm đều đặt `search_path = ""`. |
| C04 | Rollback nguyên tử | PASS | Lời gọi RPC trong transaction bị `ROLLBACK` không để lại dấu vết (revision và cursor cũ nguyên vẹn). |
| R01 | Áp lại từ đầu | PASS (mô phỏng) | Database tạm mới: migration core rồi RPC chạy sạch khi role cluster `studyhub_quiz_rpc` đã tồn tại; cùng quyền, cùng kết quả `applied` rồi `conflict`. Đây là **mô phỏng** (schema `auth` giả, quyền mặc định của Supabase được sao chép), **không phải** `supabase db reset`. |
| N01 | Đối chứng âm | PASS | Cùng phép thử giữ khóa: RPC thật cho `applied:2 / conflict:2`; biến thể cố ý làm hỏng (bỏ `FOR UPDATE` và điều kiện `revision = expected`) cho `applied:2 / applied:3`, tức lost update. Chứng minh bộ test phát hiện được lỗi. |
| CLN | Dọn dẹp | PASS | Số row về `4|2|3|3|3`, database tạm bị xóa; kiểm tra lại sau khi chạy cho kết quả giống nhau. |

## Chưa kiểm chứng

- **`supabase db reset` thật.** R01 chỉ mô phỏng. Reset sẽ xóa 4 user và 11 row thử nên chưa làm; cần Ju duyệt.
- **Cloud (project Supabase thật).** Mọi kết quả chỉ đúng trên stack local. Role, ACL mặc định, pooler và phiên bản có thể khác; phải chạy lại trên project thử trước khi tuyên bố gì về cloud.
- **Pooler (Supavisor, chế độ transaction).** Pooler đang tắt ở local. Thiết kế dựa vào claim JWT còn hiệu lực trong transaction của request; cần kiểm lại khi bật.
- **Tải và giới hạn.** Chỉ thử tối đa 6 lời gọi song song cùng row, hai kết nối giữ khóa. Chưa thử tải lớn, `lock_timeout`/`statement_timeout`, isolation khác `READ COMMITTED`, payload `answers` rất lớn.
- **Đường lỗi của trigger.** Trigger chỉ báo lỗi khi UPDATE mà `last_operation_id` không đổi; RPC không bao giờ đi tới đó (nhánh đó trả `already_applied` hoặc `conflict` trước), nên không thể kích hoạt từ RPC.
- **JWT hết hạn, user bị xóa, token thu hồi.**
- **Ba bảng còn lại** (`bookmarks`, `mistakes`, `review_rounds`): vẫn cho `authenticated` ghi trực tiếp, chưa có RPC. Không được gọi là database-enforced CAS.
- **Ứng dụng.** App chưa gọi RPC (chưa có Auth, outbox, đồng bộ). Kiểm chứng này là ở tầng database và REST.
- `service_role` và superuser ghi trực tiếp được theo thiết kế; việc không để các key đó lọt vào browser thuộc phạm vi triển khai, không kiểm tra ở đây.

## Chạy lại

Cần `supabase start` đang chạy, hai migration đã áp và Docker. Script từ chối chạy nếu API không phải localhost, không in key hay mật khẩu, và tự dọn.

```sh
node supabase/verification/stage3c-cas-rpc.mjs --out stage3c-result.json
```

Mã thoát khác 0 nếu có FAIL. `--out` ghi kết quả dạng JSON.
