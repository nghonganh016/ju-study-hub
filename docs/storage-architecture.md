# Lưu dữ liệu người học

Đối chiếu source: 20/10/2026.

Ứng dụng hiện lưu dữ liệu trong `localStorage` theo origin của trình duyệt. `lib/storage.ts` định nghĩa `StudyStorage` với ba thao tác đồng bộ `getItem`, `setItem`, `removeItem`; `localStudyStorage` là adapter duy nhất truy cập `window.localStorage`. Adapter chỉ truy cập browser khi phương thức được gọi, nên có thể import trong code chạy trên server. Lỗi đọc/ghi được chuyển nguyên cho nơi gọi xử lý.

Adapter chỉ quản lý chuỗi và key. `lib/quiz-progress.ts`, `lib/bookmarks.ts`, `lib/mistakes.ts`, `lib/review-round.ts`, `lib/review-state.ts`, `lib/bookmark-practice.ts` và `lib/exam.ts` sở hữu serialization, kiểm tra dữ liệu và quy tắc nghiệp vụ của từng chế độ. `useQuizProgress` đọc sau khi mount và chỉ ghi sau khi khôi phục, kể cả khi React Strict Mode chạy lại effect. Review và luyện bookmark báo tiến độ qua callback để cập nhật record riêng, thay vì ghi vào key quiz thường.

| Dữ liệu | Key | JSON và kiểm tra | Xóa/reset |
| --- | --- | --- | --- |
| Quiz thường | `ju-study-hub:quiz-progress:<subjectId>:<chapterId>` | `{ version: 1, currentQuestionId: string \| null, answers: { [questionId]: { optionId: string, isSubmitted: boolean } } }`. Chỉ khôi phục ID câu và đáp án đang có trong chapter; bỏ bản ghi hỏng. | Reset hoặc tiến độ rỗng xóa đúng key của chapter. |
| Kho câu sai | `ju-study-hub:mistakes:v1` | `{ version: 1, items: [{ subjectId, chapterId, questionId }] }`. Kiểm tra ba ID không rỗng, loại trùng bằng bộ ba ID; câu không còn trong catalog không hiện trên Review. | Trả lời đúng trong Review xóa câu tương ứng; câu đúng ở quiz thường không xóa. |
| Review hiện hành | `ju-study-hub:review-state:v2` | `{ version: 2, roundId, scope, items, progress: { version: 1, currentQuestionId, answers } }`. `items` giữ thứ tự bộ ba ID; `answers` dùng ID tuple. Round và progress được ghi cùng một `setItem`; callback có `roundId` cũ không cập nhật lượt mới. | Tạo lượt mới hoặc làm lại ghi toàn record với `roundId` mới và progress rỗng, chỉ chuyển UI sau khi ghi thành công. Tiến độ ghi lỗi giữ trong RAM và báo chưa lưu. |
| Review legacy | `ju-study-hub:review-round:v1` và `ju-study-hub:review-progress:v1` | Chỉ đọc để migration khi v2 chưa tồn tại. Round v1 giữ scope và refs; progress v1 giữ cursor và answers. Nếu có progress, người dùng chọn tiếp tục hoặc bắt đầu lượt mới; bản hỏng/không nhất quán được báo, không tự nhập. | Không tự ghi hoặc xóa hai key v1. Raw được giữ sau khi tạo v2. |
| Bookmark | `ju-study-hub:bookmarks:v1` | `{ version: 1, items: [{ subjectId, chapterId, questionId }] }`. Kiểm tra ba ID không rỗng, loại trùng; tham chiếu tới câu đã bỏ vẫn được giữ cho đến khi người dùng xóa. | Nút Bỏ lưu xóa đúng tham chiếu. |
| Luyện câu đã lưu | `ju-study-hub:bookmark-practice:v1` | Một record `{ version: 1, roundId, scope: { subjectId, chapterId }, items: [{ subjectId, chapterId, questionId }], currentQuestionId, answers }`. `items` là snapshot ref theo thứ tự; `answers` dùng ID bộ ba mã hóa dạng JSON tuple và cùng cấu trúc đáp án quiz. Khi khôi phục, bỏ ref không còn trong registry và đáp án không còn hợp lệ. Không lưu nội dung câu hỏi. | Bắt đầu lượt mới sau khi xác nhận thay lượt dở, hoặc luyện lại sau khi hoàn thành, ghi một record mới với `roundId` và đáp án rỗng. |
| Thi thử | `ju-study-hub:exam-attempt:v1` | Một record `{ version: 1, attemptId, config, items, currentIndex, answers, startedAt, deadlineAt, status, submittedAt, reason, result, mistakesApplied }`. Mỗi `item` có bộ ba ID, tên môn/chapter, `contentRevision` và snapshot câu hỏi gồm prompt, lựa chọn đúng thứ tự gốc, đáp án đúng, giải thích và nguồn. `answers` dùng ID bộ ba mã hóa dạng JSON tuple. `result` được tính và lưu một lần khi nộp, gồm đúng/sai/bỏ trống, tỉ lệ trên tổng số câu và thời gian làm. Record sai định dạng không tự tạo đề khác; UI báo không thể khôi phục. | Bắt đầu đề mới hoặc thi lại ghi đè record sau khi xác nhận thay lượt đang làm. |

