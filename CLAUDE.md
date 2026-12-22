@AGENTS.md

# Bản đồ dự án cho Claude

Phần này bổ sung cho `AGENTS.md`: quy tắc cộng tác và checklist kiểm tra nằm ở `AGENTS.md`, còn đây là kiến thức về code để làm việc nhanh hơn. Đối chiếu source ngày 19/11/2026. Source vẫn là nguồn sự thật; khi thấy mục nào lệch, báo Ju và đề xuất cập nhật.

## Mục tiêu phát triển

Ju đang hướng tới: refactor cho clean và tái lập được, thêm tính năng, sửa và thêm câu hỏi cho Blockchain và Database, tối ưu để nhiều người dùng, tích hợp database và đăng nhập. Ju cũng muốn học cách xây website nhiều người dùng, nên khi đụng tới các chủ đề đó hãy giải thích lý do thiết kế và đánh đổi.

## Stack

- Next.js 16.3.8 App Router, React 19.2, TypeScript strict, npm. Alias `@/*` trỏ về thư mục gốc.
- Style: Tailwind 4 kết hợp CSS Modules trong `components/*.module.css` (phần lớn giao diện quiz dùng `QuizConsole.module.css`). Font Nunito và Baloo 2 qua `next/font`.
- KaTeX qua `react-katex`, `@vercel/analytics`, `@supabase/supabase-js` (chỉ import trong `lib/supabase-client.ts` qua `import()`; test kiểm tra). Supabase CLI là devDependency.
- `params` và `searchParams` của page là Promise. Đọc `node_modules/next/dist/docs/` trước khi dùng API Next chưa chắc chắn.
- `next dev` tự ghi block Next.js vào `AGENTS.md`; `CLAUDE.md` không bị ghi đè vì `AGENTS.md` đã chứa block đó.

## Nội dung học

- `data/subjects.ts`: registry `blockchain` và `database` với `title`, `description`, `accent` (`cyan` | `lavender`), `chapters`. Xuất `questionCatalog` (chỉ bộ ba ID), `SubjectId`, `isValidSubject()`.
- `data/<subject>/index.ts`: mảng chapter, thứ tự mảng là thứ tự hiển thị.
  - Blockchain: `chapter-1`, `session-3` đến `session-8`.
  - Database: `session-1` đến `session-9`, `sample-midterm-test`.
- `data/catalog.ts`: nơi duy nhất dựng các view từ registry cho client: `subjectSections` (môn và chapter, dùng cho bộ chọn phạm vi), `reviewCatalog` (đủ câu, dùng cho Review và luyện bookmark), `bookmarkCatalog` (chỉ prompt và ID). Trang mới cần catalog thì dùng module này, không tự dựng lại.
- `components/LazyCatalog.tsx` là nơi duy nhất `import()` hai module catalog. Các trang `/review`, `/bookmarks`, `/bookmarks/practice`, `/exam`, `/exam/attempt` chỉ render wrapper `Lazy*` từ file này, nên HTML và RSC chỉ còn khoảng 7 KB và catalog (khoảng 217 KB gzip, một chunk dùng chung, cache được) tải sau khi mount. Không import `data/catalog`, `data/exam-catalog` hay `data/subjects` vào trang hoặc truyền catalog qua props từ server component, vì sẽ nhúng lại toàn bộ ngân hàng vào mỗi trang; `tests/lazy-catalog.test.mjs` kiểm tra điều này. Cơ chế tải: `lib/lazy-resource.ts` và `hooks/useLazyResource.ts` (có trạng thái lỗi và nút Thử lại).
- `data/exam-catalog.ts`: catalog Thi thử có `contentRevision`; `examSections` chính là `subjectSections`.
- `types/quiz.ts`: `Chapter { id, title, description, revision, questions }` và `Question { id, prompt, options[{ id, text }], correctOptionId, explanation, source?, topic?, difficulty?, sources? }`. `QuestionSource` có hai loại `lecture` và `documentation`.
- Quy ước ID câu: Blockchain `bc-session3-q001`, Database `db-s9-q001`. Option ID là `a` đến `d`; phím tắt 1 đến 4 map cố định sang `a` đến `d`.
- Hai style file: Blockchain viết object literal TS; Database dùng key có ngoặc kép, sinh từ file nguồn trong `docs/`.
- `source` là link PDF `/references/<subject>-session-N-slides.pdf#page=N` trong `public/references/`. `sources[]` là metadata chi tiết.
- `components/MathText.tsx` chỉ render công thức khi có `$...$` hoặc `$$...$$`. Ký tự `$` thường (toán tử MongoDB, tham số SQL `$1`) phải escape thành `\$` trong data.
- `Chapter.revision` là revision nội dung; tăng khi sửa nội dung câu của chapter đó. Thi thử chụp giá trị này vào snapshot đề.