Khi storage bị chặn hoặc hết dung lượng, quiz tiếp tục với state trong phiên hiện tại. Bookmark và kho câu sai giữ thay đổi pending trong bộ nhớ, rồi ghép chúng với danh sách mới nhất đọc được trước khi thử ghi lại. Hàm đọc bookmark và kho câu sai không tự ghi hoặc xóa key không hợp lệ; riêng hook quiz thường có thể ghi lại tiến độ đã khôi phục sau khi mount. Review v2 không ghi lại khi vừa khôi phục. Nếu v2 tồn tại nhưng hỏng hoặc không đọc được, Review báo lỗi và không fallback sang v1. Đáp án Review ghi lỗi được giữ trong RAM với cảnh báo; reload trở về bản v2 bền cuối cùng. Thay đổi pending của các chế độ có thể mất khi đóng hoặc tải lại trang. Các thao tác `localStorage` và việc ghép pending không tạo giao dịch xuyên nhiều tab.

Lượt luyện bookmark giữ một bản trong bộ nhớ cùng tab khi ghi thất bại, đủ để chuyển từ danh sách sang route luyện mà không mất lượt vừa tạo. UI báo khi không lưu được. Bản tạm mất khi tải lại trang; key này độc lập với tiến độ quiz thường và Review. Callback tiến độ chỉ cập nhật khi `roundId` còn khớp. Khi lập kế hoạch cloud, cần xét thêm record này trong quy tắc nhập và đồng bộ dữ liệu; tài liệu bốn bảng hiện tại chưa bao gồm nó.

Thi thử dùng snapshot nội dung của **chỉ các câu được chọn**, thay vì đọc lại nội dung hiện tại khi khôi phục. Vì vậy sửa hoặc xóa câu trong ngân hàng sau này không đổi đề, đáp án chấm và kết quả cũ. Đáp án đúng nằm trong `localStorage` phía client, không được bảo mật. Khi ghi câu sai sau nộp, ứng dụng chỉ dùng bộ ba ID còn tồn tại trong registry hiện tại; câu bị xóa vẫn xem được từ snapshot nhưng không thêm ref mới vào kho. Câu bỏ trống không ghi vào kho, câu đúng không xóa ref cũ. `mistakesApplied` chỉ được xác nhận sau khi kiểm tra các ref sai đã ghi bền; thao tác ghi thất bại giữ pending trong module kho câu sai và được thử lại khi khôi phục/focus. Ghi lặp được kho câu sai loại trùng theo bộ ba ID.

Thi thử đọc record sau mount, kiểm tra `attemptId` trước mỗi cập nhật và tính deadline từ mốc thời gian tuyệt đối. Storage lỗi thì lượt đang làm tiếp tục trong bộ nhớ cùng tab và UI báo chưa lưu; tải lại có thể mất phần chưa ghi được. Hai tab không có giao dịch đồng thời hoặc cơ chế chống gian lận/kiểm soát đồng hồ máy. Khi thiết kế cloud sync cần xét thêm record thi thử, snapshot nội dung và kết quả trong quy tắc đồng bộ; thiết kế bốn bảng hiện tại chưa bao gồm dữ liệu này.