### Thêm hoặc sửa câu hỏi

1. Nguồn `.md` và `.json` đặt trong `docs/`, PDF slide trong `public/references/`.
2. Tạo hoặc sửa `data/<subject>/session-N.ts`; giữ ID cũ, ID mới không trùng, escape `$`.
3. Đăng ký chapter mới trong `index.ts`.
4. Cập nhật có chủ đích baseline trong `tests/quiz-data.test.mjs` (số câu, revision, SHA-256 của thứ tự ID) và `tests/subjects.test.mjs`; mỗi session có `tests/session-N-reviewed.test.mjs` đối chiếu data với file nguồn.
5. Chạy kiểm tra theo `AGENTS.md`, kiểm tra browser, ghi `docs/progress.md`.

Đổi nghĩa câu hoặc option cũ ảnh hưởng tiến độ, câu sai và bookmark đã lưu theo ID; cần nêu tác động với Ju trước.

## Route

| Route | Vai trò |
| --- | --- |
| `/` | Chọn môn, link Câu đã lưu, Ôn câu sai (có đếm), Thi thử |
| `/subjects/[subjectId]` | Danh sách chapter kèm `LevelProgress`; card link thẳng vào quiz. Build tĩnh (`generateStaticParams`, `dynamicParams = false`) |
| `/subjects/[subjectId]/[chapterId]` | Trang giới thiệu chapter, hiện không có link nào trỏ tới. Build tĩnh như trên |
| `/quiz/[subjectId]/[chapterId]?questionId=` | Quiz thường qua `QuizChapter` và `QuizRunner`; `questionId` mở một câu cụ thể. Build tĩnh; trang không được đọc `searchParams` |
| `/review` | `ReviewMistakes`: chọn phạm vi và ôn câu sai |
| `/bookmarks` | `BookmarkedQuestions`: chỉ nhận prompt và ID, không nhận đáp án |
| `/bookmarks/practice` | `BookmarkPractice`: lượt luyện câu đã lưu |
| `/exam`, `/exam/attempt` | `ExamApp`: cấu hình (10/20/30/tất cả câu; 15/30/60 phút hoặc không giới hạn) và làm bài |
| `/auth/callback` | Trang Supabase trả về sau Google (`AuthCallback`): ghi thông báo một lần rồi về `/` |
| `/dev/math`, `/dev/quiz-console` | Chỉ mở ở development |

`app/layout.tsx` bọc toàn app trong `StorageBootstrapGate`; bên trong cổng, `AuthControl` (nút đăng nhập, góc phải) đứng trước `children`.

## Luồng tương tác

- `components/QuizChapter.tsx` là wrapper client của trang quiz: đọc `?questionId=` bằng `useSearchParams` (bắt buộc bọc `Suspense` khi build tĩnh), rồi mới mount `QuizRunner`. Nhờ vậy `requestedQuestionId` đã đúng ngay lần render đầu và hook chọn câu mở đầu trước khi khôi phục tiến độ. Hook không đổi; `tests/use-quiz-progress.test.mjs` bảo vệ các thứ tự đổi giá trị, `tests/subjects.test.mjs` bảo vệ trang không đọc `searchParams`.
- `components/QuizRunner.tsx` dùng chung cho mode `quiz`, `review`, `bookmark`: URL, focus, phím tắt (1 đến 4, mũi tên trái phải, Enter), feedback, ghi câu sai, bookmark và render `QuizQuestion`, `QuizNavigation`, `QuizResult`, `QuizCompanion`.
- `hooks/useQuizProgress.ts` giữ câu hiện tại, đáp án `{ optionId, isSubmitted }`, trang navigator. Khôi phục trong `queueMicrotask` sau mount và chỉ ghi khi `restoredKey === storageKey`, để Strict Mode và hydration không ghi đè dữ liệu cũ. Mode `review` và `bookmark` báo tiến độ lên component cha qua callback, không tự ghi storage.
- Câu sai: chấm sai ở quiz thường hoặc Thi thử thì thêm vào kho; đúng trong Review thì xoá; đúng ở quiz thường không xoá; bỏ trống trong Thi thử không thêm.
- `ReviewMistakes` remount `QuizRunner` bằng `key={generation}`; `BookmarkPractice` dùng `roundId` làm key.
- Thi thử có vòng đời riêng trong `lib/exam.ts` (hàm thuần, nhận `now` và `random` để test): Fisher-Yates trộn câu nhưng giữ thứ tự đáp án, snapshot nội dung câu, deadline tuyệt đối, tự nộp khi hết giờ. `mistakesApplied` chỉ bật sau khi xác nhận câu sai đã ghi bền.