UI hiện cập nhật bằng state trực tiếp, sự kiện `ju-study-hub:mistakes-changed` cho số câu sai cùng trang, và các sự kiện browser `storage`, `focus`, `pageshow` ở nơi cần thiết. Sự kiện `storage` chỉ đến tab khác, không đến chính trang ghi dữ liệu. Không thêm bus sự kiện mới vì các màn hình hiện có đã có đường cập nhật phù hợp.

`StudyStorage` cố ý đồng bộ vì `localStorage` và hiệu ứng hiện tại đồng bộ. Không thể thay adapter này trực tiếp bằng lời gọi Supabase bất đồng bộ. Giai đoạn cloud cần thiết kế lớp đồng bộ bất đồng bộ riêng ở ranh giới state/hook và quy tắc đối chiếu dữ liệu. Trước khi triển khai phải chốt danh tính và quyền sở hữu dữ liệu, nhập dữ liệu local lần đầu, xung đột giữa thiết bị, hoạt động offline, đổi tài khoản/đăng xuất, lỗi mạng và migration phiên bản. Chưa có bất kỳ chức năng nào trong số đó.

## Tách dữ liệu theo danh tính (Stage 4B và 4C)

Cập nhật: 20/11/2026. Lõi thuần ở 4B; từ 4C đã được nối vào ứng dụng. **Chưa có đăng nhập thật** (Stage 4D), nên mọi người dùng vẫn là khách và ứng dụng chạy y hệt trước đây; khác biệt chỉ xuất hiện khi nguồn danh tính trả về một tài khoản.

- `lib/identity.ts`: kiểu `Identity` (`{ kind: "guest" }` hoặc `{ kind: "user", userId }`), `GUEST`, `identityFromUserId`, `isValidIdentity`, ánh xạ khóa (`physicalKey`, `parseAccountKey`, `logicalKeyOf`) và `matchesStorageEvent` cho các listener `storage`.
- `lib/scoped-storage.ts`: `scopedStorage(base, resolveIdentity)` bọc một `StudyStorage`; mọi khóa rơi vào không gian của danh tính hiện tại.

| Danh tính | Khóa vật lý trong `localStorage` |
| --- | --- |
| Khách | Đúng khóa logic hiện nay, từng byte (ví dụ `ju-study-hub:bookmarks:v1`). Không đổi key hay schema. |
| Tài khoản | `ju-study-hub-account:<userId>:<khóa logic>`, `userId` là UUID chữ thường. |

Quy tắc đã chốt và được test bảo vệ:

- **Tiền tố tài khoản khác tiền tố khách.** `ju-study-hub-account:` không bắt đầu bằng `ju-study-hub:`. Cổng Stage 1 (`readRawSource`) coi mọi khóa lạ dưới `ju-study-hub:` là lỗi và chặn cả ứng dụng, nên khóa tài khoản không được dùng tiền tố đó. Chỉ `lib/identity.ts` được nhắc tới chuỗi `ju-study-hub-account`; test quét mã nguồn để giữ điều này.
- **Danh tính được đọc ở mỗi lần gọi**, không chốt lúc tạo adapter. Đổi tài khoản không cần adapter mới, dữ liệu mỗi bên giữ nguyên dưới khóa của bên đó, không bên nào xóa hay đọc được dữ liệu của bên kia.
- **Danh tính hỏng thì ném lỗi, không bao giờ rơi về khách.** Khóa được tính **trước** khi chạm vào storage, nên danh tính sai không gây một lần đọc hay ghi nào. `userId` chỉ nhận UUID chữ thường chuẩn (chặn dấu hai chấm, đường dẫn, khoảng trắng, chữ hoa chưa chuẩn hóa).
- **Khóa dưới tiền tố tài khoản bị từ chối** với cả khách lẫn tài khoản, và khóa không phải chuỗi cũng vậy, để một lỗi lập trình không thể ghi vào không gian của người khác.
- **Lỗi của storage nền đi qua nguyên vẹn** (cùng một đối tượng lỗi), vì các module hiện có đã xử lý storage bị chặn hoặc đầy.
- `matchesStorageEvent` trả `true` khi `event.key === null` (storage bị xóa cả), và chỉ khớp khóa của đúng chủ sở hữu; khóa của tài khoản khác hay của khách không làm listener của tài khoản hiện tại làm mới.