## Storage

Mọi truy cập `localStorage` đi qua `localStudyStorage` trong `lib/storage.ts` (interface đồng bộ). Không thay trực tiếp interface này bằng lời gọi async.

| Key | Module |
| --- | --- |
| `ju-study-hub:quiz-progress:<subjectId>:<chapterId>` (v1) | `lib/quiz-progress.ts` |
| `ju-study-hub:mistakes:v1` | `lib/mistakes.ts`, event `ju-study-hub:mistakes-changed` |
| `ju-study-hub:review-state:v2` (nguồn Review chính) | `lib/review-state.ts` |
| `ju-study-hub:review-round:v1`, `ju-study-hub:review-progress:v1` | Legacy, chỉ đọc để migrate khi chưa có v2 |
| `ju-study-hub:bookmarks:v1` | `lib/bookmarks.ts` |
| `ju-study-hub:bookmark-practice:v1` | `lib/bookmark-practice.ts` |
| `ju-study-hub:exam-attempt:v1` | `lib/exam.ts` |
| IndexedDB `ju-study-hub-import-staging` | `lib/import-staging-capture.ts`, `lib/import-staging-idb.ts` |

- Ref câu luôn là bộ ba `(subjectId, chapterId, questionId)`, mã hoá key bằng `JSON.stringify([...])` qua `mistakeId`.
- Danh tính (Stage 4B và 4C, đã nối vào app): `lib/identity.ts`, `lib/scoped-storage.ts`, `lib/active-identity.ts`, `lib/identity-source.ts`; `localStudyStorage` đi qua danh tính của lần tải trang, cổng `StorageBootstrapGate` xác định danh tính trước khi component mount và tải lại khi danh tính đổi. Chỉ `lib/storage.ts`, bản chụp thô Stage 1 và `lib/identity-source.ts` được nhắc tới `localStorage` (test quét mã nguồn); đừng đọc thẳng `localStorage` trong code mới. Khách giữ đúng khóa hiện nay; tài khoản dùng `ju-study-hub-account:<userId>:<khóa logic>`. **Không bao giờ đặt khóa tài khoản dưới `ju-study-hub:`** (cổng Stage 1 sẽ chặn app), không đặt khóa mới của khách dưới `ju-study-hub-account`, và danh tính hỏng phải ném lỗi chứ không rơi về khách. Chỉ `lib/identity.ts` được nhắc tới chuỗi tiền tố tài khoản. Cơ chế và kết quả kiểm chứng ở `docs/storage-architecture.md`. Khóa `jsh-dev-identity` (đóng vai một tài khoản, chỉ ở development, không có trong bundle production) dùng để kiểm thử cách ly; `next dev` chỉ cho một tiến trình mỗi dự án, nếu Ju đang chạy ở cổng 3000 thì dùng luôn, đừng dừng nó.
- Bookmark và câu sai giữ pending map trong bộ nhớ khi ghi lỗi rồi ghép lại với bản mới nhất khi ghi lại. Practice và Thi thử giữ record tạm trong bộ nhớ.
- Parser kiểm tra version, bỏ phần hỏng và không tự xoá ref orphan (câu không còn trong catalog).
- `StorageBootstrapGate` chụp raw các key trên vào IndexedDB trước khi render app (Stage 1 của kế hoạch Supabase). Thêm key mới mang prefix `ju-study-hub:` mà không khai báo trong `FIXED_RAW_KEYS` sẽ làm gate báo `unsupported-key` và chặn app.
- Chi tiết schema: `docs/storage-architecture.md`.

## Supabase, đăng nhập và database