### Cách nối vào ứng dụng (Stage 4C)

- `lib/storage.ts`: `localStudyStorage` giờ là `scopedStorage(browserStorage, getActiveIdentity)`. `browserStorage` (`window.localStorage` trần) là private; 9 module cũ vẫn import `localStudyStorage` và **không phải sửa**. Chỉ `lib/storage.ts`, bản chụp thô của Stage 1 (`lib/import-staging-idb.ts`) và `lib/identity-source.ts` được nhắc tới `localStorage`; test quét mã nguồn để giữ điều này, vì đọc thẳng `localStorage` sẽ bỏ qua không gian theo danh tính.
- `lib/active-identity.ts`: danh tính của lần tải trang này. Được đặt **một lần** trước khi component nào đọc storage; đọc khi chưa đặt thì ném lỗi (không giả định là khách); đặt sang danh tính khác thì ném lỗi, vì các module `bookmarks`, `mistakes`, `exam`, `bookmark-practice` giữ biến cấp module không gắn với chủ sở hữu.
- `lib/identity-source.ts`: nơi danh tính đến từ đâu. Hiện luôn là khách. **Chỉ ở development**, khóa `jsh-dev-identity` (giá trị là một user ID) cho phép đóng vai một tài khoản để kiểm tra cách ly mà không cần SDK; ở production nó bị bỏ qua, không được đọc, và chuỗi này không có trong bundle (đã kiểm tra trên bản build). Khóa này nằm ngoài tiền tố `ju-study-hub:` nên bản chụp thô không thấy. Giá trị sai là lỗi, không phải khách. Stage 4D thay nguồn này bằng phiên đăng nhập thật.
- `components/StorageBootstrapGate.tsx`: thứ tự là chụp thô, rồi xác định danh tính, rồi mới cho component con mount. Danh tính không xác định hoặc không áp dụng được thì chặn dữ liệu, hiện thông báo và nút Thử lại (không rơi về khách). Sau khi mở, cổng theo dõi đổi danh tính ở tab khác: khác danh tính hiện tại, hoặc không đọc được, thì tải lại trang.
- Bốn listener `storage` (`BookmarkedQuestions`, `ExamApp`, `LevelProgress`, `QuizRunner`) dùng `matchesStorageEvent(getActiveIdentity(), event.key, KEY)`. Kiểm tra trên browser: sự kiện của khóa chính chủ làm mới, của tài khoản khác hoặc của khách thì bị bỏ qua, và `null` (xóa cả storage) làm mới.
- Sự kiện `ju-study-hub:mistakes-changed` chỉ phát trong cùng tab; vì danh tính cố định suốt một lần tải trang nên không có rò rỉ giữa các danh tính, không cần đổi.

Kiểm chứng trên browser (development, origin `127.0.0.1:3000`): khách, tài khoản A và tài khoản B có ba vùng dữ liệu riêng (khóa gốc, `...:A:...`, `...:B:...`); đổi qua lại không trộn; bookmark của A không rò sang B hay khách; tab khác đổi danh tính thì tab này tự tải lại và chạy với tư cách mới; giá trị danh tính hỏng chặn dữ liệu rồi mở lại sau khi sửa. Bản production giữ nguyên hành vi của khách trên mọi luồng (quiz, bookmark, Review, luyện bookmark, Thi thử, khôi phục sau tải lại).

Giới hạn đã biết: trên địa chỉ không an toàn như `http://192.168.x.x` (không phải localhost, không có HTTPS) trình duyệt không cung cấp `crypto.subtle`, nên bản chụp thô của Stage 1 lỗi và ứng dụng không mở được dữ liệu. Đây là hành vi có từ Stage 1, không do 4C, và ảnh hưởng việc thử trên điện thoại qua địa chỉ LAN. IndexedDB staging của Stage 1 vẫn chỉ chụp **dữ liệu khách**; chưa quyết định có chụp dữ liệu tài khoản hay không (không cần ở Stage 4).