- Thiết kế: `docs/supabase/decisions.md` (D1 đến D10, đã duyệt), `implementation-plan.md` (Stage 0 đến 14), `data-model.md`, `cas-rpc-design.md`, `import-staging-design.md`. `schema-draft.sql` là bản nháp cũ, không áp dụng.
- Đã làm: Stage 1 (raw capture và gate); migration core `supabase/migrations/20261022100804_create_core_schema.sql` với bốn bảng `quiz_progress`, `bookmarks`, `mistakes`, `review_rounds`, RLS owner, trigger revision, tombstone, không cấp DELETE. Đã kiểm chứng trên Supabase local (Stage 2C, `docs/supabase/core-migration-validation.md`).
- Stage 3B: migration RPC `supabase/migrations/20261022175648_quiz_progress_cas_rpc.sql` đã sửa lỗi `42501` (cấp tạm `SET`, đưa ACL lên trước đổi owner, hàm trợ giúp `studyhub_current_uid()` thay `auth.uid()`) và đã được diễn tập rồi áp vào database local bằng CLI (20/11/2026). Stage 3C đã chạy trên stack local (20/11/2026) và đạt: 25 PASS, 1 LIMIT, 1 N/A, kèm đối chứng âm; với `quiz_progress` có thể nói RPC cưỡng chế CAS ở tầng database **trên local**. Chưa kiểm chứng: `supabase db reset` thật (chỉ mô phỏng), cloud, pooler, tải lớn; ba bảng core còn lại vẫn cho ghi trực tiếp nên chưa được gọi là database-enforced CAS. Chạy lại bằng `node supabase/verification/stage3c-cas-rpc.mjs` (cần stack local, tự tạo và xóa user thử, từ chối host không phải localhost). Thiết kế ở `docs/supabase/cas-rpc-design.md`, kết quả ở `docs/supabase/cas-rpc-validation.md`. Migration thu hồi quyền ghi trực tiếp `quiz_progress` của `authenticated`: client nào ghi thẳng bảng này sẽ bị từ chối, phải gọi RPC `cas_quiz_progress`.
- Môi trường Windows: nếu `supabase migration up --local` báo `ECONNREFUSED 127.0.0.1:54322` dù container chạy, kiểm tra `netsh int ipv4 show excludedportrange protocol=tcp`; Windows có thể đang giữ chỗ cổng 54321 đến 54329 sau khi khởi động lại máy (đã gặp ngày 20/11/2026, được gỡ khi Ju chạy `net stop winnat` rồi `net start winnat` bằng quyền Administrator). Không tự khởi động lại WinNAT hay đổi cổng, hãy hỏi Ju. SQL vẫn chạy được qua `docker exec -i supabase_db_ju-study-hub psql -U postgres -d postgres`.
- Stage 4 (Auth và tách dữ liệu guest với tài khoản), quyết định Ju duyệt 20/11/2026: Supabase local trước; giữ phiên client-only chỉ với `@supabase/supabase-js` (không `proxy.ts`, không `@supabase/ssr`, để mọi trang tĩnh vẫn tĩnh); khóa tài khoản dùng tiền tố khác `ju-study-hub:` (khóa khách giữ nguyên từng byte; khóa lạ dưới tiền tố đó sẽ bị cổng Stage 1 chặn cả app); đổi danh tính thì tải lại trang (các module `bookmarks`, `mistakes`, `exam`, `bookmark-practice` giữ state cấp module không gắn danh tính); chỉ đăng nhập Google trên giao diện; thiếu hai biến `NEXT_PUBLIC_SUPABASE_*` thì app chạy như cũ, chỉ chế độ khách. Chia 4A đến 4E; 4A xong (20/11/2026): cấu hình, `.env.example`, `docs/supabase/auth-setup.md`; Ju đã tạo Google OAuth client và bật Google trên Supabase local (`enabled = true`). Đã xác minh: CLI đọc `supabase/.env`, `/auth/v1/settings` báo `google: true`, `/auth/v1/authorize` chuyển sang Google với `redirect_uri` đúng. Máy mới phải tạo `supabase/.env` trước `supabase start` (chưa xác minh CLI có khởi động được khi Google bật mà thiếu giá trị). Chưa kiểm tra đăng nhập thật và việc từ chối `redirect_to` lạ (chỉ lộ ra sau khi đăng nhập xong). 4B và 4C xong (20/11/2026): danh tính đã nối vào lớp lưu trữ, cổng và 4 listener, có test, kiểm tra bằng đột biến và trên browser. Chưa có đăng nhập thật (nguồn danh tính hiện luôn là khách), chưa cài `supabase-js` (4D). Không dán Client Secret vào chat hay commit.
- Allowlist email (D11, 22/12/2026, đã kiểm chứng trên local): bảng `public.allowed_emails`, hook `before_user_created` và policy RLS `restrictive` trên bốn bảng core. Bảng mới chứa dữ liệu người học phải thêm policy allowlist tương tự. Chế độ khách giữ nguyên. Script kiểm chứng tạo user phải thêm email vào danh sách trước (xem `supabase/verification/stage4-allowlist.mjs`).
- 4D xong (22/12/2026, đã kiểm tra trên stack local bằng phiên tạo qua API; chưa thử Google thật): nút đăng nhập, đăng xuất, callback PKCE, thông báo một lần, tự đăng xuất khi email bị gỡ. Khóa phiên `jsh-supabase-auth` và thông báo `jsh-auth-notice` nằm ngoài tiền tố `ju-study-hub:`. Chi tiết ở `docs/supabase/auth-setup.md`.
- Chưa làm: nghiệm thu 4E, lên cloud và Vercel, outbox local-first, import và sync. Practice và Thi thử thuộc giai đoạn mở rộng.
- Nguyên tắc đã chốt: guest vẫn dùng local; không last-write-wins, dùng revision và CAS; tombstone thay cho xoá; không tự chuyển dữ liệu guest hoặc tài khoản A sang B; không đưa secret hoặc service role key vào browser hay repo. Mỗi stage dừng để Ju review; không tạo project cloud, áp migration production hay deploy khi chưa được yêu cầu.

## Test

- `npm test` chạy `node --test tests/*.test.mjs`, không có framework. Test tự transpile TS bằng `typescript.transpileModule` rồi chạy trong `vm`, nên module được test chỉ nên import `@/...` hoặc đường dẫn tương đối tới file `.ts`. Import package ngoài sẽ làm loader của test báo lỗi.
- Thêm logic mới vào `lib/` dạng hàm thuần, nhận storage, thời gian và random qua tham số, để test được bằng loader này.
- Baseline 20/11/2026: 158/158 test đạt, 1202 câu. Số này đổi mỗi khi thêm test hoặc câu; cập nhật cả `README.md` khi thay đổi.

## Nợ kỹ thuật đã biết

Xoá mục khi đã xử lý.

- `/review`, `/bookmarks/practice`, `/exam` truyền toàn bộ catalog, gồm đáp án và giải thích, làm props cho client component; payload tăng theo số câu.
- HTML tĩnh của mọi trang chỉ chứa màn hình "Đang bảo vệ dữ liệu học..." của `StorageBootstrapGate`; nội dung thật chỉ có sau khi gate xong ở client. Đây là thiết kế hiện tại của Stage 1, không phải lỗi của từng trang.
- Logic pending map lặp giữa `lib/bookmarks.ts` và `lib/mistakes.ts`; mẫu record tạm trong bộ nhớ lặp giữa `lib/bookmark-practice.ts` và `lib/exam.ts`.
- `QuizRunner` nhận khoảng 20 props cho ba mode; refactor cần test trước.
- `QuizQuestion` chỉ hiện `source`; `sources[]` chỉ hiện trong `ExamApp`.
- Blockchain `session-6` đến `session-8` có `revision: 0`, các chapter khác bắt đầu từ 1.
- Catalog vẫn là toàn bộ ngân hàng: mỗi lần mở một trang Lazy tải cả chunk dù người học chỉ cần vài chapter, và chunk lớn dần theo số câu. Tải theo chapter cần tách chỉ mục (ID, tiêu đề) khỏi nội dung, vì `ReviewMistakes` coi câu không có trong catalog là "không còn trong ngân hàng" (cảnh báo và bỏ khỏi lượt); nên làm cùng thiết kế Supabase.
- `MistakeLink` nhận `questionCatalog` (1202 ref) qua props: trang chủ khoảng 118 KB thô (8 KB gzip), mỗi trang quiz thêm khoảng 100 KB thô (cả trang quiz 170 KB thô, 19 KB gzip). Trang quiz giờ là file tĩnh cache được nên chi phí chỉ là băng thông; chưa xử lý. Rút gọn cần định dạng chỉ mục gọn hơn hoặc file chỉ mục sinh sẵn, kèm test chống lệch với registry.
- Rủi ro chưa kiểm thử: nếu IndexedDB không dùng được, `StorageBootstrapGate` chặn toàn site.
