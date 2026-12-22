# Tiến độ Ju Study Hub

## 05/10/2026: Khảo sát ban đầu và đề xuất giao diện

- Trạng thái: Đã khảo sát code; chờ Ju duyệt hướng thiết kế và task đầu tiên. Chưa sửa giao diện.
- File thay đổi trong lượt này: Chỉ tạo `docs/progress.md` để ghi nhận khảo sát và bàn giao.
- Đã đọc: `AGENTS.md`, cấu hình npm và lockfile, cấu hình Next.js/TypeScript/ESLint, toàn bộ trang và component hiện có, kiểu dữ liệu và dữ liệu chapter.
- Git trước khi làm: `AGENTS.md` và `app/page.tsx` đã thay đổi; các thư mục `app/quiz`, `app/subjects`, `components`, `data`, `types` có file chưa được Git theo dõi. Giữ nguyên các thay đổi này. `git remote -v` không trả về remote.

### Đối chiếu với bàn giao

- Cấu trúc trang, luồng chọn/chấm/chuyển câu/xem kết quả/làm lại và bố cục quiz gọn khớp mô tả khi đọc code.
- Bộ dữ liệu giữ `chapter-1`, `revision: 2`, gồm 25 câu. Câu 4 vẫn có lựa chọn D “Thay đổi balance của Bob”; chưa sửa nội dung học. Giải thích câu 21 và 24 khớp bàn giao.
- Phần bổ sung quan sát được: `app/layout.tsx` còn tên tab “Create Next App”, mô tả mặc định và `lang="en"`. Có nạp Geist nhưng `app/globals.css` đặt phông chữ nội dung là Arial. CSS nền toàn cục có chế độ tối, trong khi các trang đang đặt nền hồng sáng riêng.
- `public` có các SVG mặc định của bộ khởi tạo, chưa có hình tự vẽ của Ju.
- Lockfile ghi Next.js 16.3.8, React 19.2.8, Tailwind CSS 4.3.3, TypeScript 5.9.3. Có lệnh `dev`, `build`, `start`, `lint`, chưa có lệnh kiểm thử tự động.
- Node trong môi trường lệnh của Codex là v24.19.0, khác v24.21.0 từng được ghi nhận. Không tìm thấy lệnh `npm` trong môi trường lệnh hiện tại; chưa kết luận npm trên máy Ju bị thiếu.

### Hướng thiết kế đề xuất, chưa thực hiện

- “Sổ ôn tập dâu sữa”: nền kem hồng `#FFF7F3`, khung trắng `#FFFFFF`, viền hồng `#F2CEDA`, chữ mận sẫm `#493440`, nút hồng đậm `#A93664`.
- Khung bo tròn, bóng nhẹ và chấm trang trí nhỏ trên nền ngoài. Giữ cỡ chữ, chiều rộng và khoảng cách dọc hiện tại; trang trí không chiếm thêm hàng nội dung.
- Task UI đầu tiên: Áp dụng nền, khung, màu chữ, viền lựa chọn và nút cho màn hình làm quiz. Dự kiến sửa `app/quiz/blockchain/[chapterId]/page.tsx`, `components/QuizRunner.tsx`, `components/QuizQuestion.tsx`, rồi cập nhật tài liệu tiến độ.
- Giữ nguyên state, props, sự kiện, radio/fieldset/legend, nội dung câu hỏi và cách tính điểm. Giữ cuộn an toàn ở màn hình hẹp; không che nội dung hoặc giảm cỡ chữ để ép vừa màn hình. Làm rõ viền focus khi dùng bàn phím.
- Chưa làm riêng màn hình kết quả, đồng bộ các trang khác hoặc bổ sung chức năng. Màu riêng cho từng trạng thái đáp án có thể là task tiếp theo sau phản hồi của Ju.

### Kiểm tra và giới hạn

- Đã kiểm tra bằng đọc code và lệnh: Cấu trúc dự án, Git, phiên bản lockfile, 25 ID câu hỏi không trùng, mọi `correctOptionId` thuộc lựa chọn của câu tương ứng.
- ESLint: Chạy trực tiếp bằng `node node_modules/eslint/bin/eslint.js .`, hoàn tất với mã thoát 0, không báo lỗi hoặc cảnh báo.
- Chưa chạy bản dựng, chưa mở giao diện trình duyệt, chưa thao tác hết 25 câu, chưa đối chiếu tính đúng đắn kiến thức với tài liệu giảng viên. Đọc logic không thay thế kiểm thử tương tác.
- Sau khi được duyệt và sửa UI: Kiểm tra câu ngắn và câu 21 trước/sau chấm; chưa chọn không chấm được, chấm xong khóa lựa chọn, câu mới reset lựa chọn; kiểm tra câu cuối, điểm và làm lại. Kiểm tra bàn phím và màn hình hẹp.
- Ju cần xác nhận sau task UI: Trên màn hình desktop đang dùng, đọc đủ câu hỏi và bốn lựa chọn không cần cuộn; phần giải thích và nút chuyển câu vẫn thuận tiện. Chưa có số đo vùng hiển thị thực tế của Ju.
- Bước kế tiếp: Chờ Ju duyệt hướng “sổ ôn tập dâu sữa” và phạm vi màn hình làm quiz; chỉ triển khai task đó khi được duyệt.

## 05/10/2026: Áp dụng giao diện sổ ôn tập dâu sữa cho quiz

- Trạng thái: Ju đã duyệt hướng và phạm vi. Đã triển khai, chờ Ju kiểm tra cảm nhận giao diện trên màn hình đang dùng.
- `app/quiz/blockchain/[chapterId]/page.tsx`: Nền kem hồng chấm nhỏ bằng CSS, khung trắng có bóng nhẹ và viền `ring-1`, chữ mận sẫm, liên kết quay lại có viền khi dùng bàn phím. Viền ring không thu hẹp vùng nội dung.
- `components/QuizRunner.tsx`: Nền hồng nhạt bo tròn cho số câu, màu điểm và nút xem kết quả theo bảng màu mới. Không thêm khoảng cách dọc.
- `components/QuizQuestion.tsx`: Viền hồng, nền trắng hồng cho lựa chọn, màu chữ A/B/C/D, nút hồng đậm có bóng và nền kem cho giải thích. `focus-visible` làm rõ lựa chọn/nút khi dùng bàn phím; lựa chọn đã khóa không còn hiệu ứng rê chuột như khi có thể bấm.
- Chỉ thay `className` và chuẩn hóa dòng cuối file. Giữ nguyên state, props, sự kiện, nội dung học, điểm, cỡ chữ, chiều rộng khung và khoảng cách dọc. Không sửa `QuizResult.tsx`, không thêm thư viện.
- Đã review thay đổi với `git diff --no-index` so với bản sao trước khi sửa vì ba file này chưa được Git theo dõi.

### Kiểm tra đã chạy

- `node node_modules/eslint/bin/eslint.js .`: Thành công, mã thoát 0, không báo lỗi/cảnh báo.
- `node node_modules/typescript/bin/tsc --noEmit --incremental false`: Thành công, mã thoát 0.
- Kiểm tra trực tiếp trên trình duyệt: Trước chọn thì nút chấm bị vô hiệu hóa; sau chấm khóa lựa chọn, có phản hồi đúng/sai; chuyển câu reset lựa chọn và nút chấm.
- Hoàn thành một lượt 25 câu, chọn B cho mọi câu: Kết quả 13/25, 52%, khớp số đáp án B trong dữ liệu. Câu cuối chưa chấm thì chưa có nút xem kết quả. Làm lại đưa về câu 1, điểm 0/25, không chọn radio nào và nút chấm bị vô hiệu hóa.
- Desktop 1366 × 768: Đã xem câu 1 và câu 21 trước/sau chấm. Câu 21 sau chấm có đáy khung khoảng 726 px, toàn bộ câu hỏi, lựa chọn, giải thích và nút tiếp theo vừa trong vùng hiển thị, không cần cuộn.
- Màn hình hẹp 390 × 844: Đã xem câu 21 sau chấm, cuộn đến hết giải thích và nút tiếp theo; không tràn ngang. Đã trả kích thước trình duyệt về mặc định sau kiểm tra.
- Bàn phím: Phím Space chọn được radio và viền focus quanh lựa chọn hiển thị kiểu solid.

### Giới hạn và cách Ju kiểm tra

- Turbopack báo lỗi tạo tiến trình Node: `Access is denied (os error 5)`. Chạy thử bằng `node node_modules/next/dist/bin/next dev --webpack --hostname 127.0.0.1 --port 3000` thành công. Không đổi lệnh npm hoặc cấu hình dự án; chưa khắc phục riêng lỗi Turbopack và chưa chạy bản dựng production.
- Next.js tự thêm một khối hướng dẫn vào `AGENTS.md` khi khởi động. Đã bỏ riêng khối tự sinh đó để giữ nội dung bàn giao của Ju.
- Chưa kiểm thử mọi tổ hợp đáp án, mọi kích thước hoặc mức thu phóng. Kiểm tra điểm không phải đối chiếu tính đúng đắn kiến thức Blockchain.
- Ju kiểm tra: (1) Mở `/quiz/blockchain/chapter-1` để xem nền, khung và chữ; (2) chấm câu 1, chuyển câu để xác nhận thao tác quen thuộc; (3) kiểm tra câu 21 trước/sau chấm trên desktop thường dùng và phản hồi về độ dễ đọc.
- Bước kế tiếp dự kiến: Sau phản hồi của Ju, cân nhắc task làm rõ trạng thái đang chọn, đúng và sai của đáp án. Chưa thực hiện.

## 05/10/2026: Bảng chọn câu hỏi và lưu trạng thái từng câu

- Bối cảnh: Ju đã kiểm tra giao diện dâu sữa, muốn chuyển sang phong cách trò chơi và bảng chọn 25 câu. Ju duyệt thực hiện riêng bước 1 là bảng chọn và logic điều hướng. Chưa làm giao diện cuốn sổ trò chơi.
- Trạng thái: Đã triển khai và kiểm tra; chờ Ju phản hồi.
- `components/QuizRunner.tsx`: Lưu theo ID câu hỏi cả `optionId` và `isSubmitted`. Chọn đáp án chỉ lưu tạm; chấm mới tính điểm. Cập nhật state có điều kiện chặn sửa/chấm lại câu đã chấm. Điểm và số câu đã chấm được tính từ dữ liệu này, không lưu điểm riêng. Làm lại xóa cả lựa chọn tạm và đáp án đã chấm.
- `components/QuizQuestion.tsx`: Nhận lựa chọn và trạng thái chấm qua props từ QuizRunner, gửi sự kiện chọn/chấm lên; bỏ state cục bộ và nút Câu tiếp theo. Khi quay lại vẫn thấy lựa chọn cũ, giải thích và trạng thái khóa đúng.
- `components/QuizNavigation.tsx` (mới): Lưới 5 cột, số lượng ô theo số câu trong dữ liệu (hiện 25). Ký hiệu ○ chưa chọn, • đã chọn chưa chấm, ✓ đúng, × sai; nhãn đọc được và màu tương ứng. Viền riêng và `aria-current` đánh dấu câu đang xem. Dùng nút chuẩn, hỗ trợ bàn phím.
- `app/quiz/blockchain/[chapterId]/page.tsx`: Mở rộng khung tối đa 1080 px ở desktop để giữ vùng câu hỏi rộng khi thêm cột điều hướng 240 px. Màn hình hẹp xếp bảng chọn dưới câu hỏi, cho phép cuộn.
- Xem kết quả luôn có trong bảng bên phải, chỉ mở khi chấm đủ mọi câu; không phụ thuộc đang xem câu nào. Dòng Đã chấm x/25 giải thích tiến độ.
- Không sửa dữ liệu học, không thêm thư viện, không đổi chế độ phản hồi từng câu. Nội dung bàn giao trong AGENTS.md mô tả luồng tuần tự cũ; mục tiến độ này ghi nhận luồng mới đã được Ju yêu cầu.

### Đã kiểm tra

- ESLint: `node node_modules/eslint/bin/eslint.js .`, mã thoát 0.
- TypeScript: `node node_modules/typescript/bin/tsc --noEmit --incremental false`, mã thoát 0.
- Trình duyệt với máy chủ Webpack đang chạy: Chọn B câu 1 chưa chấm, nhảy câu 25 và chấm, quay lại câu 1 vẫn giữ B và chưa khóa; đổi sang A rồi chấm, quay đi/quay lại vẫn giữ A, báo sai và khóa lựa chọn. Câu 25 đã chấm vẫn giữ B và giải thích đúng.
- Chấm riêng câu 25 không mở kết quả. Chọn đủ 25 câu nhưng còn một câu chưa chấm vẫn không mở kết quả. Chấm đủ rồi quay về câu 1 vẫn mở được kết quả.
- Làm bài không theo thứ tự: Câu 1 chọn A, các câu còn lại chọn B. Kết quả 12/25, 48%, khớp tính độc lập từ bộ dữ liệu. Làm lại đưa về câu 1, điểm 0, cả 25 ô chưa chọn, không radio nào được chọn và nút chấm bị vô hiệu hóa.
- Desktop 1366 × 768: Đã xem câu 1 và câu 21 trước/sau chấm cùng bảng điều hướng; nội dung vừa màn hình, không cần cuộn. Phím Enter kích hoạt được nút chọn câu 21.
- Màn hình 390 × 844: Chuyển câu bằng bảng, chấm và quay lại giữ đúng trạng thái; không tràn ngang, cuộn được tới bảng chọn. Bảng nằm dưới câu hỏi nên cần cuộn khi chuyển câu trên màn hình hẹp.
- Review diff với bản sao trước khi sửa cho các file chưa được Git theo dõi; kiểm tra khoảng trắng bằng git diff --check.

### Ju kiểm tra và giới hạn

- Chọn đáp án nhưng chưa chấm ở câu 1, sang câu 5 rồi quay lại: lựa chọn phải còn nguyên, điểm chưa tăng.
- Chấm câu 1 rồi quay lại sau khi xem câu khác: giữ nguyên lựa chọn và giải thích, không sửa hoặc chấm lại được.
- Nhảy câu 25: chưa chấm đủ thì chưa xem kết quả được. Kiểm tra câu 21 và bảng chọn trên màn hình desktop thường dùng.
- Chỉ lưu trong lượt đang mở; tải lại trang vẫn xóa lượt. Chưa chạy production build, chưa kiểm thử mọi kích thước/mức thu phóng hoặc mọi tổ hợp đáp án.
- Bước kế tiếp dự kiến: Sau phản hồi của Ju về điều hướng, thực hiện riêng giao diện cuốn sổ trò chơi theo hướng đã thảo luận. Chưa triển khai trong lượt này.

## 05/10/2026: Giao diện cuốn sổ nhiệm vụ

- Xác nhận của Ju: Bảng chọn câu và luồng điều hướng đã kiểm tra ổn. Ju yêu cầu thực hiện giao diện cuốn sổ trò chơi.
- Trạng thái: Đã triển khai, kiểm tra trên trình duyệt; chờ Ju đánh giá giao diện.
- `components/QuizNotebook.module.css` (mới): CSS chỉ dành cho quiz. Bảng màu kem, xanh tím và hồng phấn theo ảnh tham khảo; bìa sổ, mép giấy nhiều lớp, nếp gấp và gáy sổ, băng dính, dấu trang, nút có bóng và các ô câu hỏi. Trang trí dùng CSS, không dùng ảnh bên ngoài hoặc thêm thư viện.
- `app/quiz/blockchain/[chapterId]/page.tsx`: Gắn nền và khung sổ; thêm nhãn Sổ nhiệm vụ của Ju. Khung rộng tối đa 1120 px ở desktop để dành khoảng gáy 48 px mà không thu hẹp vùng câu hỏi.
- `components/QuizRunner.tsx`: Dùng định dạng hai trang sổ, cột câu hỏi và bảng chọn bên phải; màu tiến độ và nút kết quả đồng bộ.
- `components/QuizQuestion.tsx`: Lựa chọn như thẻ giấy, lựa chọn đang chọn có nền tím nhạt, giải thích như giấy ghi chú; giữ nguyên cỡ chữ câu hỏi/đáp án và khoảng cách dọc chính.
- `components/QuizNavigation.tsx`: Ô số kiểu trò chơi với bóng nhẹ, giữ nguyên ký hiệu và nhãn trạng thái; viền câu đang xem đổi sang tím đậm và cập nhật chú thích tương ứng.
- `components/QuizResult.tsx`: Đồng bộ màu và nút với cuốn sổ, nội dung kết quả như một tờ ghi nhận hoàn thành.
- Không thay state, props, sự kiện, công thức điểm, điều kiện chấm hoặc điều kiện xem kết quả. Không sửa dữ liệu học. Các trang khác giữ nguyên.

### Đã kiểm tra

- ESLint và TypeScript: `node node_modules/eslint/bin/eslint.js .` và `node node_modules/typescript/bin/tsc --noEmit --incremental false` đều mã thoát 0.
- So sánh phần tính toán và xử lý sự kiện của QuizRunner, QuizQuestion, QuizResult với bản sao trước sửa bằng bộ phân tích TypeScript: Không thay đổi. Review diff trang quiz và bảng điều hướng.
- Trình duyệt desktop 1366 × 768: Đã xem câu 1 và câu 21 trước/sau chấm. Câu 21 sau chấm có đáy khung khoảng 675 px; câu hỏi, lựa chọn, giải thích và bảng chọn đều vừa màn hình, không tràn ngang/dọc.
- Điện thoại 390 × 844: Cuốn sổ chuyển thành một cột; đã cuộn và chuyển câu bằng bảng, quay lại giữ lựa chọn/giải thích. Chiều rộng nội dung bằng vùng hiển thị 375 px sau khi trừ thanh cuộn, không tràn ngang.
- Bàn phím: Space chọn được đáp án, viền focus rõ quanh thẻ. Chọn chưa chấm rồi chuyển đi/quay lại vẫn giữ lựa chọn và chưa khóa.
- Một lượt 25 câu chọn B: Kết quả 13/25, 52%, khớp dữ liệu đã xác minh trước đó. Nút kết quả vẫn khóa trước khi chấm câu cuối cùng còn lại. Làm lại đưa về câu 1, cả 25 ô chưa chọn, không radio nào được chọn.
- Đã xem màn hình kết quả thực tế và trả kích thước trình duyệt về mặc định; bản xem thử ở câu đầu của lượt mới.

### Ju kiểm tra và giới hạn

- Mở quiz trên desktop thường dùng để đánh giá bìa, giấy, gáy sổ, bảng chọn và màu chữ.
- Xem câu 21 trước/sau chấm: Nội dung phải đủ chỗ, dễ đọc. Chuyển đi/quay lại để xác nhận cảm giác thao tác.
- Thu hẹp cửa sổ để xem cách cuốn sổ xếp thành một cột và cuộn tới bảng chọn.
- Chưa thêm tranh nhân vật hoặc hình tự vẽ. Chưa chạy production build, chưa kiểm tra mọi kích thước/mức thu phóng. Lượt vẫn chỉ lưu trong bộ nhớ, tải lại trang sẽ reset.
- Bước kế tiếp: Chờ Ju phản hồi về giao diện cuốn sổ; chỉ tinh chỉnh phần Ju yêu cầu, chưa tự đồng bộ các trang khác.

## 06/10/2026: Nunito, Baloo 2 và góc bo mềm hơn

- Xác nhận của Ju: Màu giấy, màu chữ, cảm giác cuốn sổ, độ dễ đọc và thao tác đã ổn. Yêu cầu đổi phông toàn website và tăng bo góc, giữ thông số bố cục/màu/khoảng cách và logic.
- Trạng thái: Đã triển khai và kiểm tra; chờ Ju đánh giá.
- `app/layout.tsx`: Thay Geist/Geist Mono bằng Nunito và Baloo_2 từ `next/font/google`. Cả hai dùng `weight: "variable"`, `subsets: ["latin", "vietnamese"]`, `display: "swap"`, gắn biến phông lên phần tử html. Đổi `lang` thành `vi`. Không đổi metadata.
- `app/globals.css`: Nunito là phông mặc định của body và `font-sans`. Các h1–h6 tự dùng Baloo 2. Khai báo `--font-heading` trong Tailwind để dùng lại bằng class `font-heading` cho nhãn/nút đặc biệt, không cần gắn class cho từng tiêu đề hoặc đoạn văn.
- `components/QuizNotebook.module.css`: Nhãn sổ, nhãn số câu, nút chính và điểm nổi bật dùng Baloo 2. Câu hỏi, đáp án, mô tả và các ô điều hướng tiếp tục kế thừa Nunito. Bo góc ô đáp án và nút chính 16 px, ô số câu 12 px. Không thay font-size, line-height, padding, margin, gap, chiều rộng, màu hoặc sự kiện.
- `components/SubjectCard.tsx`, `app/subjects/blockchain/page.tsx`, `app/subjects/blockchain/[chapterId]/page.tsx`: Ba liên kết dạng nút chính dùng `font-heading` và bo 16 px; liên kết điều hướng bình thường vẫn dùng Nunito.

### Cách duy trì

- Tiêu đề mới: Dùng h1–h6 đúng vai trò, Baloo 2 được áp dụng tự động.
- Nội dung mới: Không cần khai báo phông, tự dùng Nunito.
- Nhãn nổi bật ngoài tiêu đề: Ví dụ `<span className="font-heading">Nhiệm vụ hôm nay</span>`. Trong CSS module có thể dùng `font-family: var(--font-baloo), sans-serif`.
- `next/font/google` tải phông khi chạy phát triển/tạo bản dựng và website phục vụ tệp phông từ chính nó. Máy tạo bản dựng cần tải được Google Fonts; trình duyệt người học không phải gọi Google để lấy phông.
- `subsets` chọn các bộ ký tự cần nạp trước; bộ Vietnamese có chữ tiếng Việt và dấu thanh. `display: "swap"` cho phép đọc bằng phông thay thế trong khi phông chính đang tải.

### Đã kiểm tra

- ESLint hoàn tất mã thoát 0. TypeScript hoàn tất mã thoát 0 sau khi máy chủ đã khởi động ổn định; lần chạy cùng lúc khởi động lại gặp file kiểu sinh tự động đang được tạo lại, không phải lỗi code.
- Đã xử lý lỗi mạng sandbox khiến Next.js dùng phông thay thế bằng cách chạy lại máy chủ Webpack với quyền tải phông. Xác nhận CSS được tạo có Nunito và Baloo 2 thật cùng các tệp woff2 cục bộ, không phải chỉ phông fallback.
- Kiểm tra phạm vi Unicode trong CSS sinh ra: Bao gồm ă â ê ô ơ ư đ, chữ hoa tương ứng, các nguyên âm có dấu tiếng Việt và năm dấu thanh kết hợp. Các tệp phông được tham chiếu đều tồn tại.
- Trình duyệt: Xác nhận font-family của tiêu đề và nút chính là Baloo 2; body, câu hỏi, đáp án và ô điều hướng là Nunito. Kiểm tra thêm tiêu đề và nút Vào môn học trên trang chủ.
- Đã xem dấu tiếng Việt thực tế trên trang chủ, câu 1 và câu 21. Câu 21 trước/sau chấm cùng bảng chọn vừa vùng 1366 × 768, không cuộn. Màn hình 390 × 844 không tràn ngang.
- Đã chấm câu 21: Đáp án B, trạng thái khóa và điểm 1/25 đúng. Logic không thay đổi. Trả bản xem thử về câu đầu và kích thước trình duyệt mặc định.
- Review diff: Chỉ cấu hình phông, ngôn ngữ tài liệu, phông cho nút/liên kết và bán kính bo; không sửa dữ liệu học hoặc luồng quiz. Đã bỏ riêng khối AGENTS.md do Next.js tự thêm lúc khởi động và chạy git diff --check.

### Ju kiểm tra và giới hạn

- Xem tiêu đề, chữ có dấu và nút trên trang chủ/quiz; so sánh độ mềm và dễ đọc của hai phông.
- Xem câu 21 trước/sau chấm trên desktop thường dùng, thử chuyển câu và quay lại.
- Kiểm tra góc bo của nút, đáp án và ô số có phù hợp không.
- Không đổi thông số bố cục; độ rộng ký tự của phông mới khác phông cũ nên vị trí xuống dòng có thể thay đổi tự nhiên. Chưa chạy production build, chưa kiểm thử mọi mức thu phóng và mọi thiết bị.
- Bước kế tiếp: Chờ phản hồi của Ju, chưa tự triển khai hạng mục mới.

## 06/10/2026: Xóa nhãn trên trang quiz

- Ju xác nhận phông chữ và bo góc đã ổn; yêu cầu xóa nhãn “Sổ nhiệm vụ của Ju”.
- Đã xóa phần tử nhãn trong `app/quiz/blockchain/[chapterId]/page.tsx` và các định dạng `bookLabel` không còn dùng trong `components/QuizNotebook.module.css`. Không sửa logic quiz.
- Đã kiểm tra trên trình duyệt: Nhãn không còn trong trang; tiêu đề, liên kết quay lại và bảng câu hỏi vẫn có. Tìm kiếm xác nhận không còn nhãn/class trong app và components; git diff --check không báo lỗi khoảng trắng. Không chạy lại bộ kiểm tra logic cho thay đổi xóa nhãn.
- Ju kiểm tra: Mở trang quiz và xem phần đầu trang, nhãn góc phải đã biến mất.
- Trạng thái: Hoàn tất, chờ Ju phản hồi; chưa thực hiện hạng mục tiếp theo.

## 06/10/2026: Scrapbook, bước 1: Chiều sâu nền và cuốn sổ

- Yêu cầu mới: Phong cách nhật ký học tập minh họa pastel, scrapbook và sổ trò chơi. Làm từng bước, bắt đầu nền/bìa/giấy; giữ cấu trúc, logic và khả năng đọc gọn.
- Khảo sát: Nền giấy cũ gần như phẳng, bóng bìa đều; khối điều hướng viền kín và các ô đồng nhất vẫn gợi bảng điều khiển. Kế hoạch chia ba bước: (1) nền và chiều sâu sổ, (2) nhãn câu/vùng câu hỏi/thẻ đáp án, (3) trang mục lục/bảng câu hỏi. Chỉ bước 1 được thực hiện trong lượt này.
- File code duy nhất thay đổi: `components/QuizNotebook.module.css`; thêm bản ghi tiến độ này. Không sửa TSX, dữ liệu học hoặc logic.
- `.desk`: Lớp chuyển sắc mô phỏng ánh sáng từ trên trái, chấm nền nhạt hơn, xanh mây và tím dịu. Hai phần tử trang trí CSS giả lập mẩu giấy kẹp sau sổ và bút chì nhỏ, chỉ xuất hiện từ 1280 px trở lên.
- `.book`: Giấy `#FFF8E9`, vân sợi giấy rất nhạt bằng hai lớp repeating-linear-gradient, sắc kem ở mép. Nhiều box-shadow tạo các lớp giấy, bìa và bóng tiếp xúc/bóng lan lệch về dưới phải. Góc giấy hơi bất đối xứng, giữ nguyên hộp bố cục.
- `.book::before`: Băng dính hồng mờ có mép không đều bằng clip-path. `.book::after`: Nếp gấp giữa hai trang rộng hơn, có vùng tối/sáng nhẹ. `.spread::before`: Chỉnh ánh sáng móc gáy sổ hiện có.
- Phần trang trí dùng pointer-events:none, xếp sau nội dung và không tham gia bố cục. Bút chì được giới hạn vị trí theo chiều cao nền để không tự kéo dài trang ngắn. Không thêm ảnh, SVG, thư viện hoặc chuyển động trong bước nền này.

### Kiểm tra

- Trình duyệt đã biên dịch và hiển thị CSS mới. Xem câu 1 và câu 21 trước/sau chấm ở 1366 × 768: Trang vẫn cao 768 px và rộng 1366 px, không cần cuộn; giải thích và bảng chọn còn đầy đủ.
- 390 × 844: Không tràn ngang (clientWidth = scrollWidth = 375 px, phần còn lại là thanh cuộn); trang trí bên ngoài được bỏ ở kích thước này. Đã cuộn/chuyển câu và quay lại câu 21, giữ đáp án B và trạng thái khóa sau chấm.
- Phân tích CSS bằng PostCSS và so sánh với bản sao trước sửa: Các thông số kích thước nội dung, padding, margin, gap, cột, cỡ chữ, phông và chiều cao dòng giữ nguyên. Git diff --check không báo lỗi khoảng trắng.
- Chưa chạy production build hoặc kiểm thử mọi kích thước. Không chạy lại toàn bộ 25 câu vì lần này chỉ sửa lớp nền và trang trí, không thay logic hoặc vùng điều khiển.

### Ju kiểm tra và bước tiếp theo

- Xem mép bìa, bóng sổ và vân giấy trên desktop; kiểm tra vân giấy có đủ nhẹ để đọc lâu không.
- Xem câu 21 sau chấm và thu hẹp cửa sổ: Nội dung vẫn dễ đọc, cuộn an toàn.
- Trạng thái: Hoàn thành bước 1, chờ Ju phản hồi. Nhãn số câu, thẻ đáp án và trang mục lục vẫn giữ thiết kế trước; chưa xử lý các bước 2–3.


## 06/10/2026: Session 3 và bảng chọn phân trang

- Yêu cầu: Thêm 151 câu Session 3; chia bảng chọn thành nhóm 25 câu; xem tiến độ trước khi hoàn thành; giữ giao diện quyển vở.
- Dữ liệu: Thêm data/blockchain/session-3.ts với 151 câu, 604 lựa chọn, 151 đáp án đúng từ tệp Ju cung cấp. Tiêu đề tệp nguồn ghi 80 nhưng số câu và bảng đáp án thực tế là 151. Bỏ dấu định dạng Markdown và chuyển ký hiệu toán sang văn bản dễ đọc. Không thay đổi đáp án; chưa kiểm chứng lại kiến thức với slide giảng viên. Nguồn không có giải thích từng câu nên explanation để trống.
- data/blockchain/index.ts: Danh sách dùng chung gồm chapter1 và session3. Ba trang app/subjects/blockchain/page.tsx, app/subjects/blockchain/[chapterId]/page.tsx, app/quiz/blockchain/[chapterId]/page.tsx dùng danh sách này để hiển thị và tìm bài theo ID. Trang quiz dùng key theo chapter.id để không mang đáp án sang bài khác.
- components/QuizNavigation.tsx: QUESTIONS_PER_PAGE = 25; tính số nhóm từ tổng câu; chỉ render phần slice của nhóm hiện tại. Hiển thị khoảng câu/tổng số và hai nút đổi nhóm; khóa nút ở hai đầu. Giữ trạng thái chưa chọn, nháp, đúng, sai và dấu câu hiện tại.
- components/QuizRunner.tsx: Giữ navigatorPage riêng với currentIndex. Đổi nhóm chỉ đổi navigatorPage. Tất cả thao tác chuyển câu gọi handleNavigate, đồng thời cập nhật currentIndex và nhóm Math.floor(index / QUESTIONS_PER_PAGE). Thêm Câu trước/Câu tiếp theo; giữ nguyên answers khi đổi nhóm, chuyển câu hoặc xem tiến độ. Làm lại đặt câu/nhóm về đầu và xóa đáp án.
- components/QuizResult.tsx: Xem tiến độ bất cứ lúc nào, gồm số chấm, thanh tiến độ, số đúng/sai/chưa chấm và tỉ lệ đúng trên câu đã chấm. Khi chưa chấm không hiển thị 0/0. Có Tiếp tục làm bài; khi hoàn thành có Xem lại câu hỏi và Làm lại bài.
- components/QuizQuestion.tsx: Chỉ render đoạn giải thích khi dữ liệu có nội dung, tránh khoảng trống ở Session 3.
- components/QuizNotebook.module.css: Giữ màu, phông, trang trí, chiều rộng và bố cục quyển vở. Thêm nút đổi nhóm nhỏ, thanh tiến độ và lưới cố định 5 hàng 44 px để nhóm cuối một câu không làm panel co lại. Không dùng cắt nội dung để ép vừa màn hình.

### Kiểm tra đã thực hiện

- Kiểm tra dữ liệu khi nhập: 151 số thứ tự liên tục, bốn lựa chọn a/b/c/d mỗi câu, đủ 151 đáp án khớp bảng nguồn.
- ESLint toàn dự án: node node_modules/eslint/bin/eslint.js ., mã thoát 0.
- TypeScript: node node_modules/typescript/bin/tsc --noEmit, mã thoát 0.
- Trình duyệt 1366 × 768: Đi qua và chấm cả 151 câu Session 3 và 25 câu cũ. Đo kích thước sau chấm từng câu: scrollHeight không vượt 768, scrollWidth không vượt 1366. Xem trực tiếp câu 1 Session 3 và câu 21 bài cũ sau chấm. Sidebar rộng 240 px, cao khoảng 520 px.
- Kiểm tra đủ bảy nhóm: 1–25, 26–50, 51–75, 76–100, 101–125, 126–150, 151; sáu nhóm đầu 25 ô và nhóm cuối một ô. Kiểm tra đổi câu qua các ranh giới tự đổi nhóm, bao gồm chiều ngược 26 về 25 và 151 về 150; nút đầu/cuối được khóa đúng.
- Kiểm tra đáp án nháp còn nguyên khi quay lại, câu đã chấm khóa lựa chọn, viền câu đang xem, hiển thị đúng/sai và điểm không mất khi chuyển nhóm. Chưa chọn thì nút chấm bị khóa.
- Kiểm tra tiến độ 0/151 và 2/151, gồm một câu đúng/một câu sai: 50%, còn 149 câu chưa chấm. Tiếp tục làm bài quay lại đúng câu và nhóm.
- Kết quả thử Session 3: Chọn B ở câu 1 và A ở các câu còn lại, kết quả 44/151, 29%, sai 107. Kết quả thử bài cũ: Chọn A cả 25 câu, kết quả 1/25, 4%, sai 24. Đây là lựa chọn kiểm thử giao diện, không phải điểm học của Ju.
- Làm lại cả hai bài: Xóa đáp án/điểm, về câu 1 và nhóm đầu. Đã kiểm tra liên kết danh sách → giới thiệu Session 3 → quiz.
- 390 × 844: Chiều rộng nội dung 375 px bằng chiều rộng khả dụng, không tràn ngang; đổi nhóm và chọn câu bằng Enter hoạt động. Cho phép cuộn dọc trên điện thoại. Trả trình duyệt về kích thước mặc định và Session 3 chưa làm.
- Chưa chạy bản dựng production; chưa kiểm tra mọi mức zoom/kích thước. Tiến độ vẫn chỉ giữ trong lượt đang mở, tải lại sẽ xóa như trước.

### Ju kiểm tra và bước tiếp theo

- Mở Session 3 từ danh sách môn Blockchain, thử câu 25 → Câu tiếp theo: bảng chuyển sang 26–50.
- Chọn đáp án, đổi nhóm rồi quay lại: đáp án nháp và câu đã chấm vẫn giữ.
- Chấm vài câu, bấm Xem tiến độ rồi Tiếp tục làm bài: số liệu đúng và quay lại câu đang học.
- Kiểm tra độ vừa màn hình thực tế của Ju, gồm câu 21 bài cũ và nhóm cuối chỉ có câu 151.
- Trạng thái: Đã triển khai và kiểm tra; chờ Ju phản hồi. Không triển khai tính năng tiếp theo.

## 06/10/2026: Giải thích và nguồn cho Session 3

- Ju xác nhận giao diện Session 3 và phân trang hoạt động tốt.
- data/blockchain/session-3.ts: Bổ sung giải thích ngắn bằng tiếng Việt và URL nguồn sơ cấp cho đủ 151 câu; revision tăng lên 2. Giữ nguyên ID, thứ tự, câu hỏi, lựa chọn và đáp án bằng kiểm tra đối chiếu với bản sao trước sửa.
- components/QuizQuestion.tsx: Hiển thị liên kết Nguồn tham khảo sau phần giải thích khi đã chấm, mở tab mới với noopener noreferrer. Không đổi state hoặc CSS.
- docs/session-3-sources.md: Ghi các nguồn NIST, Bitcoin, BIP, Ethereum, EIP và tài liệu chính thức liên quan; chỉ rõ các giả định tính toán và giới hạn xác minh lab.
- Đã kiểm tra ESLint, TypeScript và dữ liệu 151 câu. Kiểm tra trình duyệt tất cả 151 giải thích và nguồn ở 1366 × 768 không tràn; màn hình 390 × 844 không tràn ngang. Kiểm tra bổ sung câu 21 bài 25 câu: chấm B đúng, hiện giải thích/nguồn, tiến độ 1/25 và trang vẫn vừa 1366 × 768.
- Giới hạn: Không chạy lại mã lab gốc; không coi các quan sát trong đề là kết quả thực nghiệm đã tái hiện. Chưa chạy production build.
- Trạng thái: Hoàn thành. Trong lúc kiểm tra cuối, Ju gửi yêu cầu tiếp tục thêm Session 4; thực hiện theo yêu cầu mới, giữ nguyên giao diện.

## 06/10/2026: Session 4 với 181 câu và giải thích

- Yêu cầu: Thêm Session 4 theo cấu trúc hiện có, giữ giao diện; Ju bổ sung yêu cầu giải thích đáp án trong khi đang kiểm tra tích hợp.
- data/blockchain/session-4.ts: Thêm 181 câu, 724 lựa chọn và 181 đáp án đúng, giữ thứ tự A1–G30. Tiêu đề theo slide: Session 4: Bitcoin chuyên sâu và đồng thuận. Thêm 181 giải thích ngắn và nguồn ở đúng trang tài liệu. Chỉ bỏ định dạng Markdown/code và chuyển lũy thừa LaTeX thành văn bản, không đổi nội dung hay đáp án.
- data/blockchain/index.ts: Đăng ký session4 sau session3. Các trang danh sách, giới thiệu và quiz tự nhận bài mới; số câu lấy từ questions.length. Không sửa component, CSS, kiểu dữ liệu hoặc cách quản lý state cho Session 4.
- public/references/session-4-slides.pdf và session-4-worksheet.pdf: Sao chép nguyên vẹn hai tài liệu Ju cung cấp để liên kết nguồn trong website không phụ thuộc ổ đĩa cá nhân. Hash SHA-256 của bản sao khớp tệp gốc; HTTP trả 200, đúng application/pdf và byte tệp.
- docs/session-4-sources.md: Ghi nguồn, đối chiếu số câu với đề và các điểm cần lưu ý. Đề ghi 171 ở đầu nhưng thực tế đủ 181; phần lab có 30 câu. Câu 78/160 cần dấu ≤ thay vì < khi nói quy tắc Bitcoin; câu 123 thiếu điều kiện tổng trợ cấp cộng phí. Giải thích chỉ rõ, không âm thầm đổi bảng đáp án.
- Phân trang tiếp tục dùng QUESTIONS_PER_PAGE = 25. Math.ceil(181/25) tạo 8 nhóm; nhóm cuối bắt đầu ở 176, kết thúc ở min(200,181). handleNavigate đồng bộ nhóm từ chỉ số câu. Không thêm logic riêng cho 181.

### Kiểm tra đã thực hiện

- Kiểm tra dữ liệu trực tiếp bằng Node assert, đối chiếu lại độc lập với tệp đề: đủ 181 câu/ID duy nhất/724 lựa chọn/181 đáp án hợp lệ; thứ tự A1–G30, nội dung và đáp án khớp sau chuẩn hóa định dạng; mỗi câu có giải thích và nguồn. Đường dẫn PDF và số trang hợp lệ. Tính lại change, vsize, chênh lệch coinbase và target mẫu (19 chữ số 0 đầu; khoảng 2^78,296 lần thử).
- ESLint toàn dự án đã qua sau tích hợp; sau bổ sung giải thích, ESLint lại các file code liên quan và TypeScript --noEmit đều qua. Git diff --check không có lỗi khoảng trắng. Chưa chạy production build.
- Trình duyệt: Danh sách → giới thiệu → quiz Session 4 hiển thị đúng tiêu đề và 181 câu. Chấm cả 181 câu, mỗi câu đủ giải thích/link mở tab mới, khóa cả bốn lựa chọn, cập nhật trạng thái và số đã chấm. Đo từng câu sau chấm ở 1366 × 768: chiều cao tối đa 768, chiều rộng tối đa 1366. Xem ảnh trực tiếp câu 181.
- Đã kiểm tra tự đổi nhóm qua tất cả ranh giới khi chuyển câu, đặc biệt 25→26, 150→151, 175→176; nhóm cuối 176–181/181 có sáu nút. Nút nhóm trước bị khóa ở đầu, nhóm sau và câu tiếp theo bị khóa ở cuối. Chọn trực tiếp câu 181 sau khi quay lại nhóm trước giữ nguyên kết quả.
- Thử đáp án nháp qua nhóm khác rồi quay lại: vẫn chọn B, chưa chấm và chưa hiện giải thích. Chấm rồi xem tiến độ: 1/181, 100% trên câu đã chấm, còn 180. Tiếp tục quay lại đúng câu; làm lại về câu 1, xóa điểm.
- Chọn B ở câu 1 và A ở 180 câu còn lại để kiểm thử: 47/181 đúng (đối chiếu riêng từ dữ liệu), 134 sai, 26%; hiển thị hoàn thành và nút làm lại đúng. Đây là lượt kiểm thử, không phải điểm học của Ju.
- Kiểm tra lại Session 3: Hiển thị 151 câu, câu 1 chọn B đúng, giải thích và nguồn còn nguyên; 25→26 tự đổi nhóm; chọn câu 151, xem tiến độ vẫn giữ 1/151. Bài 25 câu: Hai nút nhóm đều khóa; câu 21 chấm B đúng, nguồn hiện và tiến độ 1/25.
- Lúc đầu máy chủ phát triển chặn /_next/hmr từ 127.0.0.1 khiến tab không phản hồi như mong đợi; chuyển sang localhost hoạt động. Không sửa allowedDevOrigins hoặc cấu hình máy chủ.
- Giới hạn: Các số liệu lịch sử lab dựa trên worksheet, chưa tải lại block hay chạy starter; không tuyên bố tái hiện thực nghiệm. Chưa kiểm tra mọi viewport/mức zoom; tải lại trang vẫn xóa tiến trình như trước.

### Ju kiểm tra

- Vào Session 4 từ danh sách Blockchain, chấm một câu: hiện giải thích cùng Nguồn tham khảo.
- Mở nguồn của một câu dẫn PDF: xem đúng tài liệu/trang; nguồn chính thức bên ngoài mở tab mới.
- Thử câu 175→176, chọn 181 và xem tiến độ: nhóm cuối và mẫu số 181 đúng.
- Xem riêng câu 78, 123, 160 để đọc các điểm chưa chính xác trong đề gốc.
- Trạng thái: Hoàn thành tích hợp và giải thích Session 4. Dừng để Ju kiểm tra, chưa thực hiện tính năng tiếp theo.

## 06/10/2026: Thêm Session 5 với 65 câu

- Yêu cầu: Nhập bộ 65 câu Session 5 do Ju cung cấp, giữ giao diện và kiến trúc hiện có.
- data/blockchain/session-5.ts: Thêm 65 câu theo đúng thứ tự, 260 lựa chọn, 65 đáp án, 15 giải thích có sẵn và đủ nhãn Lab Q1–Q6. Dòng mở đầu nguồn ghi 55 nhưng thực tế là 65, đúng phần chốt cuối tệp. Bỏ dấu code Markdown để dễ đọc; không sửa kiến thức hoặc tự bổ sung giải thích/URL. 50 câu còn lại để explanation rỗng vì nguồn không có.
- data/blockchain/index.ts: Thêm session5 vào danh sách chung; tự có thẻ bài, trang giới thiệu và quiz tại /quiz/blockchain/session-5. questions.length cung cấp số 65, phân trang dùng nguyên QUESTIONS_PER_PAGE = 25, gồm 1–25, 26–50, 51–65. Không sửa component hoặc CSS.
- Kiểm tra dữ liệu hai lượt, lượt sau đọc từng dòng nguồn độc lập: đủ 65 câu/260 lựa chọn, ID duy nhất, đáp án tồn tại, nội dung và giải thích khớp sau chuẩn hóa; nhãn Lab Q1–Q6 mỗi nhãn một lần.
- ESLint hai file dữ liệu liên quan và TypeScript --noEmit đều qua. git diff --check không báo lỗi khoảng trắng.
- Trình duyệt: Đi từ danh sách qua trang giới thiệu đến quiz; chấm cả 65 câu, số chấm/current state đúng; kiểm 25→26 và 50→51, nhóm cuối có 15 câu; nút nhóm sau khóa ở cuối. Tất cả câu sau chấm có chiều cao tối đa 768 và chiều rộng tối đa 1366 ở viewport 1366 × 768. Xem ảnh trực tiếp câu 65.
- Lượt thử chọn C câu 1, A các câu còn lại: 14/65 đúng, 51 sai, 22%, khớp phép tính độc lập từ dữ liệu. Làm lại về 0/65; lựa chọn nháp C vẫn giữ khi sang nhóm khác rồi quay lại; câu 1 chấm đúng và hiện giải thích gốc. Tiến độ 1/65, còn 64, tỷ lệ đúng 100% trên câu đã chấm. Trả viewport về mặc định và tải lại lượt mới.
- Giới hạn: Chỉ nhập nội dung nguồn, chưa kiểm chứng kiến thức với slide/tài liệu Ethereum hiện hành và chưa viết thêm giải thích còn thiếu. Chưa chạy production build hoặc kiểm tra mọi viewport.
- Ju kiểm tra: Mở Session 5 từ danh sách, chấm câu 1 để thấy giải thích có sẵn; thử 50→51 và chọn câu 65; xem tiến độ /65.
- Trạng thái: Hoàn thành, chờ Ju kiểm tra. Chưa thực hiện tính năng tiếp theo.

## 06/10/2026: Sửa tương tác khi mở web qua mạng nội bộ

- Ju xác nhận Session 5 ổn và đã tự thêm Session 6. Theo yêu cầu, không kiểm tra lại hoặc sửa hai session này.
- Nguyên nhân: Log máy chủ ghi chặn yêu cầu /_next/hmr từ 192.168.1.237 và 127.0.0.1. next.config.ts chưa cấu hình allowedDevOrigins; Next.js 16.3.8 chặn địa chỉ khác hostname khởi động đối với tài nguyên phát triển.
- next.config.ts: Dùng networkInterfaces từ node:os lấy các IPv4 không phải loopback của chính máy chạy server, thêm cùng 127.0.0.1 vào allowedDevOrigins. Danh sách được đọc lại khi khởi động để thích ứng việc đổi IP Wi-Fi/DHCP. Không cho phép wildcard toàn bộ nguồn, không sửa logic quiz, dữ liệu, firewall hay phiên bản thư viện.
- Máy chủ tự nạp lại sau thay đổi cấu hình. Kiểm tra bắt tay WebSocket qua IP LAN: Origin http://192.168.1.237:3000 và http://127.0.0.1:3000 nhận HTTP 101; Origin http://untrusted.example bị Unauthorized.
- Trình duyệt truy cập http://192.168.1.237:3000/quiz/blockchain/chapter-1: Chọn B, chấm đúng, chuyển câu 2, xem tiến độ 1/25 đều hoạt động; không có lỗi console. Chỉ dùng bài cũ để kiểm tra tương tác mạng, không kiểm lại Session 5/6.
- Giới hạn: Kiểm qua địa chỉ LAN trên máy hiện tại, chưa thao tác trên thiết bị vật lý thứ hai. Thay đổi áp dụng cho next dev. Nếu đổi địa chỉ mạng khi server đang chạy, cần khởi động lại để đọc IP mới.
- Ju kiểm tra: Trên máy khác cùng mạng, mở http://192.168.1.237:3000, tải lại trang rồi chọn/chấm/chuyển câu. Nếu terminal cũ chưa tự khởi động lại, dừng bằng Ctrl+C rồi chạy npm run dev.
- Trạng thái: Đã sửa và kiểm tra tương tác LAN, chờ Ju xác nhận từ thiết bị khác. Không thực hiện tính năng tiếp theo.

## 06/10/2026: Lưu tiến trình quiz bằng localStorage

- components/QuizRunner.tsx: Lưu riêng theo khóa ju-study-hub:quiz-progress:blockchain:<chapterId>. Dữ liệu phiên bản 1 gồm currentQuestionId và answers với optionId/isSubmitted. Giữ lựa chọn nháp, đáp án đã chấm và câu đang xem; nhóm điều hướng được tính lại từ câu đó. Không lưu màn hình tiến độ/kết quả.
- app/quiz/blockchain/[chapterId]/page.tsx: Truyền chapterId vào QuizRunner, giữ key theo chapter để mỗi bài có vòng đời trạng thái riêng. Không sửa giao diện, nội dung hoặc các component hiển thị.
- Chỉ đọc localStorage sau khi component được gắn vào trình duyệt. Cờ restoredKey chỉ bật cùng với dữ liệu đã khôi phục; hiệu ứng lưu bỏ qua trạng thái ban đầu. Hủy tác vụ khôi phục cũ khi React Strict Mode chạy lại hiệu ứng. Làm lại xóa đúng khóa, trở về câu 1/nhóm đầu, xóa đáp án; trạng thái rỗng không tạo lại bản lưu.
- Bỏ qua JSON hỏng, phiên bản không hỗ trợ, đáp án sai kiểu, ID câu/lựa chọn đã bị xóa. Câu đang xem không còn tồn tại thì về câu 1 nhưng vẫn giữ các đáp án hợp lệ. Bắt lỗi localStorage bị chặn hoặc đầy để quiz tiếp tục chạy trong bộ nhớ.
- Đã thử npm run lint và npm run build nhưng môi trường không có npm. Chạy trực tiếp node node_modules/eslint/bin/eslint.js: đạt. node node_modules/typescript/bin/tsc --noEmit --incremental false: đạt. Build Turbopack bị Access is denied khi tạo tiến trình xử lý CSS; node node_modules/next/dist/bin/next build --webpack chạy ngoài sandbox để tải Google Fonts: đạt đầy đủ, mã thoát 0. Không sửa cấu hình build hoặc phông chữ.
- Kiểm tra bằng Node trên mã QuizRunner thực tế đã biên dịch, với mô phỏng vòng đời hook: chặn ghi trước khôi phục kể cả khi lặp hiệu ứng Strict Mode, khôi phục câu 27/nhóm 2, đúng/sai/nháp, khóa đáp án, mở lại component, không lưu showProgress, làm lại không ảnh hưởng khóa khác, dữ liệu lỗi/cũ, storage bị chặn, render không có window. Tất cả đạt. Đây là kiểm tra mô phỏng, chưa kiểm tra trình duyệt thật hoặc đóng/mở trình duyệt trong lượt này.
- Ju kiểm tra: Chấm đúng/sai và chọn nháp rồi tải lại; chọn câu thuộc nhóm sau rồi rời trang/quay lại và đóng/mở trình duyệt; đổi session để kiểm tra độc lập; hoàn thành một bài rồi Làm lại bài và tải lại để thấy câu 1 trống, bài khác giữ nguyên.
- Giới hạn: Dữ liệu chỉ thuộc trình duyệt và địa chỉ web hiện tại; localhost và IP LAN có kho lưu riêng. Không đồng bộ giữa các tab/thiết bị. Nếu storage bị chặn thì chỉ giữ tiến trình trong bộ nhớ. ID còn nguyên nhưng nội dung đổi vẫn giữ lựa chọn, trạng thái đúng/sai tính theo dữ liệu hiện tại.
- Trạng thái: Hoàn thành triển khai, chờ Ju kiểm tra thủ công. Không chuyển sang tính năng tiếp theo.

## 07/10/2026: Hiển thị công thức quiz bằng KaTeX

- Thêm katex 0.16.47, react-katex 3.1.0 và @types/react-katex; package.json/package-lock.json cập nhật bằng npm. Dùng cùng dòng KaTeX mà react-katex phụ thuộc để CSS và bộ dựng công thức khớp nhau.
- components/MathText.tsx: Component nhận text, ưu tiên khối $$...$$, nhận $...$ trên một dòng với nội dung sát dấu mở/đóng và không có chữ số ngay sau dấu đóng. Dấu \$ là dấu đô la thường. Không tự suy luận lệnh LaTeX không có dấu bao. Công thức lỗi dùng renderError trả lại chuỗi gốc bằng React, không tự chèn HTML.
- components/QuizQuestion.tsx: Dùng MathText cho prompt, option.text và explanation. Giữ điều khiển radio/chấm điểm/nguồn. Thêm min-w-0 để nội dung toán không ép rộng phần chứa; đổi đoạn giải thích từ p sang div để chứa được công thức khối.
- app/layout.tsx: Nạp CSS KaTeX toàn cục. app/globals.css: Chỉ thêm CSS vùng công thức khối cuộn ngang, viền focus và văn bản lỗi. Dùng MathML mặc định của KaTeX phục vụ công cụ hỗ trợ đọc.
- app/dev/math/page.tsx: Trang mẫu chỉ mở khi NODE_ENV=development, có đủ năm ví dụ yêu cầu, dấu tiền tệ, lỗi công thức và công thức dài. Không thay câu hỏi thật. tests/math-text.test.mjs: Kiểm tra renderer React/KaTeX thật bằng Node và TypeScript sẵn có, không thêm bộ công cụ kiểm thử.
- Đã kiểm tra: npm run lint đạt; node --test tests/math-text.test.mjs đạt 4 nhóm, gồm năm mẫu toán, tiền tệ/dấu không đóng, công thức lỗi/HTML thô và toàn bộ văn bản quiz hiện có. npm run build gặp lỗi Turbopack tạo tiến trình CSS (Access is denied), npm run build -- --webpack đạt đầy đủ, mã thoát 0. npm được tải vào thư mục tạm vì môi trường không có lệnh npm sẵn; không đổi script build dự án.
- Trình duyệt: Xem trang mẫu thật, công thức phân số/tổng/xác suất/nhiều dòng hiển thị, lỗi giữ nguyên chữ và không có lỗi console. 390x844: clientWidth=scrollWidth=390, khối dài có scrollWidth=474 trong vùng rộng 333; xem ảnh không tràn trang. 1366x768: đo clientWidth=scrollWidth=1366, ảnh chụp desktop bị vùng đen của công cụ nên không coi là kiểm tra hình ảnh desktop hoàn chỉnh. Đã trả viewport về mặc định.
- Không sửa QuizRunner, QuizNavigation, QuizResult, types/quiz.ts hoặc dữ liệu Blockchain. Không kiểm tra lại toàn bộ thao tác lưu/khôi phục qua trình duyệt trong lượt này.
- Hướng dẫn nhập: Dùng String.raw với chuỗi template để giữ nguyên dấu gạch chéo LaTeX; nếu dùng chuỗi thường thì viết hai dấu gạch chéo. Dùng aligned trong $$ để xuống dòng trong công thức. Ví dụ O(\\log n) cũ không có dấu $ vẫn là chữ như trước.
- Tài liệu đối chiếu: https://github.com/talyssonoc/react-katex và https://katex.org/docs/options.html.
- Ju kiểm tra: Mở /dev/math khi chạy dev; thử công thức trong câu hỏi/lựa chọn/giải thích; tải lại một bài đang làm để xác nhận tiến trình còn nguyên. Công thức dài nên đặt trong $$ để có vùng cuộn riêng. Trình phân tích đơn giản không suy đoán mọi trường hợp tiền tệ, nên dùng \$ khi cần dấu đô la chắc chắn.
- Trạng thái: Hoàn thành, chờ Ju phản hồi. Không triển khai tính năng tiếp theo.

## 09/10/2026: Dùng chung đường dẫn cho nhiều môn

- Hoàn thành yêu cầu chuyển kiến trúc: app/subjects/[subjectId]/page.tsx, app/subjects/[subjectId]/[chapterId]/page.tsx và app/quiz/[subjectId]/[chapterId]/page.tsx thay ba trang Blockchain cũ. Kiểm tra subjectId bằng isValidSubject trước khi tra cứu; chỉ tìm chapterId trong môn đã chọn. Bài rỗng hiển thị thông báo và liên kết về đúng môn.
- data/subjects.ts có sẵn của Ju được bổ sung description và satisfies Record<string, Subject>, dùng Chapter có sẵn; khóa đối tượng là ID môn. Giữ SubjectId suy ra từ keyof và Object.hasOwn để loại tên thuộc prototype. app/page.tsx hiển thị SubjectCard từ danh mục chung, giữ bố cục/màu sắc.
- QuizRunner nhận subjectId/chapterId/questions; key ghép môn và bài để trạng thái không lẫn nếu trùng chapterId giữa các môn. Không sửa QuizRunner, QuizQuestion, QuizNavigation, QuizResult, MathText, CSS, kiểu dữ liệu, dependency hoặc nội dung câu hỏi.
- data/database/index.ts và chapter-2.ts đã tồn tại, chưa được Git theo dõi khi bắt đầu. Giữ nguyên: chapter-2, Advanced Internals and Programmability, hiện 1 câu, mô tả This is a test chapter. data/subjects.ts cũng là tệp chưa được Git theo dõi trước task. Khi tự commit cần đưa các tệp này vào để triển khai không thiếu dữ liệu.
- Thêm tests/subjects.test.mjs: 5 nhóm kiểm tra danh mục, liên kết trang chủ/danh sách, mọi trang chi tiết/quiz và props, subject/chapter không hợp lệ, bài rỗng. Dùng Node/TypeScript/React đã có, không thêm thư viện. Viết docs/multi-subject-architecture.md bằng tiếng Việt với ví dụ từ mã thật, thuật ngữ, luồng dữ liệu và hướng dẫn thêm môn/bài.
- Đã chạy: node node_modules/next/dist/bin/next typegen; node node_modules/typescript/bin/tsc --noEmit --incremental false; node node_modules/eslint/bin/eslint.js .; node --test tests/*.test.mjs (9/9 đạt gồm 4 nhóm KaTeX cũ và 5 nhóm mới); node node_modules/next/dist/bin/next build --webpack (đạt, mã thoát 0). npm không có trên PATH, gọi trực tiếp các chương trình cài trong node_modules. Không sửa scripts.
- Lần typecheck/build đầu gặp .next/dev/types còn tham chiếu trang cũ. Xóa riêng thư mục kiểu tự sinh đó sau khi xác minh đường dẫn tuyệt đối nằm trong dự án; typecheck và build chạy lại đạt. Không thay tsconfig để bỏ qua lỗi.
- Kiểm tra HTTP bản production tại localhost:3107: 19 URL hợp lệ trả 200, gồm trang chủ, hai môn, Database chapter-2 và trang chi tiết/quiz của toàn bộ 7 bài Blockchain. 7 URL không hợp lệ trả 404, gồm subject không tồn tại, constructor, chapter thiếu và chapter thuộc môn khác.
- Trình duyệt trên cổng thử riêng: đi trang chủ → Database → chapter-2 → quiz; ban đầu chưa chọn không chấm được; chọn B/chấm đúng/khóa đáp án/tải lại giữ 1/1; kết quả 100%. Blockchain chapter-1: chấm B câu 1 đúng, chuyển câu 2 không giữ lựa chọn cũ; chọn nháp C và tải lại vẫn ở câu 2, giữ 1/25 và bản nháp. Quay lại Database vẫn giữ 1/1. Làm lại lượt thử Database và tải lại về 0/1; Blockchain vẫn giữ câu 2, điểm và bản nháp. Không tác động tiến trình ở localhost:3000 hoặc Vercel.
- Công cụ nhấp chuột có lúc chọn lệch sau khi cuộn ở khung trình duyệt hẹp; xác nhận trạng thái bằng DOM, chuyển sang thao tác bàn phím Enter/Space và kiểm tra được đúng điều khiển. Không sửa giao diện vì hiện tượng này.
- Khóa lưu ju-study-hub:quiz-progress:${subjectId}:${chapterId}, cấu trúc version: 1 và ID Blockchain giữ nguyên qua việc không sửa code lưu và dữ liệu gốc. Không thực hiện chuyển/xóa kho lưu người dùng. Chỉ dùng nút làm lại cho lượt Database do Codex vừa tạo trên cổng thử riêng.
- Giới hạn: Chưa kiểm tra trực tiếp bản đang triển khai trên Vercel hoặc tiến trình lịch sử trong trình duyệt của Ju; chưa kiểm thử toàn bộ đáp án của các bài hoặc mọi kích thước màn hình. Không commit, push hoặc triển khai.
- Ju kiểm tra: mở từng môn từ trang chủ; mở Database chapter-2; chấm/chọn nháp rồi tải lại; mở bài Blockchain đang lưu trước đây để xác nhận tiếp tục đúng câu. Các URL môn/bài không tồn tại phải hiện 404.
- Trạng thái: Hoàn thành refactor và kiểm tra, chờ Ju phản hồi. Bước tiếp theo dự kiến chỉ xử lý phản hồi của Ju, chưa triển khai task khác.

## 09/10/2026: Tích hợp Session 2 môn Database

- Thêm data/database/session-2.ts từ tệp C:/Users/User/Downloads/session-2.ts Ju cung cấp: 88 câu, gồm 25 câu gốc và 63 câu bổ sung, 352 lựa chọn. Giữ nguyên toàn bộ mảng nguồn gồm ID, câu hỏi, đáp án, giải thích và topic. Không kiểm chứng lại kiến thức với tài liệu giảng viên.
- Thêm đối tượng session2 kiểu Chapter, ID session-2. Đổi cấu trúc khi tạo đối tượng: question → prompt; chuỗi lựa chọn → {id, text}; correctAnswer 0/1/2/3 → a/b/c/d. topic vẫn có trong mảng nguồn, chưa hiển thị trên giao diện.
- data/database/index.ts: Nhập session2 và thêm sau chapter2. Giữ nguyên bài chapter-2 hiện có và tiến trình của bài đó. Trang danh sách/chi tiết/quiz dùng kiến trúc chung, không sửa component, CSS hoặc lưu tiến trình.
- Đường dẫn mới: /subjects/database/session-2 và /quiz/database/session-2. Bảng chọn câu hiện có chia thành 1–25, 26–50, 51–75 và 76–88.
- Đã kiểm tra: TypeScript --noEmit --incremental false đạt; ESLint hai tệp dữ liệu đạt; node --test tests/*.test.mjs đạt 9/9, gồm kiểm tra trang/props/liên kết cho bài mới. Kiểm tra độc lập dữ liệu đã chuyển đổi so với JSON nguồn: đủ 88 ID/câu hỏi/giải thích/đáp án, 352 lựa chọn, thứ tự và toàn bộ topic khớp. Không thêm thư viện hoặc bộ kiểm thử chỉ lặp lại phép chuyển đổi.
- Giới hạn: Chưa chạy lại production build hoặc kiểm tra trình duyệt trong lượt nhập dữ liệu này. Không sửa nội dung học, commit, push hoặc triển khai.
- Ju kiểm tra: Vào Database → Session 2; thấy 88 câu. Câu đầu chọn C phải đúng; chuyển câu không giữ lựa chọn cũ. Đến nhóm cuối thấy câu 76–88; chọn nháp rồi tải lại phải giữ tiến trình.
- Trạng thái: Hoàn thành, chờ Ju phản hồi; chưa thực hiện task tiếp theo.

## 09/10/2026: Bản mẫu máy chơi game anime và mèo của Ju

- Phạm vi đã duyệt: bản mẫu riêng trước khi thay giao diện quiz thật. Thêm app/dev/quiz-console/page.tsx, chỉ mở trong môi trường development. Lấy nguyên câu 1, 21 và 25 của chapter-1 để thử câu ngắn/dài, không sửa dữ liệu.
- components/quiz-preview/QuizConsolePreview.tsx: bố cục khung máy cyan/hồng/tím, chọn và chấm 3 câu mẫu, bảng điều hướng, tiến độ, tổng kết và làm lại. Trạng thái chỉ nằm trong bản mẫu, không đọc/ghi localStorage hoặc gọi bộ xử lý của quiz thật.
- components/quiz-preview/StudyCat.tsx: SVG diễn giải lại mèo cam/trắng Ju tự vẽ, có sáu biểu cảm chờ/suy nghĩ/đúng/sai/ăn mừng/hoàn thành; không sửa ảnh gốc. Có nút thử từng biểu cảm; mặc định phản ứng theo câu trả lời.
- components/quiz-preview/QuizConsolePreview.module.css: chuyển động nền chậm, đáp án nảy/nhấn, chuyển câu, phản hồi đúng/sai, tiến độ và mèo. Có nút tắt chuyển động và quy tắc prefers-reduced-motion. Dùng CSS cho bản mẫu, không cài thêm thư viện. Trên desktop thấp, bỏ lời dẫn trang trí để dành chiều cao cho câu hỏi; mobile cuộn an toàn và mở/đóng bảng câu.
- Đã kiểm tra: ESLint phạm vi mới và TypeScript --noEmit --incremental false đạt. Trình duyệt localhost:3000/dev/quiz-console: trước chọn không chấm được; chọn bằng Space, chấm bằng Enter; khóa radio sau chấm, phản hồi đúng/sai, giữ trạng thái qua chọn câu, hoàn thành 3 câu với 2 đúng và tổng kết 2/3, làm lại về 0/3. Mèo đổi suy nghĩ/đúng/sai/hoàn thành.
- Desktop 1366x768: clientWidth=scrollWidth=1351 (có thanh cuộn dọc); câu 21 sau chấm có đáy lựa chọn khoảng y=559 và nút kiểm tra khoảng y=701 tính từ đầu tài liệu, nằm trong chiều cao 768. Đã xem ảnh toàn trang. Mobile 390x844: không tràn ngang cả câu ngắn và câu 21 trước/sau chấm; bảng chọn câu mở được; tắt chuyển động đưa số phần tử có CSS animation về 0, kể cả sau chấm. Đã lưu ảnh kiểm tra ngoài repo.
- Giới hạn: chỉ 3 câu để duyệt thiết kế, chưa đại diện điều hướng 25/88 câu; chưa tích hợp vào quiz thật hoặc kiểm thử lại luồng quiz thật. Chưa giả lập cài đặt giảm chuyển động của hệ điều hành; đã kiểm tra quy tắc CSS và nút tắt trên trang. Chưa chạy production build. Không commit/push/deploy.
- Ju kiểm tra: mở /dev/quiz-console khi chạy dev; chọn B câu mẫu 1 và chấm; thử câu mẫu 2/các biểu cảm mèo; thử tắt chuyển động. Chờ Ju phản hồi màu sắc, độ giống mèo và nhịp chuyển động trước bước tích hợp.

## 09/10/2026: Thiết kế lại mèo đồng hành trong bản mẫu

- Ju duyệt phương án mèo cam đào viền tím, khăn cyan, tay chân rõ và 7 trạng thái. Chỉ sửa components/quiz-preview/StudyCat.tsx, QuizConsolePreview.module.css và phần ánh xạ biểu cảm trong QuizConsolePreview.tsx; giữ nguyên bố cục, kích thước thẻ, nội dung và logic chấm quiz.
- SVG mới tách đầu, thân, từng tay, từng chân, đuôi; tay nằm lớp trước để không mất sau đầu khi giơ lên. Có đế đứng tím, bóng chân và ngôi sao được hai tay ôm ở trạng thái hoàn thành. Tâm xoay đặt trực tiếp trong SVG để hình tĩnh và trình duyệt dùng cùng tư thế.
- Bảy trạng thái: idle/waiting/thinking/correct/wrong/celebrating/completed. Chưa chọn là waiting, chọn nháp là thinking, phản hồi chấm ánh xạ correct/wrong, tổng kết đủ câu là completed; các trạng thái đều thử được qua nút có sẵn. Không thay handlers chọn/chấm/lưu tiến trình. Giữ quy tắc tắt chuyển động và prefers-reduced-motion.
- Kiểm tra: ESLint components/quiz-preview đạt; TypeScript --noEmit --incremental false đạt. Dựng trực tiếp component React thành SVG, dùng sharp có sẵn để xem đủ 7 trạng thái ở 150 px và 58 px; phát hiện và sửa lệch tâm xoay trong bộ dựng ảnh tĩnh. Đã xem bảng ảnh cuối: tay chân tách rõ, không vượt khung. Ảnh tại thư mục visualizations của phiên, không đưa script kiểm tra tạm vào repo.
- Giới hạn: Công cụ trình duyệt chặn đọc tab vì giao thức URL không được phép; không thử vượt chặn. Chưa xác nhận trực tiếp hoạt ảnh, bố cục trong trình duyệt hoặc cài đặt giảm chuyển động hệ thống ở lượt này. Không chạy production build, không cài thư viện, không sửa ảnh gốc hoặc quiz thật.
- Ju kiểm tra: mở /dev/quiz-console khi chạy dev; thử bảy biểu cảm và nút tắt chuyển động; chọn/chấm để xem mèo phản ứng. Chờ Ju phản hồi trước thay đổi tiếp theo.

## 09/10/2026: Sửa lệch tay chân khi mèo chuyển động

- Tái hiện lỗi trực tiếp tại /dev/quiz-console: trạng thái thinking có tay phải nằm ngoài khung SVG. SVG rotate(angle cx cy) đã chứa tâm xoay, trong khi CSS transform-origin tiếp tục áp cùng tâm đó; trình duyệt dịch bộ phận thêm lần nữa. Ảnh SVG tĩnh trước đây không phản ánh lỗi này.
- StudyCat.tsx: tách nhóm định vị khớp translate và nhóm chỉ xoay góc; trả nét vẽ về tọa độ khớp. Bỏ xoay riêng hai chân khi ăn mừng, giữ chúng cùng thân. QuizConsolePreview.module.css: đặt origin 0 0 cho đầu/tay, giữ chuyển góc mượt; giảm biên độ thở và nhảy để đầu nghiêng không chạm mép khung nhỏ.
- Kiểm tra trực tiếp tab HTTP đang hoạt động (tab cũ là trang lỗi kết nối dạng data URL): cả 7 tư thế ổn định có đầu/tay nằm trong SVG, ma trận xoay không còn độ dịch bổ sung; lấy thêm mẫu trong chuyển trạng thái. Xem ảnh trình duyệt ở 1366x768, 1366x900 và 390x844. Sau giảm biên độ, lấy 5 mẫu trạng thái thinking 58 px đều trong khung. Nút tắt chuyển động đưa hoạt ảnh mèo về 0. Đã lưu ảnh chụp trình duyệt cat-fixed-browser.jpg ngoài repo.
- ESLint StudyCat.tsx và TypeScript --noEmit --incremental false đạt. Không sửa handlers quiz, nội dung câu hỏi hoặc bố cục. Chưa kiểm tra trình duyệt khác và chưa chạy production build.
- Ju kiểm tra: tải lại bản mẫu, lần lượt thử Suy nghĩ/Ăn mừng/Hoàn thành và bật/tắt chuyển động; tay cần giữ đúng vai, chân chuyển động cùng thân. Chờ phản hồi trước thay đổi tiếp theo.

## 10/10/2026: Phím tắt cho quiz

- Chỉ sửa components/QuizRunner.tsx và nhật ký này. Không đổi giao diện, dữ liệu, cấu trúc localStorage hoặc các hàm chọn/chấm/chuyển câu hiện có.
- Phím 1/2/3/4 chọn ID a/b/c/d nếu tồn tại và chưa chấm. ArrowLeft/ArrowRight gọi handleNavigate với giới hạn đầu/cuối như hai nút hiện có; vẫn cho phép chuyển câu chưa trả lời. Enter chấm bản nháp, hoặc chuyển tiếp khi câu đã chấm; cuối bài không tự mở kết quả.
- useEffect đăng ký một bộ nghe keydown và gỡ khi component rời trang; useEffectEvent đọc trạng thái mới nhất mà không đăng ký lại sau mỗi lần render. Chỉ bật sau khôi phục tiến trình và khi đang xem câu hỏi. Bỏ qua input (kể cả radio), textarea, select, contenteditable, Ctrl/Alt/Meta/Shift, sự kiện đã xử lý, giữ phím và lúc bộ gõ đang ghép ký tự. Enter trên nút/liên kết giữ hành vi mặc định, tránh chấm và chuyển câu cùng lúc. Chỉ preventDefault khi có hành động hợp lệ.
- Đã chạy đạt: node node_modules/eslint/bin/eslint.js .; node node_modules/typescript/bin/tsc --noEmit --incremental false; node node_modules/next/dist/bin/next build --webpack; node --test tests/*.test.mjs (9/9); git diff --check. npm không có trên PATH nên gọi trực tiếp các công cụ đã cài. Không thêm thư viện.
- Trình duyệt production tại localhost:3110: 2 rồi Enter chấm B câu 1 đúng; Enter tiếp sang câu 2; 3 chọn nháp C rồi tải lại giữ câu 2, bản nháp và điểm câu 1. ArrowLeft trở lại câu 1, thêm ArrowLeft không vượt đầu bài; 4 không thay đáp án đã khóa. ArrowRight trở lại câu 2. Enter trên nút kiểm tra chỉ chấm, không nhảy câu; màn hình tiến độ bỏ qua phím số và ArrowRight.
- Giới hạn: 9 kiểm thử sẵn có không bao phủ phím tắt. Chưa thử trực tiếp mọi tổ hợp phím, bộ gõ, trường nhập liệu, bài có thiếu lựa chọn hoặc cuối bài trên trình duyệt. Các điều kiện này đã được rà soát trong code. Không kiểm tra lại toàn bộ nội dung/đáp án hoặc thiết kế.
- Ju kiểm tra: thử 1–4, Enter hai lần, mũi tên ở đầu/cuối; tải lại câu đang chọn nháp; dùng Tab và Enter trên các nút; kiểm tra phím tắt không tác động màn hình kết quả. Khi radio đang có tiêu điểm, phím mũi tên vẫn theo hành vi radio gốc.
- Trạng thái: Hoàn thành, chờ Ju kiểm tra; không commit/push/deploy. Bước tiếp theo chỉ xử lý phản hồi của Ju.

## 10/10/2026: Sửa tiêu điểm sau khi chọn câu

- Ju báo: bấm câu trong bảng điều hướng rồi chọn bằng phím số thì Enter không chấm; viền tím đậm còn ở nút câu đã bấm khi chuyển câu bằng mũi tên.
- Nguyên nhân: nút điều hướng vẫn giữ tiêu điểm; Enter được nhường cho hành vi nút, còn CSS focus-visible tạo viền tím đậm tại nút cũ dù aria-current đã chuyển đúng.
- QuizRunner.tsx: thêm screenRef, tabIndex=-1 cho vùng Nội dung bài học và chuyển tiêu điểm tới vùng đó trong handleNavigate bằng focus({ preventScroll: true }). Vùng này không thêm vào thứ tự Tab. Áp dụng cả chọn lại cùng câu và điều hướng bằng chuột/bàn phím. Không đổi CSS, hàm chấm/chọn hoặc localStorage.
- Đã đạt: ESLint QuizRunner.tsx, TypeScript --noEmit --incremental false, build --webpack. Trình duyệt production localhost:3111: bấm câu 15 bằng chuột, 2 rồi Enter chấm đúng; ArrowRight sang câu 16, 3 rồi Enter chấm đúng. DOM xác nhận aria-current ở câu 16, focus ở Nội dung bài học và nút câu 15 không còn focus-visible. Kích hoạt nút câu 17 bằng Enter rồi 1/Enter cũng chấm được, không kích hoạt lại nút điều hướng.
- Giới hạn: kiểm tra tập trung vào lỗi tiêu điểm, không chạy lại toàn bộ luồng lưu tiến trình hoặc mọi tổ hợp phím. Máy chủ dev của Ju ở cổng 3000 giữ nguyên; dùng bản production riêng để thử.
- Ju kiểm tra: bấm câu 15 rồi chọn số/Enter; sang câu 16 bằng mũi tên và kiểm tra viền câu hiện tại; dùng Tab/Enter chọn câu rồi tiếp tục chọn/chấm. Chờ phản hồi, không commit/push hoặc triển khai task tiếp theo.

## 10/10/2026: Chế độ ôn câu sai

- Phạm vi: chỉ triển khai Review mistakes theo tệp yêu cầu của Ju. Không sửa nội dung câu hỏi, thêm thư viện, commit, push hoặc deploy.
- lib/mistakes.ts: kho version 1 tại ju-study-hub:mistakes:v1, chỉ lưu { subjectId, chapterId, questionId }. Chống trùng bằng bộ ba ID mã hóa JSON; bỏ qua dữ liệu lỗi/phiên bản lạ. Sai trong bài thường thì thêm; đúng trong bài thường vẫn giữ; đúng trong lượt ôn thì xóa ngay. Khi storage bị chặn/đầy, giữ kho trong bộ nhớ của trang.
- app/review/page.tsx và components/ReviewMistakes.tsx: đọc danh mục thật từ registry; loại mã câu đã mất; lưu danh sách cố định ở ju-study-hub:review-round:v1. Lượt chưa hoàn thành được tiếp tục sau tải lại, kể cả câu đã sửa đúng vẫn nằm ở vị trí cũ. Mở lại lượt đã chấm hết hoặc bấm Lượt ôn mới sẽ lấy kho hiện tại. Câu thêm sau lúc bắt đầu chỉ vào lượt mới. Có trạng thái trống và liên kết chọn môn.
- components/QuizRunner.tsx: dùng lại chọn/chấm/điều hướng/KaTeX và duy nhất bộ nghe phím hiện có. Tiến trình ôn lưu tại ju-study-hub:review-progress:v1; giữ nguyên khóa và cấu trúc version 1 của bài thường. Dùng mã bộ ba cho ID trong lượt ôn để tránh đụng nhau giữa các môn/bài; hiện nguồn môn/bài và liên kết về bài gốc. Không thay nội dung gốc.
- components/MistakeLink.tsx và app/page.tsx: nút Ôn câu sai kèm số lượng ở trang chủ và thanh điều hướng bài thường; bộ đếm cập nhật theo thay đổi trong trang và sự kiện storage giữa các tab. components/QuizResult.tsx: nhãn tiến độ/kết quả và nút bắt đầu lượt ôn tiếp theo phù hợp chế độ, giữ nguyên nhãn bài thường.
- tests/mistakes.test.mjs: 7 kiểm thử mới về chống trùng, tải lại, phân biệt môn/bài, quy tắc xóa, danh sách cố định, dữ liệu lỗi/mã câu đã mất, storage chặn/đầy và giữ nguyên tiến trình thường. Bộ kiểm thử tổng cộng 16/16 đạt. ESLint toàn dự án, TypeScript --noEmit --incremental false và build --webpack đạt; gọi trực tiếp bằng node vì npm không có trên PATH.
- Trình duyệt production riêng localhost:3112: phím số/Enter chấm sai hai câu Blockchain, bộ đếm tăng và giữ sau tải lại; ôn đúng câu đầu, Enter sang câu sau, tải lại vẫn ở câu 2/2 với điểm 1/2. Về bài gốc vẫn ở câu 2 với 2 câu sai và điểm 0; kho còn 1 câu. Ôn sai câu còn lại giữ cho lượt sau; lượt mới chỉ chứa câu đó; sửa đúng rồi bấm lượt mới hiện trạng thái trống.
- Trình duyệt: bài Database 1 câu được làm sai hai lượt vẫn chỉ có 1 mục, làm đúng ở bài thường vẫn giữ mục. Mở lượt ôn gộp Database và Blockchain, mũi tên đổi đúng nguồn môn/bài. Màn hình tiến độ bỏ qua phím số/mũi tên. Không có lỗi/cảnh báo console ở lần kiểm tra này. Đã xem giao diện tại 820x1180; không tràn ngang, đủ lựa chọn/nút ở câu đã kiểm tra. Đây là mô phỏng kích thước iPad, chưa kiểm tra thiết bị thật hoặc mọi câu dài.
- Giới hạn: không nhập hồi tố câu sai từ tiến trình cũ; câu sai được ghi khi chấm từ phiên bản này. Dữ liệu chỉ trên trình duyệt/địa chỉ hiện tại; storage bị chặn hoặc đầy thì không đảm bảo giữ sau tải lại. Mã câu cũ bị loại khi mở trang ôn, nên bộ đếm có thể còn mục cũ trước lần mở đó. Nhiều tab đồng thời ghi vẫn theo cơ chế localStorage, chưa có xử lý hợp nhất giao dịch. Trang ôn nhận toàn bộ danh mục câu để tra cứu, có thể tối ưu nếu ngân hàng câu tăng lớn.
- Ju kiểm tra: làm sai một câu, tải lại và mở Ôn câu sai; sửa đúng và kiểm tra lượt mới không còn câu đó; làm sai khi ôn rồi thoát và quay lại; xác nhận tiến trình bài thường giữ nguyên và thử phím số/Enter/mũi tên trên iPad.
- Trạng thái: hoàn thành, chờ Ju kiểm tra và phản hồi. Bước tiếp theo chỉ xử lý phản hồi trong phạm vi tính năng này.
- Kiểm tra bản dựng cuối: trang tiến độ đã hiện đúng nhãn Tiến độ lượt ôn; đã lưu ảnh review-mistakes-ipad.png ngoài repo. Đã đóng tab và dừng máy chủ kiểm tra riêng; không tác động máy chủ dev của Ju. Ảnh desktop từ công cụ bị cắt theo vùng hiển thị nên không dùng làm bằng chứng bố cục desktop đầy đủ.

## 10/10/2026: Ổn định chế độ ôn câu sai sau kiểm tra

- Ju duyệt giai đoạn 2 để sửa ba lỗi đã xác nhận. Phạm vi chỉ kiểm tra đáp án lưu, phục hồi kho sau lỗi localStorage và bộ đếm theo danh mục hiện tại. Không đổi UI/CSS, phím tắt, nội dung câu hỏi, khóa lưu hoặc cấu trúc version 1; không thêm thư viện, commit/push/deploy.
- lib/quiz-progress.ts mới: chuyển nguyên logic restoreProgress từ QuizRunner thành hàm dùng chung; isProgressComplete kiểm tra hoàn thành từ đáp án đã qua xác minh kiểu dữ liệu và optionId tồn tại trong đúng câu. QuizRunner.tsx dùng hàm đó để khôi phục. ReviewMistakes.tsx dùng cùng cách kiểm tra trước khi bỏ lượt đã hoàn thành. Khi chỉ một câu bị hỏng, giữ snapshot, vị trí, bản nháp và đáp án hợp lệ của các câu còn lại; đáp án hỏng không được tính là đã chấm.
- lib/mistakes.ts: bỏ cờ memoryOnly vĩnh viễn. Giữ dữ liệu đọc được gần nhất cùng các thay đổi thêm/xóa chưa ghi được. readMistakes tiếp tục thử đọc và áp thay đổi đang chờ trong bộ nhớ; không ghi hoặc phát sự kiện lúc đọc. flushMistakes đọc danh sách mới nhất, áp các thay đổi đang chờ, chỉ ghi khi kết quả khác và chỉ xóa hàng chờ sau khi thành công. Nhờ vậy lỗi đọc ban đầu không làm mất câu đã lưu nhưng chưa đọc được; câu vừa sửa đúng không bị phục hồi trở lại sau lỗi ghi. Đây là cơ chế phục hồi cục bộ, không phải bộ đồng bộ giao dịch nhiều tab.
- components/MistakeLink.tsx: dùng resolveMistakes chung với trang ôn để chỉ đếm câu còn trong danh mục. Khi nút được gắn vào trang, khi cửa sổ nhận focus hoặc có sự kiện storage, thử ghi các thay đổi còn chờ rồi cập nhật bộ đếm. Dọn các bộ nghe khi rời trang. Các thao tác chấm và lúc mở trang ôn cũng thử ghi lại.
- data/subjects.ts xuất questionCatalog chỉ chứa bộ ba mã môn/bài/câu. app/page.tsx và app/quiz/[subjectId]/[chapterId]/page.tsx truyền danh mục mã đến MistakeLink qua QuizRunner nếu cần. Không chuyển toàn bộ nội dung ngân hàng câu sang client chỉ để đếm. lib/mistakes.ts cho resolveMistakes dùng được cả danh mục mã và danh mục câu đầy đủ, không lặp quy tắc kiểm tra.
- tests/mistakes.test.mjs bổ sung kiểm thử lỗi ghi tạm thời với thêm/xóa chưa lưu, lỗi đọc ban đầu có dữ liệu chưa thấy, phục hồi thao tác xóa, không ghi lúc đọc/không ghi khi dữ liệu không đổi, bộ đếm bỏ mã đã mất/đổi tên, cập nhật theo storage/focus và dọn bộ nghe. tests/quiz-progress.test.mjs mới kiểm tra dữ liệu hỏng một phần, marker đã chấm thiếu optionId hoặc option không tồn tại, giữ dữ liệu version 1, mã câu cũ và trực tiếp chạy bộ mở lượt ôn để bảo đảm không xóa snapshot/tiến trình hợp lệ.
- Đã đạt: node --test tests/*.test.mjs (27/27, gồm 11 kiểm thử mới); node node_modules/eslint/bin/eslint.js .; node node_modules/typescript/bin/tsc --noEmit --incremental false; node node_modules/next/dist/bin/next build --webpack; git diff --check. Các lỗi storage và dữ liệu hỏng được mô phỏng bằng kiểm thử Node chạy mã thật, không tuyên bố đã tạo lỗi quota/quyền lưu trên trình duyệt thật.
- Trình duyệt production riêng localhost:3115: bài Blockchain chấm sai câu 1, chọn nháp câu 2 rồi tải lại giữ đúng vị trí/lựa chọn/điểm; chấm tiếp và mở lượt ôn hai câu. Ôn đúng câu 1 bằng số 2 và Enter trên nút, chuyển câu và chọn nháp câu 2, tải lại vẫn ở câu 2/2 với điểm 1/2. Về bài gốc vẫn có hai câu sai và điểm 0, kho còn một câu. Quay lại tiếp tục được bản nháp; ôn sai câu 2, màn hình kết quả đạt 1/2 và bỏ qua phím số/mũi tên; lượt mới chỉ có câu còn sai. Ôn đúng hết rồi tải lại hiện trạng thái trống, không có lỗi/cảnh báo console lúc kiểm tra.
- Trình duyệt: bài Database chấm sai, xem kết quả và làm lại đưa điểm/lựa chọn về 0; chấm đúng sau đó vẫn giữ câu trong kho. Bộ đếm trang chủ là 1 và trang ôn có đúng một câu Database. Không kiểm tra lại mọi kích thước màn hình hoặc mọi trường hợp bàn phím/bộ gõ vì UI và bộ xử lý phím không thay đổi.
- Giới hạn còn lại: các thay đổi đang chờ chỉ ở bộ nhớ của trang, có thể mất khi tải lại/đóng trang trước lúc lưu trữ phục hồi. Không có hẹn giờ ghi liên tục; thử lại khi có thao tác, mở trang/nút ôn, focus hoặc sự kiện storage khi bộ đếm đang được gắn. Mỗi lần đọc-ghi localStorage chưa là một giao dịch; nhiều tab cùng ghi vẫn có thể ghi đè nhau, và ROUND_KEY/REVIEW_PROGRESS_KEY vẫn dùng chung cho các tab. Không triển khai cơ chế đồng bộ nhiều tab phức tạp. Bộ đếm phản ánh kho câu còn tồn tại; số câu của snapshot đang làm có thể lớn hơn vì cố ý giữ các câu vừa sửa đúng trong lượt đó.
- Ju kiểm tra: ôn hai câu và tải lại khi câu sau còn là bản nháp; về bài gốc kiểm tra tiến trình không đổi; ôn sai rồi mở lượt mới kiểm tra chỉ còn câu chưa sửa đúng; sửa đúng hết và mở lại kiểm tra trạng thái trống. Trạng thái: hoàn thành, chờ Ju phản hồi; bước tiếp theo chỉ xử lý phản hồi trong tính năng này.

## 10/10/2026: Thiết kế lại trang chủ chọn môn học

- Ju duyệt hướng “Màn hình chọn môn”: phần chọn môn là trọng tâm, Ôn câu sai là lối vào phụ; không thêm StudyCat, khung máy console hay thống kê tiến độ.
- `app/page.tsx`: thay hai khối card cũ bằng header gọn, phần chọn môn và thanh Ôn câu sai. Vẫn render từ `subjects`, truyền `questionCatalog` cho `MistakeLink` và giữ nguyên các route.
- `components/SubjectCard.tsx`, `data/subjects.ts`: toàn bộ card là liên kết với tiêu đề và mô tả; màu nhấn là thuộc tính `accent` của từng môn, hiện Blockchain dùng cyan và Database dùng lavender. Không có nhánh bố cục theo mã môn.
- `components/Home.module.css`: dùng Nunito/Baloo 2 hiện có, màu và viền cùng hệ quiz; thêm hover/press, focus rõ, reduced motion, hai cột ở desktop/iPad và một cột ở mobile.
- Đã kiểm tra: ESLint toàn dự án đạt; TypeScript `--noEmit --incremental false` đạt; production build `--webpack` đạt; `git diff --check` đạt. Trình duyệt trên bản production tại 1366x768, 820x1180 và 390x844: card và Ôn câu sai hiển thị đúng thứ bậc, không tràn ngang. Nhấp Blockchain, Database và Ôn câu sai đều mở đúng nội dung; trạng thái Ôn câu sai (0) dẫn tới trang ôn trống hiện có. Sau chỉnh semantic HTML, đã kiểm tra lại trang chủ trên bản build cuối.
- Giới hạn: kiểm tra viewport mô phỏng trong trình duyệt, chưa thử trên iPad/điện thoại thật. Không sửa logic quiz, storage, thư viện hay trang môn học. Không commit, push hoặc deploy.
- Trạng thái: hoàn thành, chờ Ju xem giao diện và phản hồi; chưa chuyển sang task tiếp theo.

## 10/10/2026: Thiết kế lại trang chọn chapter và vào quiz trực tiếp

- Phạm vi: hoàn thành task chọn chapter theo kiểu level selection, đồng bộ với trang chủ vừa thiết kế. Giữ nguyên thay đổi chưa commit của trang chủ, registry môn học và nhật ký trước lượt này; không đổi dữ liệu câu hỏi, đáp án, logic quiz, storage, KaTeX hoặc Review mistakes.
- `app/subjects/[subjectId]/page.tsx`: vẫn đọc `subjects[subjectId].chapters`, hiển thị mỗi chapter bằng một `Link` bao trọn card và trỏ thẳng tới `/quiz/${subjectId}/${chapter.id}`. Level là số thứ tự hiển thị; tiêu đề và số câu lấy từ dữ liệu thật. Bỏ nút “Xem chapter” và phần mô tả dài trong từng card.
- `components/LevelSelect.module.css`: nền, chữ tím, Baloo 2/Nunito, màu cyan/lavender theo `subject.accent`, viền bo và bóng nổi tương ứng trang chủ. Card một cột, tiêu đề được xuống dòng; có hover/pressed, focus bằng bàn phím và quy tắc reduced motion. Header có đường về chọn môn.
- `components/QuizRunner.tsx`: đổi nhãn tab về danh sách môn từ “Chapters” thành “Chọn chapter”; `href` theo `subjectId` giữ nguyên. Route giới thiệu chapter cũ giữ nguyên, không redirect.
- `tests/subjects.test.mjs`: cập nhật assertion danh sách chapter phải link tới quiz trực tiếp và không link tới trang giới thiệu; test khác tiếp tục kiểm tra route giới thiệu, quiz, ID và dữ liệu gốc.
- Đã kiểm tra: ESLint toàn dự án, TypeScript `--noEmit --incremental false`, 27/27 test và production build `--webpack` đều đạt. Trình duyệt production riêng cổng 3120: Blockchain và Database vào quiz trực tiếp; Enter trên card Blockchain hoạt động; tab quiz quay lại đúng danh sách; URL giới thiệu Database vẫn mở và có liên kết bắt đầu quiz. Tạo một câu sai Database trên origin thử nghiệm, mở Ôn câu sai rồi “Về bài gốc” đến đúng quiz với tiến trình cũ còn nguyên. Xem bố cục ở 1366x768, 820x1180, 390x844 và 320x720; không thấy tràn ngang; focus bàn phím hiện viền rõ.
- Giới hạn: kích thước màn hình được mô phỏng trong trình duyệt, chưa thử trên thiết bị thật; không kiểm tra lại toàn bộ hành vi quiz và mọi tổ hợp phím vì logic đó không thay đổi. Không commit, push hoặc deploy.
- Trạng thái: hoàn thành, chờ Ju xem giao diện và phản hồi. Bước tiếp theo chỉ xử lý phản hồi của Ju.

## 10/10/2026: Bookmark questions, Task 2 data layer

- Phạm vi: chỉ thêm kho bookmark và unit tests. Không sửa QuizRunner, giao diện, routing, dữ liệu câu hỏi, quiz progress hoặc Mistakes Review.
- `lib/bookmarks.ts`: lưu `{ version: 1, items: [{ subjectId, chapterId, questionId }] }` tại `ju-study-hub:bookmarks:v1`; đọc, thêm, xóa, kiểm tra bookmark bằng bộ ba ID, chống trùng và bỏ qua dữ liệu lỗi. Không đối chiếu dataset khi đọc, nên ID câu đã xóa vẫn được giữ. Có bộ nhớ tạm cho thao tác khi localStorage lỗi; `flushBookmarks` thử ghi lại khi storage phục hồi. SSR trả danh sách trống và không chạm browser API.
- `tests/bookmarks.test.mjs`: kiểm tra thao tác, reload, chống trùng, phân biệt môn/chapter, dữ liệu lỗi, ID không còn trong dataset, độc lập với hai kho cũ, storage bị chặn/đầy và SSR.
- Đã kiểm tra: `node --test tests/*.test.mjs` đạt 34/34; ESLint toàn dự án, TypeScript `--noEmit --incremental false`, production build `--webpack` và `git diff --check` đạt. Chưa kiểm tra giao diện vì Task 2 chưa tích hợp UI.
- Trạng thái: hoàn thành Task 2, chờ Ju review. Task 3 dự kiến dùng các hàm này để đọc trạng thái và bật/tắt bookmark trong quiz, chưa thực hiện.

## 10/10/2026: Bookmark questions, Task 3 nút trong quiz

- Phạm vi: thêm nút bookmark vào hàng `Câu x / y` của QuizRunner cho quiz thường và Ôn câu sai. Không tạo trang danh sách, đổi route, sửa chấm điểm/điều hướng/KaTeX hoặc sửa dữ liệu câu hỏi.
- `components/QuizRunner.tsx`: lấy bộ ba ID gốc từ `reviewItems[currentIndex]` khi ôn câu sai; bài thường dùng subject/chapter và `question.id`. Khôi phục bookmark trong effect sau mount, đồng bộ khi đổi câu, focus hoặc storage event; chỉ giữ trạng thái của câu hiện tại trong React state. Toggle gọi data layer, không tự đọc/ghi localStorage trong render và không đưa bookmark vào tiến độ quiz.
- `components/BookmarkButton.tsx`, `components/QuizConsole.module.css`: button có SVG outline/filled, nhãn hành động, `aria-pressed`, trạng thái đang tải/tạm, hover/active/focus rõ; kích thước nút cố định 120×34 px trong hàng thông tin câu hỏi. `lib/bookmarks.ts` thêm `isBookmarkPending` để không gọi thao tác chưa ghi được là đã lưu bền vững.
- `tests/bookmark-button.test.mjs`, `tests/bookmarks.test.mjs`: kiểm tra markup, aria, icon, trạng thái ghi lỗi và pending được xóa sau khi storage phục hồi. Toàn bộ 36/36 test đạt; ESLint toàn dự án, TypeScript `--noEmit --incremental false`, build production `--webpack` đạt.
- Trình duyệt production riêng localhost:3126: lưu câu chưa trả lời, chấm đúng rồi bỏ/lưu lại, chấm sai rồi lưu, chuyển câu/quay lại/tải lại; trạng thái bookmark và điểm không đổi ngoài thao tác tương ứng. Enter/Space trên nút chỉ toggle bookmark. Trong Ôn câu sai, câu sai đã lưu hiện đúng trạng thái; bỏ lưu tại đó khiến câu gốc chưa lưu, tiến độ bài thường vẫn 2/25 và đúng 1. Bookmark Database ở chapter khác giữ sau tải lại. Đã xem full-page ở 1366×768, 820×1180, 390×844; không thấy tràn ngang do nút mới. Chưa mô phỏng lỗi localStorage trên trình duyệt thật; unit tests có mô phỏng đọc/ghi bị chặn.
- Trạng thái: hoàn thành Task 3, chờ Ju review giao diện. Chưa thực hiện Task 4, commit, push hoặc deploy.

## 10/10/2026: Bookmark questions, Task 4 trang câu đã lưu

- Phạm vi: tạo `/bookmarks` và lối vào từ trang chủ; giữ nguyên QuizRunner, các route quiz/chapter/Ôn câu sai, logic chấm và dữ liệu câu hỏi. Card chưa mở quiz vì Task 5 mới xử lý `questionId` trên URL.
- `app/bookmarks/page.tsx`: lấy registry thật, chỉ truyền ID, tên môn/chapter và prompt xuống client, không truyền đáp án. `lib/bookmark-catalog.ts`: ghép bookmark theo bộ ba ID, rút gọn prompt, giữ mục ID đã mất dưới dạng không điều hướng, lọc theo môn/chapter và chuẩn bị URL `?questionId=` cho Task 5.
- `components/BookmarkedQuestions.tsx` và CSS module: đọc bookmark sau mount; hiển thị tổng số, bộ lọc cập nhật ngay, card tĩnh với nút Bỏ lưu, empty state khi chưa có dữ liệu/không có kết quả lọc, và thông báo khi localStorage không đọc/ghi được. Không tự xóa bookmark không còn trong registry. `lib/bookmarks.ts` thêm hàm báo trạng thái storage để UI không gọi thay đổi tạm là đã lưu bền vững.
- `app/page.tsx`, `components/Home.module.css`: thêm lối vào Câu đã lưu trong khu Ôn tập nhanh cùng Ôn câu sai, không sửa quiz UI. `tests/bookmark-catalog.test.mjs`, `tests/bookmarked-questions.test.mjs`, `tests/subjects.test.mjs`, `tests/bookmarks.test.mjs` kiểm tra ghép/lọc, danh sách nhiều môn, empty states, bỏ lưu, ID đã mất, dữ liệu truyền xuống client và độc lập tiến độ.
- Đã kiểm tra: `node --test tests/*.test.mjs` đạt 42/42; ESLint toàn dự án, TypeScript `--noEmit --incremental false`, build production `--webpack` đạt. Trình duyệt production riêng localhost:3127: trang chủ dẫn tới `/bookmarks`; trạng thái trống; lưu Blockchain và Database hiện 2 card/tổng 2; lọc Blockchain còn 1, chọn session không có bookmark hiện empty state; chọn chapter có bookmark hiện đúng câu; bỏ Database cập nhật 2→1 và giữ sau reload. Đã thêm lại Database để Ju review hai môn. Xem full-page tại 1366×768, 820×1180, 390×844; không thấy tràn ngang. Chưa thử storage bị chặn trên trình duyệt thật; unit tests mô phỏng trạng thái đó.
- Trạng thái: hoàn thành Task 4, chờ Ju review. Chưa thực hiện Task 5, commit, push hoặc deploy.

## 10/10/2026: Bookmark questions, Task 5 deep link và tích hợp cuối

- Phạm vi: quiz nhận `?questionId=` theo ID gốc; card bookmark hợp lệ mở đúng câu. Giữ nguyên cấu trúc progress, logic chấm, thứ tự câu hỏi và Mistakes Review. Không thêm route hoặc thay đổi dữ liệu câu hỏi.
- `app/quiz/[subjectId]/[chapterId]/page.tsx`, `lib/quiz-progress.ts`, `components/QuizRunner.tsx`: truyền query vào runner; sau khi đọc progress, chọn câu theo ID hợp lệ hoặc vị trí đã lưu, đồng thời giữ nguyên `answers`. `restoredKey` tiếp tục chặn ghi trước khôi phục. Khi người dùng tự chuyển câu, xóa `questionId` bằng `history.replaceState` và giữ dấu ID đã áp dụng để effect không bật lại query cũ.
- `components/BookmarkedQuestions.tsx` và CSS: link phủ card hợp lệ với nhãn “Mở câu hỏi”, nút “Bỏ lưu” ở lớp tương tác riêng; card ID đã mất vẫn không điều hướng. Thu gọn padding/khoảng cách và bổ sung hover/focus rõ. `app/page.tsx` đổi câu mô tả thanh Ôn tập nhanh theo yêu cầu.
- Test thêm cho chọn ID/fallback sau restore, route truyền query, link của card và việc bỏ lưu độc lập. 44/44 unit tests, ESLint, TypeScript check và production build Webpack đạt. Trình duyệt production cổng 3128: quiz thường không query khôi phục câu 3; card q2 mở đúng câu 2 với progress 1/25 và đúng 1; reload vẫn ở câu 2; chuyển sang câu 3 xóa query và không quay lại câu 2; URL sai về vị trí lưu; back/forward từ card hoạt động; câu 1 đã chấm đúng vẫn giữ lựa chọn khóa và giải thích; bỏ lưu không điều hướng. Kiểm tra trực quan desktop và iPad sau build cuối.
- Trạng thái: hoàn thành Task 5, chờ Ju review trước production. Không commit, push hoặc deploy.

## 11/10/2026: Bookmark questions, Task 6 kiểm thử cuối

- Phạm vi: kiểm thử lại toàn bộ tính năng bookmark trên code hiện tại và hồi quy quiz/Mistakes Review. `git status` sạch trước task này, khác mô tả "chưa commit" trong yêu cầu. Chỉ cập nhật nhật ký kiểm thử, không đổi logic hoặc thiết kế.
- Tự động: `node --test tests/*.test.mjs` đạt 44/44; ESLint toàn dự án, `tsc --noEmit --incremental false`, `next build --webpack` và `git diff --check` đều đạt. Các test sẵn có kiểm tra dữ liệu sai định dạng, trùng lặp, ID đã mất, storage bị chặn/đầy, SSR, ghép registry, lọc, URL và khôi phục progress. Không thấy khoảng trống logic cần thêm test trong task này.
- Browser production tại origin thử nghiệm `localhost:3130`, không dùng hoặc xóa dữ liệu ở `localhost:3000`: A đạt với câu chưa trả lời, đúng, sai (lưu, đổi câu, reload, bỏ lưu, reload); B đạt với 2 Blockchain + 2 Database, lọc môn/chapter, bỏ một mục và reload còn 3; C đạt với link ID gốc, reload deep link, chuyển câu xóa query, reload giữ câu mới, Back/Forward, URL sai và URL không query; D đạt với progress Blockchain 2/25 đúng 1 và hai đáp án đúng/sai giữ nguyên khi mở/bỏ bookmark; E đạt với bookmark từ Ôn câu sai trỏ tới câu gốc và bỏ bookmark không xóa câu khỏi Review.
- F: browser đạt với localStorage trống, toggle liên tiếp, chuyển nhanh nhiều câu, reload deep link và empty state bộ lọc. JSON lỗi, bookmark trùng trong storage, ID đã xóa khỏi dataset và localStorage không khả dụng chỉ kiểm tra bằng unit tests; browser automation cho thao tác UI và đọc DOM, không có cách an toàn để seed các trạng thái lỗi đó qua UI hiện tại.
- UI/accessibility: ở 1440×900, 1180×820, 820×1180 và 390×844, `scrollWidth` không vượt `clientWidth` trên quiz và `/bookmarks`; ảnh chụp cho thấy card và filter rõ, không bị che. Bookmark button giữ 120×34 px và cùng vị trí trước/sau toggle; `aria-pressed`, nhãn hành động và focus-visible đúng. Tab tới Bỏ lưu, Enter mở card, Space bỏ lưu không điều hướng; Enter/Space trên bookmark không kích hoạt shortcut quiz. iPad là viewport mô phỏng, chưa thử thiết bị thật.
- Hồi quy: chọn môn/chapter, route quiz không query, điều hướng câu và nhóm 26–50/88, chọn/chấm đáp án, điểm và khôi phục tiến độ, Ôn câu sai, shortcut chọn đáp án và ArrowRight, FX On/Off, KaTeX trong quiz production (4 công thức có MathML) đều đạt. `/dev/math` trả 404 ở production theo điều kiện `NODE_ENV`, vì vậy kiểm tra KaTeX trên câu thật của Session 3.
- Lỗi và sửa: không phát hiện bug trong phạm vi kiểm thử, không sửa code và không thêm test. Kết luận: Ready to deploy sau khi Ju review và nghiệm thu trên thiết bị thật nếu cần. Rủi ro còn lại là các edge case storage chưa mô phỏng trong browser và viewport iPad chưa phải thiết bị vật lý. Không commit, push hoặc deploy.

## 11/10/2026: Lọc ôn câu sai theo môn và chapter

- `/review` có màn chọn phạm vi từ registry, đếm câu sai hợp lệ, phân biệt kho trống và bộ lọc trống. Đổi môn reset chapter; thay bộ lọc không tạo hoặc xóa lượt ôn.
- `lib/review-round.ts` lọc và lưu snapshot theo bộ ba ID cùng phạm vi trong ROUND_KEY version 1. Lượt cũ thiếu `scope` được hiểu là tất cả môn; ID môn/chapter và câu hỏi đã mất được kiểm tra với registry. `REVIEW_PROGRESS_KEY` giữ schema cũ.
- `ReviewMistakes` tiếp tục lượt dở, chỉ thay snapshot và progress khi bấm bắt đầu lượt mới sau xác nhận. `QuizRunner` hiển thị phạm vi, giữ progress trong bộ nhớ khi localStorage lỗi, và tạo lượt tiếp theo từ câu còn sai cùng phạm vi. Không đổi kho bookmark, quiz thường hoặc nội dung học.
- Kiểm tra: 48/48 test, ESLint, TypeScript, production build Webpack, `git diff --check`. Browser production trên origin riêng `localhost:3131`: dữ liệu thử gồm Blockchain và hai chapter Database; đếm 3/2/1, reload giữ nháp, đổi bộ lọc rồi tiếp tục giữ lượt cũ, trả lời đúng vẫn xem lại được và hết phạm vi không lấy câu môn khác. Ở viewport 671 px, sửa và xác nhận không còn tràn ngang. Chưa thử thiết bị iPad thật hoặc mô phỏng localStorage bị chặn trong trình duyệt; kho mistakes có unit test cho storage bị chặn.
- Trạng thái: hoàn thành, chờ Ju review. Không commit, push hoặc deploy.
## 11/10/2026: Tiến độ trên card Level

- Card Level hiển thị trạng thái đọc từ progress quiz thường theo đúng môn/chapter, thanh tiến độ theo số đáp án hợp lệ đã chấm; nháp hiện 0/N, chapter rỗng và storage lỗi có thông báo riêng. Trang chọn chapter vẫn là Server Component; chỉ ID câu và option được truyền xuống client. Không đổi schema, route hay nội dung học.
- `lib/quiz-progress.ts` dùng chung khóa và quy tắc khôi phục với QuizRunner; `LevelProgress` đọc sau mount và làm mới khi focus, pageshow hoặc storage event. Không ghi/xóa storage. CSS chỉ bổ sung dòng trạng thái và thanh mảnh trong card.
- Kiểm tra: 52/52 test, ESLint, TypeScript, production build Webpack và `git diff --check` đạt. Browser production trên origin riêng `localhost:3132`: nháp 0/25, chấm câu đầu 1/25, reload giữ tiến độ, mở lại quiz khôi phục đáp án; viewport iPad 820 px không tràn ngang. Chưa kiểm tra thủ công hoàn thành toàn bộ, làm lại, storage bị chặn, storage event từ tab khác hoặc Back cache trên browser; các quy tắc dữ liệu hỏng/storage bị chặn được kiểm tra bằng unit test.
- Trạng thái: chờ Ju review. Không commit, push hoặc deploy.

## 12/10/2026: Audit repository và dọn mục chắc chắn không dùng, Task 1

- Trước khi sửa: Git sạch trên `master`; 52/52 test đạt. Registry có 9 chapter/session, tổng 742 câu: Blockchain 25, 151, 181, 65, 83, 68, 80; Database 1, 88. Đã lưu ID đầu/cuối và SHA-256 của từng mảng câu để đối chiếu; số câu và hash sau dọn giữ nguyên.
- Đã kiểm tra toàn bộ `app`, `components`, `data`, `lib`, `types`, `public`, `tests`, `docs`, cấu hình, package và lockfile. TypeScript với `--noUnusedLocals --noUnusedParameters` không báo symbol thừa; chưa thấy dependency khai báo nào chắc chắn không dùng.
- A, đã dọn: `components/QuizNotebook.module.css` không có import; năm SVG mặc định `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` không có tham chiếu trong source hoặc nội dung được phục vụ; sáu class không có consumer trong `QuizConsole.module.css` (`companionTitle`, `catHalo`, `speech`, `catCredit`, `legend`, `hint`). Không sửa component, route, dữ liệu quiz hay key/schema localStorage.
- B, để khảo sát riêng: `README.md` vẫn là nội dung scaffold và mô tả Geist sai với font hiện tại. Các module lưu trữ có một số thao tác tương tự nhưng khác khóa và hợp đồng khôi phục; chưa có cơ sở để gộp an toàn.
- C, giữ: `/dev/math` và `/dev/quiz-console` là route thử nghiệm có consumer theo quy ước Next.js và tự trả 404 ngoài development; `JournalAsset.tsx` cùng `docs/journal-assets.svg` là tài sản/tài liệu đã tạo; `data/database/chapter-2.ts` tuy mô tả là test chapter nhưng đang được registry phục vụ; hai PDF Session 4 được dữ liệu gọi trực tiếp bằng URL `/references/...`. Giữ toàn bộ nguồn câu hỏi và tài liệu lịch sử.
- Hai thư mục rỗng cục bộ `app/quiz/blockchain/[chapterId]` và `app/subjects/blockchain/[chapterId]` không chứa file; để nguyên vì Git không theo dõi thư mục rỗng. Không đụng các thư mục sinh tự động `node_modules` và `.next`.
- Sau dọn: 52/52 test, ESLint, TypeScript (kể cả kiểm tra unused symbols), production build Webpack và `git diff --check` đạt. Build trong sandbox bị chặn khi Windows `realpath` thư mục dự án (`Access is denied`); chạy cùng lệnh ngoài sandbox thì thành công. Chưa kiểm tra giao diện bằng browser vì không đổi phần được render; Ju có thể mở trang chủ, một quiz, Bookmark và Ôn câu sai để xác nhận nhanh.
- Trạng thái: hoàn thành Task 1, chờ Ju review. Chưa thực hiện chuẩn hóa dữ liệu (Task 2), audit nguồn (Task 3), commit, push hoặc deploy.

## 12/10/2026: Chuẩn hóa định dạng dữ liệu quiz, Task 2

- Phạm vi: 9 file dataset trong `data/blockchain/` và `data/database/`, cùng định dạng `data/subjects.ts`; thêm `tests/quiz-data.test.mjs`. Không sửa `types/quiz.ts`, component, route, storage hoặc nội dung học.
- Trước khi sửa: 52/52 test; registry có 742 câu trong 9 chapter/session. Snapshot toàn bộ subject/chapter/question và 88 câu dữ liệu thô Database có SHA-256 `6ab2bba7dcfb7c178de42a258fe56b858754b651263e604289971b4d8dd3c3a9`.
- Định dạng sau sửa: thụt đầu dòng 2 dấu cách, object key hợp lệ không đặt trong dấu nháy, chuỗi nháy kép, dấu phẩy cuối ở object/array nhiều dòng, `options` của câu hỏi chuẩn dùng cùng một layout. `data/database/session-2.ts` tiếp tục giữ cấu trúc thô `question`, `correctAnswer`, `topic`; adapter vẫn ánh xạ sang `Question` chuẩn. Không tìm thấy thuộc tính dư thật sự trong câu hỏi đã chuẩn hóa. Giữ nguyên `revision`, ID, thứ tự, đáp án, giải thích, nguồn và metadata `topic`.
- Script định dạng một lần dùng TypeScript sẵn có đã kiểm tra bản sinh trong bộ nhớ trước khi ghi; so sánh snapshot sau ghi cho cùng SHA-256 và 742 câu. Script/snapshot tạm đã xóa. Kiểm tra AST: 0 key đặt trong dấu nháy, 0 chuỗi nháy đơn, 0 literal nhiều dòng thiếu dấu phẩy cuối, 0 dòng có mức thụt lẻ trong 9 dataset.
- Test mới kiểm tra trường bắt buộc, trường không hỗ trợ trong `Question`, ID câu/đáp án trùng, `correctOptionId`, chuỗi hoặc mảng rỗng, số lượng/thứ tự ID và revision theo baseline; đồng thời kiểm tra metadata thô và kết quả adapter Database.
- Sau sửa: 55/55 test, ESLint, TypeScript `--noEmit --incremental false`, production build Webpack và `git diff --check` đạt. Build chạy ngoài sandbox do sandbox Windows chặn `realpath` workspace. Chưa xem browser vì giá trị dữ liệu thực thi và UI không đổi.
- Trạng thái: hoàn thành Task 2, chờ Ju review. Chưa thực hiện audit nguồn (Task 3), commit, push hoặc deploy.

## 12/10/2026: Đồng bộ cấu trúc Database chapter-2 và Session 2

- Ju xác nhận "Session 1" trong yêu cầu là `data/database/chapter-2.ts`. File này đã dùng trực tiếp `Chapter`/`Question`, nên giữ nguyên file, ID `chapter-2`, một câu và route cũ. Trước khi sửa, Session 2 còn mảng thô `question`, chuỗi `options`, chỉ số `correctAnswer` và adapter `.map()`; `topic` chỉ nằm ở mảng thô, không được UI hay logic quiz dùng.
- `types/quiz.ts`: thêm `topic?: string` vào `Question` để giữ metadata có sẵn trong cùng schema, không bắt các chapter khác thêm trường này. `data/database/session-2.ts`: viết trực tiếp 88 câu dưới dạng `Question` với ID option a–d và `correctOptionId` cũ; chuyển nguyên 88 giá trị `topic` vào từng câu, bỏ mảng thô, export mặc định của mảng đó và adapter không còn cần thiết. Không đổi registry, component, route, key/schema localStorage hoặc `revision`.
- Trước khi ghi, script tạm so sánh mảng chuẩn hiện hành với mảng thô theo ID, prompt, 352 option theo thứ tự, 88 đáp án, explanation và topic. Sau ghi, đối chiếu cả `chapter-2` lẫn Session 2 với baseline: 88 câu, 352 option, 88 đáp án và topic trùng hoàn toàn; SHA-256 của 88 câu đã gắn `topic` là `e896a8e19cea345eef5ea3ab3be2f9dda2e1ee11b9336fa0db012505218f72cf`. Script và snapshot tạm đã xóa.
- `tests/quiz-data.test.mjs`: cho phép `topic` tùy chọn, khóa hash nội dung của hai chapter Database, xác nhận Session 2 không còn mảng thô; fixture phiên bản 1 kiểm tra progress, bookmark và review cũ vẫn đọc được theo các ID thật của hai chapter. Dữ liệu storage chỉ tham chiếu subject/chapter/question ID và option ID, nên metadata mới không đổi định dạng đã lưu.
- Trước sửa 55/55 test; sau sửa 56/56 test, ESLint, TypeScript `--noEmit --incremental false`, production build Webpack và `git diff --check` đạt. Build chạy ngoài sandbox do sandbox Windows chặn `realpath` workspace. Chưa kiểm tra browser trực tiếp; test và đối chiếu dữ liệu thực thi đã kiểm tra các luồng bị ảnh hưởng.
- Trạng thái: hoàn thành task đồng bộ Database, chờ Ju review. Chưa thực hiện audit nguồn tham khảo (Task 3), commit, push hoặc deploy.

## 12/10/2026: Audit nguồn tham khảo, Task 3

- Thêm `docs/source-audit.md` với bảng đủ 742 câu và cập nhật nhật ký này. Phân loại: 186 câu có URL ngoài (56 URL duy nhất đã mở), 171 câu trỏ tới hai PDF Session 4 hiện có, 296 câu Session 5–8 dùng trích dẫn văn bản (166 giá trị khác nhau), 89 câu Database không có `source`; không có URL file cục bộ thiếu hoặc URL sai định dạng.
- `QuizQuestion.tsx` đưa mọi chuỗi `source` có giá trị vào `href`; chuỗi `Session 7, slide 6` được browser hiểu là route tương đối không tồn tại. Cần sửa hiển thị trích dẫn thành văn bản trước khi nhập thêm PDF. Chưa đổi UI trong lượt audit này.
- Hai PDF Session 4 có 45 và 3 trang; toàn bộ 171 fragment `#page=N` nằm trong phạm vi trang. Tìm thấy worksheet Lab 5 (6 trang) và Lab 8 (2 trang) ở Downloads, chưa có trong `public/references/`; chưa thấy slide Session 5–8 hoặc Lab 6–7 ở repository, Downloads, Documents, Desktop. Không sao chép hoặc tự tạo tài liệu. Báo cáo tách rõ đề xuất code và việc Ju cung cấp PDF.
- Unit test ban đầu lộ lỗi từ Task 2: formatter đã đổi nhầm `revision` của Session 5 (2 → 1) và Session 6–8 (0 → 1), trái yêu cầu giữ revision. Khôi phục bốn giá trị trong `data/blockchain/session-5.ts` đến `session-8.ts` theo `HEAD`; không sửa câu hỏi, source, ID hoặc localStorage. Sau sửa, 56/56 unit tests, ESLint, TypeScript `--noEmit --incremental false` và production build Webpack đều đạt. Build trong sandbox lỗi quyền Windows khi canonicalize project; chạy lại cùng lệnh ngoài sandbox thành công.
- Kiểm tra: đối chiếu bảng với registry hiện hành theo số câu và ID, kiểm tra file/trang PDF bằng `pdfinfo`, đọc trang worksheet bằng `pypdf`, mở 56 URL ngoài qua công cụ web, kiểm tra URL tương đối bằng `new URL`. Chưa kiểm chứng nội dung học thuật của từng nguồn hay fragment HTML ngoài. Trạng thái: hoàn thành audit, chờ Ju review trước mọi migration. Không commit, push hoặc deploy.

## 13/10/2026: Thêm Database Session 1 và PDF nguồn

- `data/database/session-1.ts`: chuyển 80 câu từ file Ju cung cấp sang `Chapter`/`Question` trực tiếp, không giữ mảng thô và adapter `.map()`. Format 2 dấu cách, key không đặt trong dấu nháy, chuỗi nháy kép, dấu phẩy cuối và `options` nhiều dòng như Session 2. Giữ đúng ID, thứ tự, 320 lựa chọn, 80 đáp án, explanation, topic, difficulty và 127 bản ghi nguồn. Hash SHA-256 của toàn bộ nội dung và metadata được bảo toàn là `ae4925ad37cdb9ae61177d8265ded78fd1f5e307fbe7811066c88e921b5366cf`.
- `public/references/database-session-1-slides.pdf`: sao chép nguyên vẹn `AdvanceDB_1.pdf` (30 trang), SHA-256 `488271568984f72c43291658c77345e22ba98f3842bc4251d419a756451e38b7`. Mỗi câu có `source` đến trang PDF của lecture đầu tiên; `sources` vẫn giữ đầy đủ trang, số slide, tiêu đề slide và URL tài liệu PostgreSQL bổ sung. Chưa thay nguồn của các session khác; các nguồn phụ trong `sources` chưa hiện thành nhiều link trên UI.
- `types/quiz.ts`: thêm metadata `difficulty` và `sources` tùy chọn cùng kiểu nguồn lecture/documentation để không mất dữ liệu Ju gửi. `data/database/index.ts`: thêm Session 1 vào đầu danh sách, vẫn giữ `chapter-2` và Session 2 cùng ID/route cũ. `tests/quiz-data.test.mjs`, `tests/subjects.test.mjs`: khóa số câu, thứ tự ID, hash nội dung, mapping trang PDF, schema và sự hiện diện của chapter cũ. `docs/source-audit.md`: ghi rõ bảng 742 câu là snapshot trước khi thêm Session 1.
- Kiểm tra: 57/57 unit tests, ESLint, TypeScript `--noEmit --incremental false`, production build Webpack và HTTP production ở origin thử `localhost:3133`: quiz trả 200, chứa tiêu đề/câu đầu; PDF trả 200, `application/pdf`, 591311 byte. Chưa kiểm tra trực tiếp thao tác chọn/chấm và bấm link trong browser. Không commit, push hoặc deploy; chờ Ju review.

## 13/10/2026: Documentation and test baseline, Task 1

- Đọc checkout hiện tại, `AGENTS.md`, README, package/lockfile, registry, kiểu quiz, các module `lib/`, `tests/`, route và `QuizRunner`. Git sạch trước task. Viết lại tài liệu làm việc, README và kiến trúc nhiều môn theo code; giữ quy tắc một task mỗi lượt. Thêm script `npm test` gọi Node test runner có sẵn; không thêm dependency hay đổi logic/UI.
- `npm test`: 51/57 đạt, 6 lỗi. Commit `4f8bd82` trước task đã bỏ `data/database/chapter-2.ts` khỏi registry, rút Session 1 từ 80 xuống 58 câu và tăng `revision` từ 1 lên 2, trong khi `tests/quiz-data.test.mjs` và `tests/subjects.test.mjs` vẫn giữ baseline cũ: đòi `chapter-2`, tổng 822 thay vì 799 câu và hash Session 1 cũ. Đây là sai lệch cần làm rõ trước khi sửa test hoặc khôi phục dữ liệu; các bookmark/progress cũ trỏ tới chapter bị bỏ sẽ không mở được câu gốc qua registry hiện tại.
- `npm run lint` và `node node_modules/typescript/bin/tsc --noEmit --incremental false` đạt. Production build Webpack trong sandbox lỗi quyền `realpath` trên Windows; chạy lại cùng lệnh ngoài sandbox đạt. `git diff --check` đạt. Chưa kiểm tra browser vì task chỉ sửa tài liệu/script.
- Review nhanh: các dependency khai báo có consumer trong source/test hoặc cấu hình, chưa thấy dependency chắc chắn thừa; không thấy file tạm có tracking. `tsconfig.tsbuildinfo` là file sinh tự động đã ignore. `app/layout.tsx` vẫn chứa metadata mặc định `Create Next App`, ưu tiên thấp, chưa sửa vì ngoài phạm vi.
- Trạng thái: chờ Ju review. Task kế tiếp đề xuất: xử lý sai lệch dữ liệu/test Database thành một task nhỏ riêng trước khi coi baseline là xanh; sau đó mới tách quản lý tiến độ khỏi `QuizRunner`. Không commit, push hoặc deploy.

### 13/10/2026: Ju xác nhận dữ liệu Database và cập nhật baseline

- Ju xác nhận việc bỏ chapter thử `database/chapter-2` và rút Session 1 từ 80 xuống 58 câu là chủ đích. Không khôi phục dữ liệu hoặc sửa logic ứng dụng.
- Cập nhật `tests/quiz-data.test.mjs` theo 58 câu, `revision: 2`, thứ tự ID, hash nội dung và 91 bản ghi nguồn của Session 1; tổng registry 799 câu. Test cho chapter đã bỏ nay kiểm tra bookmark cũ vẫn còn nhưng không tạo link, tiến độ cũ không được tính vào Session 2, còn tham chiếu Session 2 hợp lệ vẫn hoạt động. `tests/subjects.test.mjs` xác nhận registry Database chỉ có Session 1/2 và route chapter thử trả 404.
- `npm test` đạt 57/57; ESLint, TypeScript `--noEmit --incremental false` và `git diff --check` đạt. Production build Webpack đã đạt trong lượt Task 1 trước đó; sau xác nhận này chỉ sửa test/tài liệu, không đổi mã ứng dụng nên không chạy lại build. README và tài liệu kiến trúc phản ánh quyết định của Ju. Baseline dữ liệu đã xanh; Task 2 vẫn chưa bắt đầu. Không commit, push hoặc deploy.

### 13/10/2026: Bổ sung Task 1, dọn bộ journal không dùng

- Checkout không có thư mục gốc `journal/` hoặc `journal/assets/`. Bộ liên quan gồm `components/journal/JournalAsset.tsx`, `docs/journal-assets.md` và `docs/journal-assets.svg`. Không có import từ `app/` hoặc component đang render; Markdown chỉ dùng để giới thiệu bộ SVG và liên kết bảng mẫu. Quyết định dọn bộ tài nguyên thử nghiệm này không ảnh hưởng giao diện hiện tại.
- Xóa ba file trên và stub `JournalAsset` không còn dùng trong `tests/subjects.test.mjs`. Các dòng cũ trong nhật ký này là lịch sử của thời điểm trước khi cleanup. Không xóa tài liệu hướng dẫn Codex hoặc dữ liệu học.
- Sau cleanup, tìm kiếm tên file/đường dẫn trong source, CSS, Markdown và cấu hình không còn tham chiếu hiện hành; chỉ còn ghi chép lịch sử trong nhật ký này. `npm test` đạt 57/57, ESLint, TypeScript `--noEmit --incremental false`, production build Webpack và `git diff --check` đều đạt. Build chạy ngoài sandbox do lỗi quyền canonicalize workspace của Next.js trên Windows. Không kiểm tra browser vì không đổi UI đang dùng. Chờ Ju review, chưa làm Task 2, commit, push hoặc deploy.

## 13/10/2026: Tách quản lý tiến độ khỏi QuizRunner, Task 2

- Thêm `hooks/useQuizProgress.ts` để quản lý index, đáp án nháp/đã chấm, trang điều hướng, khôi phục và ghi localStorage, reset, deep link, số câu đã chấm/đúng. Tiếp tục dùng `lib/quiz-progress.ts` để xác thực dữ liệu version 1. Hook giữ `REVIEW_PROGRESS_KEY` tách khỏi key quiz thường, nhận callback cập nhật tiến độ Review và khóa nộp đồng bộ để tránh ghi mistakes hai lần khi bấm nhanh.
- `components/QuizRunner.tsx` giữ UI, focus, URL khi điều hướng tay, shortcut, reward, bookmark và `recordAttempt`; nhận state/hàm từ hook. `ReviewMistakes` vẫn dùng `key={generation}` để remount lượt mới. Cập nhật `AGENTS.md`, README và tài liệu kiến trúc theo ranh giới mới; không đổi CSS, dữ liệu câu hỏi, storage schema/key, bookmark hoặc mistakes storage.
- `tests/use-quiz-progress.test.mjs` kiểm tra vòng đời hook bằng runtime React mô phỏng: không ghi đè trước khôi phục và khi replay effect, đáp án version 1, dữ liệu hỏng, khóa đáp án đã chấm, chống nộp đôi, reset đúng key, Review fallback/tách key, storage bị chặn và deep link. `npm test` đạt 61/61; ESLint, `npx tsc --noEmit`, `npm run build` (Turbopack) và `git diff --check` đạt. Build chạy ngoài sandbox Windows do lỗi quyền canonicalize workspace.
- Browser production trên origin thử `localhost:3134`: chấm câu 1, chọn nháp câu 2 rồi reload giữ 1/25 và nháp; deep link mở câu 1 giữ đáp án, chuyển tay sang câu 2 bỏ query và focus nội dung; phím Right, 2, Enter chuyển/chấm câu 3; chấm sai câu 2 thêm một mistake. Review mở đúng câu, chọn nháp rồi reload giữ nháp, bookmark trong Review cập nhật, chấm đúng và kết thúc lượt không còn câu sai. Chưa kiểm tra storage bị chặn và nhiều tab trên browser, tất cả 25 câu, hoặc thiết bị di động thật.
- Trạng thái: hoàn thành Task 2, chờ Ju review. Chưa làm Task 3, commit, push hoặc deploy. Các thay đổi cleanup của Task 1 đã có sẵn trong working tree trước khi bắt đầu Task 2 và được giữ nguyên.

## 13/10/2026: Tách adapter lưu dữ liệu, Task 3

- Thêm `lib/storage.ts` với interface đồng bộ `StudyStorage` và adapter `localStudyStorage`. Mọi lệnh đọc/ghi/xóa `window.localStorage` trong hook tiến độ, bookmark, mistakes, Review và thẻ tiến độ đi qua adapter; không đổi key, schema version 1, business logic hoặc UI. Adapter giữ nguyên lỗi để các caller xử lý dữ liệu tạm và pending writes. Giữ cơ chế thông báo hiện tại vì đã có state trực tiếp, `storage`/`focus`/`pageshow` và sự kiện câu sai cùng trang.
- Thêm `docs/storage-architecture.md` mô tả các định dạng dữ liệu, validation, reset, lỗi storage và giới hạn migration cloud. Cập nhật README, tài liệu kiến trúc và test harness để import adapter. Thêm test adapter cho key thiếu, chuỗi nguyên vẹn, blocked/quota, import phía server; thêm test quota cho hook. Các test hồi quy hiện có bao phủ version 1, tách key, pending recovery của bookmark/mistakes, scope và tiến độ Review, cùng thông báo số câu sai.
- `npm test`: 65/65 đạt; `npm run lint`: đạt; `npx tsc --noEmit`: đạt; `npm run build`: đạt sau khi chạy ngoài sandbox do lỗi quyền canonicalize đường dẫn trên Windows ở lần chạy trong sandbox; `git diff --check`: đạt.
- Browser production ở `localhost:3135`: chọn/chấm câu 1, chọn nháp câu 2 rồi reload khôi phục đúng 1/25 và nháp; bookmark xuất hiện trên `/bookmarks` rồi bỏ lưu được; chấm sai câu 2 làm số câu sai tăng 1, Review khôi phục nháp sau reload, chấm đúng và mở lượt kế tiếp còn 0 câu sai. Dữ liệu thử ở origin cổng 3135; không kiểm tra browser trong tình huống storage bị chặn, nhiều tab hoặc thiết bị khác.
- Trạng thái: hoàn thành Task 3, chờ Ju review. Chưa tích hợp cloud/auth, commit, push hoặc deploy.

## 13/10/2026: Thiết kế dữ liệu Supabase và nhập local, Task 4

- Đối chiếu source hiện tại và năm nhóm key lưu trữ: tiến độ quiz thường (cursor, nháp, đã chấm), bookmark, mistakes, snapshot lượt Review và tiến độ Review. Dữ liệu hiện thuộc browser origin, chưa có user ID/timestamp; `Chapter.revision` là metadata nội dung, không phải version storage. Ghi rõ hành vi giữ pending của bookmark/mistakes và hai điểm cần chú ý ở code hiện tại: mở Review có thể lọc ref câu sai đã bỏ khỏi catalog, còn thay lượt Review ghi hai localStorage key không nguyên tử. Không sửa code trong Task 4.
- Tạo `docs/supabase/data-model.md`, `docs/supabase/schema-draft.sql`, `docs/supabase/implementation-plan.md`. Đề xuất bốn bảng user-owned: quiz snapshot theo user/chapter; bookmark/mistake theo từng bộ ba ID với tombstone; một row lượt Review gồm snapshot có thứ tự và progress. PK/FK/CHECK, trigger revision/timestamps, grant và RLS owner theo `auth.uid()` ở SQL draft. Đồng bộ tương lai dùng local-first, outbox theo user, insert-if-absent, cập nhật có điều kiện theo revision/round ID, không dùng timestamp client làm last-write-wins.
- Tài liệu đưa quy trình nhập có preview/xác nhận xung đột, retry không xóa raw local, bảo vệ reset/bỏ lưu khỏi dữ liệu cũ, ranh giới logout/đổi tài khoản và quy tắc content revision. SQL chỉ review tĩnh với tài liệu Supabase/PostgreSQL chính thức; chưa tạo project, kết nối hay chạy SQL trên PostgreSQL. `psql`/`pg_format` không có trong môi trường hiện tại, nên cú pháp và RLS cần test thực tế trên project thử trước khi dùng.
- `npm test`: 65/65 đạt; `npm run lint`: đạt; `npx tsc --noEmit`: đạt; `npm run build` (Turbopack, ngoài sandbox Windows): đạt; `git diff --check`: đạt. Không kiểm tra browser vì chỉ thêm tài liệu/SQL draft, không đổi ứng dụng.
- Trạng thái: Task 4 hoàn thành để Ju review. Working tree đã có thay đổi Task 3 trước khi bắt đầu và được giữ nguyên; Task 4 chỉ thêm ba file dưới `docs/supabase/` và mục nhật ký này. Chưa thêm package, auth, database, sync, commit, push hoặc deploy.

## 13/10/2026: Hoàn thiện review kiến trúc Supabase, Task 4 follow-up

- Chỉ sửa `docs/supabase/data-model.md`, `docs/supabase/schema-draft.sql`, `docs/supabase/implementation-plan.md` và nhật ký này; giữ nguyên mô hình bốn bảng. RLS chỉ giới hạn owner, không cưỡng chế optimistic concurrency. MVP dùng application CAS theo expected revision, còn direct UPDATE có thể bỏ bộ lọc; ghi rõ phương án RPC ở database khi cần bảo đảm cho mọi writer, chưa triển khai RPC.
- Chốt reset tombstone rồi bắt đầu attempt mới bằng CAS đặt `reset_at=null` cùng dữ liệu mới; Review active/cleared có ràng buộc SQL cơ bản, còn ref, option và quan hệ progress/items được app xác thực. Kế hoạch test gồm stale revision, thiếu revision filter, duplicate operation ID, lost response, reset/new attempt/stale device và round Review cũ.
- Chốt không tự gộp quiz snapshot, yêu cầu xác nhận conflict, giữ answer legacy chưa rõ content revision, không tự chấm lại; bảo vệ pending và cache theo user khi logout/đổi tài khoản. Thêm stage bắt buộc sửa `ReviewMistakes` có thể loại orphan ref trước migration; lỗi hai local Review key ghi không nguyên tử được theo dõi tại stage đồng bộ Review. Stage 2 kiểm tra RLS bằng hai Auth session độc lập trước Google UI và test concurrency riêng.
- Kiểm tra: `npm test` 65/65 đạt; `npm run lint` đạt; `npx tsc --noEmit --incremental false` đạt; `npm run build` đạt khi chạy ngoài sandbox. Lần build trong sandbox lỗi quyền Windows lúc canonicalize `C:\Projects\ju-study-hub`; `git diff --check` đạt. SQL mới chỉ được review tĩnh, chưa chạy trên PostgreSQL nên CHECK, RLS và CAS thực tế còn cần Stage 2 kiểm chứng.
- Trạng thái: hoàn thành review follow-up, chờ Ju kiểm tra. Chưa bắt đầu Stage 1, tạo project, kết nối database, sửa app/storage, commit, push hoặc deploy. Các thay đổi có sẵn trước lượt này được giữ nguyên.

## 13/10/2026: Thay Database Session 2 bằng ngân hàng câu hỏi đã duyệt

- Sao chép nguyên vẹn `session-2-mcq-reviewed.md` (SHA-256 `44fbe43337cf6c15265febce2c873f50c045ce4aa716d36854e8b14500d3a6e3`) vào `docs/` và `AdvancedDatabases_2.pdf` (32 trang, SHA-256 `79cad7ba1f0620c1736c372f57922bf04b4cc530aeff263c840b04d2314cb45f`) vào `public/references/`. Thay đúng `data/database/session-2.ts`: 88 câu cũ thành 57 câu theo thứ tự Markdown; tăng chapter revision 1 lên 2 và thêm link nguồn PDF đúng trang. Không đổi schema, route, UI hay session khác.
- Đối chiếu 53 ID có trong cả hai bản: 24 câu giữ nguyên prompt, options, đáp án và explanation; 13 câu chỉ đổi explanation, giữ ID vì prompt/options/đáp án không đổi; 16 câu đổi prompt hoặc options, gắn hậu tố `-reviewed` để câu trả lời cũ không gắn sai nội dung. Có 35 ID cũ bị bỏ và 4 ID nguồn mới; tính theo identity thực tế là 51 ID cũ rời catalog, 20 ID mới vào catalog. Không tự ánh xạ bookmark/mistake cũ sang câu đã đổi.
- `tests/session-2-reviewed.test.mjs` parse và so chính xác cả 57 prompt, 228 options, correctOptionId, explanation, trang PDF và topic với Markdown; kiểm tra ID cũ đã nghỉ. `tests/quiz-data.test.mjs` cập nhật baseline tổng 768 câu, yêu cầu đúng 4 options cho mọi câu, kiểm tra progress chỉ khôi phục ID ổn định; bookmark cũ vẫn lưu nhưng không có link và Review bỏ qua ref không còn trong catalog. Storage của Session 2 giữ cùng key/version; khi mở quiz, hook ghi lại snapshot chỉ gồm answer ID hợp lệ. Dữ liệu môn/chapter khác không bị xóa.
- `npm test`: 68/68 đạt; `npm run lint`: đạt; `node node_modules/typescript/bin/tsc --noEmit --incremental false`: đạt; `node node_modules/next/dist/bin/next build --webpack`: đạt ngoài sandbox sau khi bản chạy trong sandbox gặp lỗi Windows canonicalize đường dẫn; `git diff --check`: đạt. Browser production ở `localhost:3136`: câu đầu chấm đúng, reload giữ đáp án, điều hướng tới câu 57 hiển thị SQL, reload giữ vị trí và đáp án nháp, bookmark câu 57 xuất hiện với deep link đúng; PDF nguồn trả HTTP 200. Chưa kiểm tra thủ công toàn bộ 57 câu, Review và reset trên browser; phần này có test tự động. Chưa commit, push hoặc deploy.

## 13/10/2026: Thêm Database Session 3 từ MCQ đã duyệt

- Trước task, Database chỉ có Session 1 và 2; chưa có `data/database/session-3.ts` hoặc câu hỏi Session 3 trong registry. Đọc toàn bộ `database-session-3-mcq.md`: 58 ID Q001–Q058 duy nhất, 232 lựa chọn, 58 đáp án hợp lệ, đầy đủ lời giải và nguồn; không có câu thiếu trường hoặc bị bỏ khi parse. Sao chép nguyên vẹn Markdown vào `docs/database-session-3-mcq.md` (SHA-256 `5bc71a86b3b747e39da7145a34aa79650542318e814fe49c421f695694b59b73`) và PDF 42 trang vào `public/references/database-session-3-slides.pdf` (SHA-256 `36e0137dd22ce7e180aa6ea454877d46bd8333179e8c627c483be40baa22ae95`).
- `data/database/session-3.ts` thêm 58 `Question` đúng thứ tự, prompt/options/answer/explanation nguyên văn; ID app `db-s3-q001`–`db-s3-q058` tránh trùng toàn registry và tránh nhận nhầm dữ liệu cũ. `source` mở trang PDF đầu tiên; `sources` giữ đủ 78 tham chiếu tới các slide được nêu, với số slide và trang PDF tương ứng. `data/database/index.ts` đăng ký chapter mới, revision 1; không đổi schema, component, key storage hoặc nội dung Session 1/2. Tổng registry từ 768 thành 826 câu.
- `tests/session-3-reviewed.test.mjs` đối chiếu toàn bộ 58 câu và 78 nguồn với Markdown, kiểm tra đúng bốn lựa chọn và một đáp án. `tests/quiz-data.test.mjs` cập nhật baseline và test key tiến độ riêng, bỏ qua ID lạ, bookmark cũ không còn link, Review chỉ lấy ID hiện hành. `tests/subjects.test.mjs` cập nhật danh sách chapter Database. Không có ID Session 3 cũ để migrate: 0 giữ nguyên, 0 sửa, 0 bỏ, 58 thêm mới. Bookmark/mistake mang ID lạ vẫn lưu trong storage nhưng không được gắn vào câu mới.
- `npm test`: 70/70 đạt; ESLint không còn warning; TypeScript `--noEmit --incremental false` và production build Webpack đạt; `git diff --check` đạt. Browser production ở `localhost:3137`: quiz hiện 58 câu, câu đầu giữ nháp sau reload, chấm sai tạo Review đúng câu/ID, bookmark hiện trong Review, deep link mở câu 58, lựa chọn SQL ở câu 40 hiển thị đúng. Chưa duyệt thủ công từng câu trên browser hoặc hoàn thành cả quiz; test nguồn đã so từng trường. Không commit, push hoặc deploy; giữ nguyên các thay đổi Session 2 có sẵn trước task.
## 14/10/2026: Thêm Database Sample midterm test

- Nhập đúng Part I, 40 câu MCQ của `midterm_test.pdf` (SHA-256 `ab7a99112853cd9326aa91ccf6b281865199a9323f97c1003aca742cad4279bd`); không nhập hai câu tự luận Part II. Chapter mới `sample-midterm-test`, 40 ID mới `db-midterm-q01`–`db-midterm-q40`, revision 1; Session 1–3 không thay đổi. Tổng registry Database từ 173 lên 213 câu, toàn ứng dụng từ 826 lên 866 câu.
- Đối chiếu đáp án và viết explanation theo sáu PDF bài giảng. Ba PDF Session 1–3 đã có trong project và trùng SHA-256 với file gửi, nên chỉ sao chép `AdvanceDatabases4.pdf`, `DB5.pdf`, `ConcurrencyControl.pdf` vào `public/references/`. Mỗi câu có link trang PDF và metadata số slide in thực tế. Ghi bảng đáp án và các giới hạn học thuật trong `docs/database-sample-midterm-audit.md`; câu 23 có đáp án dự kiến D theo lab nhưng không đúng vô điều kiện trong PostgreSQL, nên explanation và audit ghi rõ.
- Đối chiếu tự động với PDF gốc sau khi chuẩn hóa khoảng trắng do font: 40/40 prompt và 160/160 option khớp, 0 sai khác; sáu PDF nguồn, tiêu đề và số slide in của 40 câu đều khớp. `npm test`: 72/72 đạt; `npm run lint`: đạt; TypeScript `--noEmit --incremental false`: đạt; production build Webpack: đạt ngoài sandbox sau khi bản chạy trong sandbox gặp lỗi Windows canonicalize đường dẫn; `git diff --check`: đạt.
- Browser production `localhost:3138`: chapter hiện 40 câu, chấm câu 1 đúng và reload giữ progress/bookmark; chấm câu 2 sai làm số câu sai thành 1, lượt Review hiển thị đúng `Database · Sample midterm test` và câu đó. Test tự động kiểm tra ID duy nhất, bốn option, đáp án hợp lệ, key progress riêng, ref bookmark/mistake/Review không nhận nhầm ID lạ. Không sửa schema, UI, storage, session khác; không commit, push hoặc deploy.

## 14/10/2026: Thêm Database Session 4 từ MCQ đã duyệt

- Đọc và sao chép nguyên vẹn `database-session-4-mcq.md` vào `docs/` (SHA-256 `67feea3f9d0469a015df10756de1028cac9d65a1cd5d1a9135048bbcbd67c50d`). Nguồn có 56 ID Q001–Q056 duy nhất, 224 lựa chọn, mỗi câu đủ đáp án, explanation và trang PDF 5–25. Chuyển toàn bộ sang `data/database/session-4.ts` đúng thứ tự; chỉ bỏ dấu backtick Markdown bao quanh đoạn code vì quiz hiển thị văn bản thuần, giữ nguyên chữ bên trong. ID ứng dụng mới `db-s4-q001`–`db-s4-q056`, chapter revision 1.
- Đăng ký `session-4` trong `data/database/index.ts`; dùng lại `public/references/database-window-functions-slides.pdf` đã có (SHA-256 `5860f6a3a42e5cfb8b5b166369e28416ca56d34c7055e3d454c2118aed25958e`) cho 56 link nguồn với trang PDF, số slide in và tiêu đề. Không thêm bản PDF thứ hai, không sửa Session 1–3 hoặc Sample midterm test. Tổng ngân hàng câu hỏi toàn app từ 866 thành 922.
- `tests/session-4-reviewed.test.mjs` đối chiếu toàn bộ prompt, option, đáp án, explanation, topic và nguồn với Markdown; `tests/quiz-data.test.mjs` thêm baseline ID/count và kiểm tra key progress, bookmark, Review chỉ khớp bộ ba ID hiện hành; `tests/subjects.test.mjs` cập nhật registry. `npm test`: 74/74 đạt; `npm run lint`: đạt; TypeScript `--noEmit --incremental false`: đạt; production build Webpack ngoài sandbox: đạt; `git diff --check`: đạt.
- Browser production `localhost:3139`: quiz hiện 56 câu, câu 1 chấm đúng và link PDF trỏ đến trang 5 (asset trả HTTP 200), nháp câu 2 giữ sau reload, nhóm cuối 51–56 và câu 56 mở đúng. Chưa làm hết 56 câu thủ công trên browser; test tự động đã so đủ từng trường với nguồn. Không commit, push hoặc deploy.

## 14/10/2026: Thêm Database Session 5 từ MCQ đã duyệt

- Đọc và sao chép nguyên byte `database-session-5-mcq.md` vào `docs/` (SHA-256 `ce50d973588e032bc302c1c5e1f4329818732815d87e015255296599edee4f2d`). Nguồn có 56 ID Q001–Q056 duy nhất, 224 lựa chọn, 56 đáp án và explanation hợp lệ, 101 tham chiếu trang PDF. Chuyển nội dung sang `data/database/session-5.ts` đúng thứ tự; chỉ bỏ dấu backtick Markdown và escape hai ký hiệu tiền tệ ở câu 2 để MathText hiển thị đúng. Giữ tám tham chiếu Quiz 4 bổ sung trong bản Markdown vì schema hiện tại chỉ lưu metadata nguồn slide.
- Tạo chapter `session-5`, revision 1, với 56 ID mới `db-s5-q001`–`db-s5-q056`; đăng ký trong Database trước Sample midterm test. Không có Session 5 Database cũ để migrate, không đổi schema, UI, storage hoặc nội dung chapter khác. Tổng ngân hàng toàn app từ 922 thành 978 câu. Dùng lại `public/references/database-transactions-slides.pdf` 36 trang đã có, trùng SHA-256 với `DB5.pdf` người dùng gửi: `fd0ef36707ed2e5977219c03a34e05c03063f572877012a9a82176e98dd1f389`.
- Test mới đối chiếu từng prompt, option, correct answer, explanation và trang PDF với Markdown; test ID duy nhất, bốn lựa chọn, progress key riêng, bookmark và Review chỉ khớp bộ ba ID hiện hành. `npm test` 76/76 đạt; `npm run lint`, TypeScript `--noEmit --incremental false`, production build Webpack và `git diff --check` đạt. Build trong sandbox lỗi quyền tạo `.next`, bản chạy ngoài sandbox đạt.
- Browser production `localhost:3140`: hiện 56 câu; câu 1 chấm đúng và hiện link trang PDF; nháp câu 2 giữ sau reload, hai ký hiệu `$100` hiển thị nguyên vẹn; nhóm cuối 51–56 và câu 56 mở đúng; lưu bookmark và chấm sai câu 56 tạo một mục Review đúng chapter. Chưa hoàn thành thủ công toàn bộ 56 câu trên browser; so sánh tự động đã kiểm tra toàn bộ nội dung. Không commit, push hoặc deploy.

## 14/10/2026: Thêm Database Session 6 từ MCQ đã duyệt

- Yêu cầu ghi "session 5" nhưng file đính kèm có tiêu đề "Database Session 6: Concurrency Control" và Session 5 đã tồn tại. Theo nội dung file, thêm chapter mới `session-6` và giữ nguyên Session 5. Sao chép nguyên byte Markdown vào `docs/database-session-6-mcq.md` (SHA-256 `2c0f9e0b7a1ed8cfb0c063d0589b3d94b2122d49a5b1ac8fdcd2203205ac3969`). Nguồn có 50 ID Q001–Q050 duy nhất, 200 lựa chọn, đủ đáp án, explanation và 65 tham chiếu trang PDF; không có câu thiếu dữ liệu. Mười dẫn chiếu Quiz 4 phụ giữ trong Markdown vì schema quiz hiện chỉ biểu diễn nguồn bài giảng.
- Tạo `data/database/session-6.ts` với 50 ID mới `db-s6-q001`–`db-s6-q050`, đúng thứ tự và nguyên văn câu hỏi, lựa chọn, đáp án, giải thích; chapter revision 1. Đăng ký trong `data/database/index.ts`. Không có Session 6 Database cũ để migrate: 0 câu giữ, 0 sửa, 0 bỏ, 50 thêm. Tổng toàn ứng dụng từ 978 thành 1028 câu. Dùng lại PDF `public/references/database-concurrency-control-slides.pdf` 38 trang đã có và trùng SHA-256 với `ConcurrencyControl.pdf` người dùng gửi (`4eaf2469ea70dca77673b1dde249c6c84b9e1c4d0ecfb9a8e436fd5ab98559c1`).
- `tests/session-6-reviewed.test.mjs` đối chiếu toàn bộ prompt, option, đáp án, explanation và trang PDF với Markdown; `tests/quiz-data.test.mjs` xác nhận ID duy nhất, bốn lựa chọn, progress key riêng, bookmark và Review không gắn ID đã bỏ hoặc chapter khác vào Session 6; `tests/subjects.test.mjs` xác nhận registry. `npm test`: 78/78 đạt; ESLint, TypeScript `--noEmit --incremental false`, production build Webpack và `git diff --check` đạt.
- Browser production `localhost:3141`: quiz hiện 50 câu; chấm câu 1 đúng và link trang PDF; nháp câu 2 giữ sau reload; mở câu 50, lưu bookmark và chấm sai tạo Review đúng Session 6. PDF trả HTTP 200. Chưa làm thủ công toàn bộ 50 câu trên browser; test tự động đã so toàn bộ nội dung. Không commit, push hoặc deploy.

## 14/10/2026: Luyện các câu đã lưu

- Trang `/bookmarks` tạo snapshot câu hợp lệ theo bộ lọc, hiện số câu, cho tiếp tục lượt dở và xác nhận trước khi thay. Route `/bookmarks/practice` dùng QuizRunner để chấm, hiện nguồn câu và deep link về bài gốc; lượt hoàn thành có kết quả và luyện lại từ bookmark hiện tại trong cùng phạm vi.
- Record riêng `ju-study-hub:bookmark-practice:v1` lưu ref, scope, round ID, vị trí và đáp án. Khôi phục lọc ref/đáp án theo registry; callback cũ không thể ghi đè lượt mới. Luyện bookmark ghi sai vào kho mistakes nhưng không xóa câu đúng khỏi kho, bookmark hoặc tiến độ quiz/Review.
- Bổ sung test cho snapshot, phạm vi, ID trùng, khôi phục, thay lượt, callback cũ và lỗi storage. Bộ test 82/82 đạt; ESLint, TypeScript, production build Webpack và `git diff --check` đạt. Browser trên origin thử `localhost:3142`: lưu từ hai môn, lọc Database Session 6 thành một câu, khôi phục nháp và câu đã chấm sau reload, bỏ bookmark không xóa câu trong snapshot, đối chiếu một câu sai vào Review và bài gốc vẫn 0/50, tiếp tục lượt dở bất kể bộ lọc, kết quả và trạng thái không còn bookmark hợp lệ. Chưa kiểm tra iPad và storage bị chặn bằng browser. Không thêm dependency, không đổi dữ liệu học hoặc schema hiện có. Lưu ý dữ liệu luyện cần được xét trong giai đoạn thiết kế cloud tiếp theo.

## 14/10/2026: Thi thử

- Thêm `/exam` để chọn môn, chapter, số câu và thời gian; `/exam/attempt` để làm bài, nộp, xem kết quả và xem lại. Trang chủ có liên kết Thi thử. Câu được chọn/trộn không trùng bộ ba ID, giữ nguyên thứ tự đáp án. Không hiện chấm, lời giải hoặc nguồn trước khi nộp.
- Record `ju-study-hub:exam-attempt:v1` giữ cấu hình, snapshot câu đã chọn, vị trí, đáp án, deadline tuyệt đối và kết quả. Nộp thủ công hoặc hết giờ dùng cùng hàm idempotent; thao tác cũ được chặn bằng `attemptId`. Câu sai còn trong registry mới ghi vào kho câu sai sau nộp; bỏ trống tách riêng, câu đúng không xóa lỗi cũ. Storage lỗi giữ lượt trong bộ nhớ và báo chưa lưu.
- Kiểm tra: 88/88 Node tests đạt; ESLint, TypeScript, build Webpack và `git diff --check` đạt qua binary cục bộ vì shell không nhận `npm`. Browser production trên origin thử `localhost:3143/3145`: cấu hình, đổi đáp án, phím 4/Enter/←, điều hướng, reload giữ đề/đáp án/deadline, nộp khi còn 9 câu trống, reload giữ kết quả và nguồn, một câu sai xuất hiện trong Review trong khi Level quiz gốc chưa bắt đầu. Bản build thử riêng trên `localhost:3144` rút 15 phút xuống 5 giây để kiểm tra tự nộp và reload sau deadline; source đã trả lại 15 phút và build production cuối đạt. Desktop 1280 px, iPad 820 px và mobile 390 px không tràn ngang. Chưa kiểm tra hủy hộp xác nhận và storage bị chặn trong browser; logic được kiểm tra bằng test. Không commit, push hoặc deploy.

## 14/10/2026: Đồng bộ giao diện Thi thử với quiz thường

- `components/ExamApp.tsx` và `components/Exam.module.css` dùng lại khung console, họa tiết tĩnh, thanh tiến độ, mũi tên điều hướng và kiểu nút của quiz thường. Màn cấu hình gọn hơn; lượt thi có panel thời gian riêng phía trên bảng câu hỏi, nút nộp bài ở panel bên phải trên desktop và dock trong màn câu hỏi trên mobile; kết quả có khối điểm và thời gian hoàn thành riêng. Không đổi chọn đề, snapshot, deadline, chấm điểm, phím tắt, route hoặc storage.
- Browser production `localhost:3147`: kiểm tra cấu hình, bài đang làm và kết quả ở 1440×900, 1366×768, 1180×820, 820×1180 và 390×844; không tràn ngang và chỉ một nút nộp bài hiển thị mỗi kích thước. Kiểm tra câu dài trên mobile, công thức KaTeX trong câu Session 3 trên desktop/mobile, đề 30 phút và không giới hạn, nộp bài rồi xem điểm/đáp án/thời gian. Chưa kiểm tra trực quan trạng thái cảnh báo còn dưới 5 phút hoặc storage bị chặn trong browser.
- 88/88 Node tests đạt; ESLint, TypeScript `--noEmit --incremental false`, production build Webpack và `git diff --check` đạt. Không thêm dependency; không commit, push hoặc deploy.

## 18/10/2026: Audit trước khi triển khai Supabase

- Tạo `docs/pre-supabase-audit.md` để đối chiếu bảy nhóm localStorage với thiết kế bốn bảng, phân loại bug/rủi ro, quyết định còn thiếu và các task có acceptance criteria. Không sửa code ứng dụng, schema hay dữ liệu câu hỏi.
- `npm test`: 86/88 đạt; hai test baseline Database Session 1 sai revision và hash so với source hiện tại. TypeScript `--noEmit --incremental false` đạt; `npm run lint` không trả kết quả sau hơn hai phút nên đã dừng. Chưa chạy browser hoặc Supabase integration trong lượt audit.

## 18/10/2026: Đồng bộ fixture test Database Session 1 với source đã commit

- Git commit `ce625eb` chỉ đổi prompt `db-s1-070` và tăng `session-1` revision từ 2 lên 3; không đổi ID, option, đáp án, explanation hoặc nguồn. Hash nội dung trước commit khớp fixture cũ, hash sau commit khớp source hiện tại. Cập nhật đúng revision và hash ở `tests/quiz-data.test.mjs`, không sửa ngân hàng câu hỏi.
- `npm test`: 88/88 đạt. TypeScript `--noEmit --incremental false`, `node --check tests/quiz-data.test.mjs` và `git diff --check` đạt. ESLint riêng file test không trả kết quả sau hơn một phút nên đã dừng, chưa xác nhận lint. Không commit, push hoặc deploy.

## 20/10/2026: Giữ orphan mistakes khi mở Review

- `ReviewMistakes` trước đây lọc các refs theo catalog rồi gọi `saveMistakes` với danh sách đã lọc, khiến ref orphan bị xem như lệnh xóa. Bỏ thao tác ghi khi mount; danh sách hợp lệ vẫn dùng cho UI và lượt Review, còn `recordAttempt` tiếp tục xóa đúng ref khi trả lời đúng. Không đổi key hoặc schema localStorage.
- Thêm `tests/review-mistakes.test.mjs`: test đã tái hiện mất orphan trước sửa, sau sửa kiểm tra raw storage không đổi khi mở/reload, câu hợp lệ hiển thị và vào lượt, trả lời đúng chỉ xóa ref tương ứng.
- `npm test` 90/90, TypeScript `--noEmit --incremental false`, ESLint cho hai file liên quan và `git diff --check` đạt. Dev server chạy nhưng browser trong phiên này không kết nối được `localhost:3177`; chưa xác nhận tương tác bằng browser. Không commit, push hoặc deploy.

## 20/10/2026: Task 3, phân tích tính nhất quán lượt Review

- Xác nhận hai nhánh lỗi: xóa progress thất bại vẫn mở lượt mới trong RAM và có thể khôi phục/ghi đè bằng answer cũ; ghi round thất bại sau khi xóa progress làm reload trở về round cũ nhưng mất progress. Round và progress v1 không có ID liên kết, nên khi câu trùng ID không thể xác định cặp lệch trên reload.
- Theo yêu cầu dừng trước khi đổi schema, chưa sửa ứng dụng hay thêm regression tests. Ghi phương án migration, cách xử lý dữ liệu v1 mơ hồ và ma trận test dự kiến tại `docs/review-round-consistency-proposal.md` để Ju duyệt.
- Baseline: `npm test` 90/90 đạt; TypeScript `--noEmit --incremental false` và `npm run lint` đạt. Chưa chạy browser vì chưa có bản sửa để kiểm tra tương tác. Không commit, push hoặc deploy.

## 20/10/2026: Triển khai Task 3, Review state v2

- Thêm `lib/review-state.ts` với key `ju-study-hub:review-state:v2`: một record chứa `version`, `roundId`, `scope`, snapshot refs `items` và `progress`. `ReviewMistakes` chỉ chuyển lượt sau khi ghi trọn record thành công; tiến độ ghi lỗi giữ trong RAM và hiện cảnh báo cùng nút thử lưu lại. Callback cũ bị chặn bằng `roundId`; không ghi/xóa hai key Review v1.
- Migration ưu tiên v2 hợp lệ; v2 hỏng hoặc không đọc được thì báo lỗi, không fallback. Khi chỉ có v1, lượt và progress rỗng hợp lệ được nhập một lần; progress có đáp án/vị trí yêu cầu chọn tiếp tục hoặc bắt đầu mới. Dữ liệu v1 hỏng, lệch round/progress hoặc thiếu câu trong catalog được báo và giữ raw. Orphan mistakes không bị xóa.
- Cập nhật `useQuizProgress` chỉ nhận progress Review từ parent và phát thay đổi sau khi restore; quiz thường và bookmark practice giữ luồng riêng. `QuizRunner` hiển thị cảnh báo Review. Cập nhật `docs/storage-architecture.md` và trạng thái tài liệu đề xuất.
- Thêm 9 regression tests cho migration, v2 ưu tiên/không fallback, lỗi đọc/ghi, reload sau lỗi, reset/thay lượt, callback cũ, orphan và tab có round ID cũ. `npm test` 99/99, TypeScript `--noEmit --incremental false`, `npm run lint` và `git diff --check` đạt.
- Browser trên dev server `127.0.0.1:3177`: tạo một mistake ở quiz Database Session 1, mở Review, tạo lượt mới, chọn nháp và reload khôi phục đúng nháp. Công cụ browser bị treo khi mở hộp xác nhận thay lượt nên chưa xác nhận tương tác cancel/accept hoặc lỗi storage trên browser; các trường hợp này có test tự động. LocalStorage vẫn không có CAS giữa hai tab cùng `roundId`, nên last writer wins trong tình huống đó. Không commit, push hoặc deploy.

## 20/10/2026: Task 4, cập nhật thiết kế Supabase sau Review v2

- Đối chiếu source/storage với toàn bộ tám key/pattern localStorage hiện có. Cập nhật `docs/supabase/data-model.md`: Review v2 là nguồn chính, hai key v1 chỉ đọc để migration; bốn bảng SQL draft chưa bao phủ bookmark practice và exam. Nêu phương án bảng practice, bảng nhiều exam attempts để giữ history, mismatch kiểu round ID, import raw/ownership, guest/offline, deadline, tombstone, CAS và side effect mistakes.
- Chia lại `docs/supabase/implementation-plan.md` thành các stage nhỏ với phụ thuộc và acceptance criteria. Những lựa chọn phạm vi phát hành, active round/attempt, deadline offline, kết quả exam import, kiểu round ID và mức bảo đảm CAS đều ghi là **đề xuất chờ Ju duyệt**, không tự chốt.
- Chỉ sửa tài liệu. Chưa sửa SQL, source, tests hoặc dependency; chưa tạo project, chạy browser hay Supabase integration. `git diff --check` đạt. Không commit, push hoặc deploy.

## 20/10/2026: Task 5, chốt quyết định kiến trúc Supabase

- Tạo `docs/supabase/decisions.md` làm nguồn chính thức cho D1–D10 đã được Ju phê duyệt: phạm vi core/mở rộng, practice, exam history, deadline/offline, outbox/ownership, CAS/conflict/tombstone, Review round ID text, RPC mẫu, import điểm local và submit exam kèm mistakes. Phân biệt Approved, Design pending, Deferred và Validation required; chưa tự chọn chi tiết clock skew, offline answer ordering hoặc transaction.
- Đồng bộ `docs/supabase/data-model.md` với quyết định mới: bỏ các phương án đã chốt khỏi bảng “chờ duyệt”, ghi rõ thay đổi schema cần thiết nhưng chưa sửa SQL. Cập nhật `docs/supabase/implementation-plan.md` và giữ Stage 0–14; mỗi stage có dependencies, D liên quan, dữ liệu được sync, acceptance criteria và điều kiện chuyển stage. Stage 14 có gate riêng cho core và mở rộng.
- Chỉ sửa Markdown. `schema-draft.sql`, source, tests và dependency không đổi; chưa tạo project/migration, chưa chạy Supabase hoặc browser. `git diff --check` đạt. Không commit, push hoặc deploy. Stage 1 chỉ bắt đầu sau khi Ju review Task 5.

## 20/10/2026: Stage 1A, thiết kế raw snapshot và import staging

- Tạo `docs/supabase/import-staging-design.md`: kiểm kê bảy key cố định và quiz key theo prefix, chỉ rõ những effect/callback có thể ghi source trước import. Đề xuất gate trước khi mount consumers; IndexedDB native với raw snapshot bất biến và staging descriptor riêng; snapshot giữ raw, missing/read-error, audit time và fingerprint so sánh trước preview/confirm.
- Thiết kế luồng capture, kiểm tra checksum, validate trên bản sao, xử lý source đổi, reload/OAuth, account switch, raw hỏng/orphan và Review v2 không hợp lệ. Phân biệt backup, staging, cache và outbox; ghi acceptance criteria unit/browser cho Stage 1B cùng các lựa chọn cần Ju duyệt.
- Chỉ sửa Markdown; chưa triển khai Stage 1B, Auth, cloud, SQL hoặc tests. `git diff --check` đạt. Không commit, push hoặc deploy.

## 20/10/2026: Stage 1B.1, raw capture engine

- Thêm `lib/import-staging-capture.ts` để kiểm kê bảy key cố định và mọi quiz key theo prefix, giữ raw nguyên văn, phân biệt missing/read-error/unknown key, đọc hai pass, tính SHA-256 theo UTF-16LE và trả trạng thái có cấu trúc. `resumeRaw` kiểm tra đúng descriptor, checksum snapshot và nguồn hiện tại; capture không ghi hoặc xóa localStorage.
- Thêm `lib/import-staging-idb.ts`: hai object store `raw_snapshots` và `import_staging`; unique index fingerprint trên snapshot; tạo cặp bằng một transaction `add`, đọc lại sau commit. Khi hai lần capture cùng fingerprint cạnh tranh, lần thua đọc lại bản thắng và kiểm checksum. Không có cleanup, Auth, import, cache, outbox hoặc bootstrap gate.
- Thêm 9 unit tests cho inventory/raw hỏng/orphan, hash, reuse, source đổi, descriptor/snapshot hỏng, resume, đồng thời và lỗi quota/abort/storage. Node tests dùng repository giả; **chưa kiểm chứng IndexedDB thật trên browser**, transaction nguyên tử và quota thật phải kiểm tra ở Stage 1B.2. Cập nhật encoding và phạm vi triển khai trong `docs/supabase/import-staging-design.md`.
- `npm test` 108/108 đạt; TypeScript `--noEmit --incremental false` và `npm run lint` đạt. `git diff --check` đạt. Không commit, push hoặc deploy.

## 21/10/2026: Stage 1B.2, browser verification và bootstrap gate

- Part A trên browser thật tại origin thử `http://127.0.0.1:3000`: IndexedDB lưu cặp snapshot/descriptor, đọc lại checksum, resume và reuse sau reload. Source đổi tạo cặp mới và giữ bản cũ; hai tab cùng capture một fingerprint cho kết quả một `captured`, một `reused` với cùng ID; transaction ghi cả hai store rồi abort không để lại record. IndexedDB unavailable được mô phỏng qua factory ném `SecurityError`; quota thật và browser chặn IndexedDB thật chưa tái hiện. Không phát hiện bug runtime trong capture engine; chỉ tách hai success status trong TypeScript union để gate phân nhánh an toàn.
- Part B thêm `StorageBootstrapGate` tại root layout. Gate render màn chờ và chưa mount children cho đến khi `captureBrowserRaw` hoàn tất commit và checksum read-back; mọi status lỗi giữ gate đóng, hiện thông báo và nút Thử lại. Root layout giữ gate qua client navigation, tránh tạo capture mới chỉ vì đổi route; reload chụp bản mới khi nguồn đổi hoặc reuse khi không đổi. UX có bước chờ ban đầu trên tất cả route; khi IndexedDB/Web Crypto không dùng được, người học tạm không vào các mode lưu dữ liệu. Chưa có RAM-only mode.
- Browser direct navigation đã kiểm tra quiz, Review, bookmarks, bookmark practice, `/exam` và `/exam/attempt`. Quiz draft và Review draft khôi phục sau reload. Probe thứ tự sự kiện tạo marker trước gate, consumer ghi key sau mount: snapshot chứa marker nhưng chưa có key consumer, trong khi source sau mount đã có key đó. Unknown app key giữ gate đóng ở quiz; bỏ key rồi Thử lại mở quiz. Legacy Review v1 được snapshot khi v2 còn missing, sau đó auto migration tạo v2. Attempt exam `working` đã quá deadline nằm trong raw snapshot trước khi `ExamApp` auto-submit sang `submitted`. Bookmark và mistake pending do lỗi ghi mô phỏng được flush khi client navigation, mistake còn sau reload; bookmark practice mở từ bookmark hợp lệ. Probe tạm đã gỡ; snapshot/descriptor thử nghiệm không bị tự xóa.
- Thêm 4 gate regression tests: root layout bao mọi page, thứ tự read-back trước consumer, các status lỗi và retry, kết quả async cũ sau cleanup. `npm test` 112/112 đạt; TypeScript `--noEmit --incremental false`, `npm run lint`, production build Webpack và `git diff --check` đạt. Build trong sandbox ban đầu vướng tải Google Fonts và quyền ghi `.next/types`; chạy lại ngoài sandbox đạt. Chưa kiểm tra quota thật, private browsing, OAuth redirect hay đồng bộ giữa nhiều origin; localStorage và IndexedDB vẫn không có transaction chung. Không commit, push hoặc deploy.

## 21/10/2026: Stage 1B.3, recovery và bootstrap UX

- Audit root gate và các route: trang chủ, quiz, Review, bookmarks, practice và exam có đường ghi localStorage sau mount/interaction; trang subject chỉ đọc progress, trang chapter và hai route dev không ghi dữ liệu người học. Root gate hiện vẫn chặn các trang chỉ đọc khi IndexedDB lỗi; không nới bypass vì chưa có test chuyển từ trang chỉ đọc sang trang ghi trong lúc capture pending.
- Sửa capture engine và IndexedDB repository: khi raw snapshot cùng fingerprint còn tồn tại nhưng thiếu descriptor, trả `invalid-descriptor`/`MissingDescriptor` cả khi retry và trong nhánh `ConstraintError`. Giữ nguyên raw và descriptor khác, không tự phục hồi bằng bản thay thế. Thêm 2 unit tests cho snapshot mồ côi và race, 1 gate test cho đổi route child khi capture pending.
- Browser probe tạm đã gỡ: IndexedDB thật tạo/reuse cặp, resume sau reload, source đổi, hai tab đồng thời cùng capture ID, transaction abort không để record dở, snapshot mồ côi chặn capture/retry. `SecurityError`, `AbortError` và `QuotaExceededError` ở API capture được mô phỏng bằng factory/repository; quota thật và browser policy chặn IDB thật chưa tái hiện. Dữ liệu localStorage nguồn không bị probe ghi/xóa; record IndexedDB thử nghiệm không tự cleanup.
- Quyết định đề xuất trong `docs/supabase/import-staging-design.md`: tiếp tục fail closed ở quy mô hiện tại; guest RAM-only cần adapter cách ly, UX mất dữ liệu và test riêng nên chưa triển khai. Client navigation giữ root gate, còn direct load/reload phải đợi capture; chưa đo thời gian trên thiết bị chậm, chưa browser test gate retry với IDB bị chặn thật hoặc route transition khi capture pending. Chưa triển khai Auth/cloud/SQL hay Stage 2. Kiểm tra: `npm test` 115/115, TypeScript và ESLint đạt. Production build Webpack lần đầu vướng EPERM khi ghi `.next` trong sandbox; chạy lại cùng lệnh ngoài sandbox đạt. `git diff --check` đạt.

## 21/10/2026: Pre-Stage 2, Git checkpoint và chuẩn bị môi trường

- Kiểm tra `git status`, `git diff --stat`, file untracked và lịch sử: `master` bằng `origin/master` tại `1ce5246`; trước task chỉ còn sáu file modified của Stage 1B.3, không có file untracked/staged. Fixture quiz và orphan mistakes đã gộp ở `804631f`, Review v2 ở `a528d60`, tài liệu Supabase/capture/gate ở `1ce5246`; đề xuất một checkpoint mới cho phần còn lại thay vì sửa lịch sử commit cũ.
- Tạo `docs/supabase/environment-setup.md` để hướng dẫn Ju tạo project thử riêng, giữ URL/publishable key và secret đúng ranh giới, chuẩn bị CLI/Docker, migration local rồi remote dev, rollback thử, RLS với A/B và anon, cùng các quyết định phải duyệt trước Stage 2B. Đối chiếu tài liệu Supabase chính thức hiện hành. Không tạo project, `.env`, migration, SQL hay dependency; không chạy Auth/cloud/Stage 2B.
- Chỉ sửa tài liệu trong task này; giữ nguyên sáu file modified Stage 1B.3. `git diff --check` đạt. Không commit, push hoặc deploy.

## 22/10/2026: Stage 2A, thiết lập Supabase local chưa hoàn tất

- Xác minh Node.js `24.21.0`, npm `11.19.0`, Docker Client/Engine `29.9.2` và Docker Desktop `4.96.2`. Docker Engine ban đầu phản hồi ngoài sandbox; sandbox không có quyền truy cập named pipe.
- Bổ sung ignore rules cho `supabase/.temp/`, `.branches/`; `.env*` đã được ignore. Cài và pin Supabase CLI `2.121.0` trong devDependencies, cập nhật lockfile; chạy `npx supabase init` để tạo `supabase/config.toml` và `.gitignore` của CLI. Không có migration, seed hoặc credential gán trực tiếp trong cấu hình đang bật.
- `npx supabase start` không hoàn tất: Docker chuyển sang trả HTTP 500 và `Docker Desktop is unable to start`; đã ngắt lệnh treo, không reset/xóa dữ liệu. Cổng PostgreSQL `127.0.0.1:54322` đóng, chưa xác minh được các service local. Chưa chạy SQL draft, migration, Auth, cloud hay Stage 2B. Cần Ju xử lý Docker Desktop rồi kiểm tra lại Engine và khởi động local stack.
- Kiểm tra: `npm test` 115/115 đạt, `npm run lint` đạt, version CLI trong `package.json` và lockfile nhất quán, `git diff --check` đạt. Chưa chạy typecheck/build vì không đổi application code; chưa có kiểm thử SQL hoặc service do stack chưa khởi động.

## 22/10/2026: Thử lại Supabase local sau khi giải phóng dung lượng

- Xác nhận Docker Client/Engine đều `29.9.2`, `docker info` phản hồi; ổ C còn khoảng 41,1 GiB trước lần thử. Giữ nguyên cấu hình CLI, không thêm migration hoặc seed.
- Thử `npx supabase start` hai lần với output được lọc credentials: cả hai mã thoát 1; lần sau báo `DbSetupError` (`error running container: exit 1`). Docker Engine vẫn phản hồi, không còn container Supabase; ổ C còn khoảng 38,3 GiB sau khi tải image. Chưa xác định root cause bên trong Docker, chưa xác nhận PostgreSQL hoặc service nào. Không reset/xóa dữ liệu hay sửa cấu hình hệ thống; dừng trước Stage 2B.

## 22/10/2026: Chẩn đoán `DbSetupError` của Supabase local

- Tạo `docs/supabase/local-startup-diagnostics.md`. Một lần `npx supabase start --debug` với output lọc secrets và Docker events cho thấy PostgreSQL 17 đạt health check; helper Storage API `v1.82.1` thoát mã 1 với `Invalid package config /app/package.json`, rồi CLI dọn container. Chưa chứng minh vì sao file trong image không parse được; không suy diễn thiếu dung lượng, RAM hoặc lỗi WSL.
- Chỉ thu thập thông tin read-only và một lần khởi động debug được phép; không sửa cấu hình, image, volume, SQL hoặc dữ liệu. PostgreSQL 54322 vẫn đóng; Stage 2B chưa bắt đầu. `git diff --check` đạt.

## 22/10/2026: Recovery có kiểm soát cho Storage API image

- Xác minh không có container đang chạy; Docker có 13 images, 0 container và 0 local volume trước thao tác. Gắn tag backup `ju-study-hub/storage-api-diagnostic:before-repull` cho image cũ `sha256:ec2ad414...`. Registry xác nhận manifest `linux/amd64` `sha256:31c11d93...`; chỉ pull theo digest này, giữ tag gốc trỏ tới image cũ.
- Image theo digest có ID `sha256:31c11d93...` nhưng dùng chung 14 RootFS layers với backup. `/app/package.json` vẫn rỗng; Node `--check` độc lập báo `ERR_INVALID_PACKAGE_CONFIG`. Phép pull này không tạo bản filesystem độc lập, nên chưa phân biệt được lỗi upstream với cache/filesystem local. Không đổi tag gốc, không chạy Supabase, không xóa image/volume/database hoặc thay đổi source/config.
- Cập nhật `docs/supabase/local-startup-diagnostics.md`, gồm sửa nhận định cũ về manifest digest, config digest và Docker image ID. Cần Ju duyệt bước kiểm tra image trên host độc lập hoặc tải lại layer có kiểm soát trước khi thử thay tag và khởi động stack. `git diff --check` đạt; Stage 2B chưa bắt đầu.

## 22/10/2026: Kiểm tra điều kiện xác minh image trên host độc lập

- Xác nhận lại manifest `linux/amd64` `sha256:31c11d93...`; image backup `ec2ad414...` và reference theo digest `31c11d93...` đều `linux/amd64`, có cùng danh sách 14 RootFS layer theo thứ tự. Không suy ra lỗi upstream hoặc local cache chỉ từ ID/layers.
- Docker context `default` và `desktop-linux` đều trỏ tới cùng Engine ID Docker Desktop; không phát hiện host có image store độc lập được cấu hình. Không pull lại, không khởi động WSL hoặc tạo host mới. Kết quả file 0 byte và lỗi Node chỉ thuộc Engine hiện tại; phép thử độc lập chưa thực hiện, hai giả thuyết vẫn chưa xác định.
- Cập nhật báo cáo với điều kiện thiếu và hai hướng đọc thêm ít rủi ro để Ju chọn. Không sửa image/tag, volume, database, source, SQL hoặc CLI; dừng trước Stage 2B. `git diff --check` đạt.

## 22/10/2026: Stage 2B, chuẩn bị migration core để review

- Theo thông tin Ju cung cấp, Supabase local tối giản đã chạy PostgreSQL và Studio; Storage, Realtime, Analytics tạm tắt. Tạo `supabase/migrations/20261022100804_create_core_schema.sql` bằng `supabase migration new`, rồi viết bốn bảng core từ SQL draft và D1–D10. Chưa áp migration hoặc thay đổi database.
- Giữ PK/FK tới `auth.users`, RLS owner và tombstone; đổi Review round ID sang `text`, dùng trigger để đặt revision, audit/reset/clear timestamps phía server và yêu cầu operation UUID mới khi UPDATE. Giới hạn quyền UPDATE theo cột, không cấp DELETE cho client thông thường. Direct owner UPDATE vẫn có thể bỏ expected revision, nên CAS chưa được cưỡng chế tại database; RPC PoC thuộc Stage 3.
- Kiểm tra tĩnh: bốn bảng, bốn FK, bốn trigger, bốn lệnh bật RLS, 12 policies owner; không có grant/policy DELETE hoặc bảng practice/exam. `psql`, `pg_format`, `pgsanity` không có trong PATH; chưa parse/thực thi SQL bằng PostgreSQL. Cần Stage 2C thử migration trên database thử, RLS với A/B/anon, trigger/tombstone và direct UPDATE bypass. `git diff --check` đạt; không commit, push hoặc deploy.

## 22/10/2026: Stage 2C, kiểm chứng migration core và RLS local

- Xác nhận PostgreSQL Supabase local chưa có core tables, migration history hoặc Auth users; Storage, Realtime và Analytics tắt. `supabase start` được chạy khi tạm giữ migration để kiểm tra preflight; file được khôi phục với SHA-256 không đổi. Sau đó `npx --no-install supabase migration up --local` áp dụng migration một lần thành công, không reset database.
- Catalog xác nhận bốn bảng core, PK/FK/CHECK, RLS, 12 owner policies, trigger và grants. REST tests với hai Auth session A/B và role `anon` xác nhận isolation, chặn DELETE/sửa cột server-managed, revision/operation ID, tombstone và JSONB checks. Direct UPDATE cùng owner không kiểm tra expected revision và tái hiện lost update như giới hạn Stage 2B; Stage 3 cần RPC CAS và xem xét thu hồi direct UPDATE.
- Ghi ma trận PASS/FAIL/NOT TESTED cùng bằng chứng tại `docs/supabase/core-migration-validation.md`. Dữ liệu thử local còn 4 Auth users và 11 core rows; không xóa/reset. Không sửa migration, SQL draft hoặc application source; không commit, push hay deploy. `git diff --check` đạt.

## 22/10/2026: Stage 3A, thiết kế RPC CAS cho quiz progress

- Tạo `docs/supabase/cas-rpc-design.md` từ quyết định D6/D8, migration và kết quả Stage 2C: contract create/update/reset theo expected revision, operation ID, tombstone, row lock/transaction và trigger hiện hành.
- Ghi giới hạn `last_operation_id` chỉ nhận retry khi operation vẫn là cuối, phương án `SECURITY DEFINER` với role riêng/RLS và yêu cầu thu hồi direct INSERT/UPDATE trước khi gọi database-enforced CAS. Lập ma trận test Stage 3B/3C và các quyết định cần Ju duyệt.
- Chỉ sửa Markdown; chưa tạo hoặc thực thi SQL/migration, không đổi 4 Auth users và 11 rows test local. `git diff --check` đạt; chưa kiểm chứng RPC, quyền hay concurrency trên database. Không commit, push hoặc deploy.

## 22/10/2026: Stage 3B, thử triển khai RPC CAS bị chặn ở ownership

- Preflight local xác nhận PostgreSQL healthy, migration core đã áp, RLS bật và dữ liệu thử còn 4 Auth users, 11 core rows. Viết bản SQL cho `cas_quiz_progress` với role `NOLOGIN`/`NOBYPASSRLS`, RLS riêng và thu hồi direct quiz INSERT/UPDATE; không sửa migration core hoặc ba bảng khác.
- `supabase migration up --local` thất bại tại `ALTER FUNCTION ... OWNER TO studyhub_quiz_rpc` với SQLSTATE `42501` (`must be able to SET ROLE`). Kiểm tra read-only sau lỗi xác nhận transaction rollback: không có migration mới trong history, role/function/policies mới không tồn tại, direct write grants cũ vẫn còn và số row không đổi. Dừng, không thử phương án owner bypass RLS hoặc reset database.
- Giữ bản SQL dưới đuôi `.sql.stage3b-blocked` để CLI không tự áp lại khi khởi động local; ghi nguyên nhân và phương án membership tạm cần Ju review trong `docs/supabase/cas-rpc-design.md`. Chưa chạy test RPC hoặc Stage 3C. Không commit, push hoặc deploy.

## 22/10/2026: Thêm Database Session 7 từ bộ quiz RBAC và SQLi

- Trước task chưa có Database Session 7. Đối chiếu `session-7-rbac-sqli-quiz.md` và `.json`: 49 câu Q1–Q49 cùng thứ tự, 196 lựa chọn, đáp án, explanation và trang slide khớp hoàn toàn; không có câu thiếu hoặc ID nguồn trùng. Sao chép nguyên byte hai file vào `docs/` và `DB7.pdf` 33 trang vào `public/references/database-session-7-slides.pdf` (SHA-256 `ac84ede1ffcec06b1a92ced9b0f24ab0fd2636985e6d2f8551b0df7b2924374b`). Trường `pdf_page` trong JSON chỉ có ở 15 câu gốc và không phải trang slide; link nguồn dùng `page`, khớp Markdown.
- Tạo `data/database/session-7.ts` với 49 ID mới `db-s7-q001`–`db-s7-q049`, revision 1, giữ prompt, option, correct answer, explanation và topic từ nguồn. Escape `$1`/`$2` ở câu 25 cho `MathText` hiển thị ký hiệu SQL nguyên vẹn. Đăng ký chapter trong `data/database/index.ts` mà không đổi nội dung hoặc key storage của session khác; tổng toàn app từ 1028 lên 1077 câu. Không có Session 7 cũ để migrate: 0 giữ, 0 sửa, 0 bỏ, 49 thêm.
- `tests/session-7-reviewed.test.mjs` đối chiếu đủ hai nguồn và 49 link trang PDF; `tests/quiz-data.test.mjs` kiểm tra ID, schema, progress riêng và tham chiếu bookmark, Review, luyện bookmark, Thi thử theo chapter; `tests/subjects.test.mjs` kiểm tra registry. `npm test`: 117/117 đạt; ESLint, TypeScript `--noEmit --incremental false`, production build Webpack và `git diff --check` đạt.
- Browser production `localhost:3143`: quiz hiện 49 câu, câu 1 chấm đúng và link tới PDF trang 23, câu 2 giữ nháp sau reload, `$1`/`$2` ở câu 25 hiện nguyên vẹn, nhóm cuối 26–49 và câu 49 mở đúng; bookmark và chấm sai câu 49 tạo Review đúng Session 7. PDF trả HTTP 200. Chưa làm thủ công cả 49 câu trên browser; test tự động đã so toàn bộ nội dung. Không commit, push hoặc deploy.

## 22/10/2026: Thêm Database Session 8 từ bộ quiz Distributed Databases và CAP

- Trước task chưa có Database Session 8. Đối chiếu Markdown và JSON: 63 câu cùng thứ tự, 252 lựa chọn, đáp án, giải thích, topic và trang nguồn khớp; không có ID trùng hoặc câu thiếu. Sao chép nguyên byte hai file vào `docs/` và PDF 34 trang vào `public/references/database-session-8-slides.pdf` (SHA-256 `f7117a6c584d93378a15dd5cec03fa7d8ed2c9de9338a5b7c24b67d3c776e6f8`).
- Tạo `data/database/session-8.ts` với 63 ID mới `db-s8-q001`–`db-s8-q063`, revision 1; giữ nguyên nội dung từ nguồn và liên kết từng câu tới trang PDF được trích. Đăng ký chapter mà không đổi nội dung hoặc key storage của session khác. Tổng toàn app từ 1077 lên 1140 câu; 0 giữ, 0 sửa, 0 bỏ, 63 thêm trong Session 8.
- Test nguồn kiểm tra đầy đủ Markdown, JSON và dữ liệu TypeScript; test registry, ID, schema, progress, bookmark, Review, luyện bookmark và Thi thử đều đạt. Full suite 119/119 đạt; ESLint, TypeScript, production build Webpack và `git diff --check` đạt.
- Browser production `localhost:3144`: quiz hiện 63 câu; câu 1 chấm đúng và link trang 4, câu 2 giữ nháp sau reload, nhóm cuối 51–63 và câu 63 mở đúng. Bookmark câu 63 và chấm sai làm Review tăng một câu; PDF trả HTTP 200. Chưa làm thủ công cả 63 câu trên browser; test tự động đã so toàn bộ nội dung. Không commit, push hoặc deploy.

## 23/10/2026: Thêm Database Session 9 về MongoDB

- Trước task chưa có Database Session 9. Đối chiếu Markdown và JSON: 62 câu cùng thứ tự, 248 lựa chọn, đáp án, giải thích, topic và trang nguồn khớp; không có ID trùng hoặc câu thiếu. Sao chép nguyên byte hai file vào `docs/` và PDF 43 trang vào `public/references/database-session-9-slides.pdf` (SHA-256 `32e2607955c8b841b8e6c6ad85964b20bb5ad80a8fbf1210ab14b8861287453b`).
- Tạo `data/database/session-9.ts` với 62 ID nguồn `db-s9-q001`–`db-s9-q062`, revision 1; giữ nguyên nội dung hiển thị và link trang PDF. Escape 92 ký tự `$` của toán tử MongoDB cho `MathText` hiển thị nguyên vẹn. Đăng ký chapter mà không đổi nội dung hoặc key storage session khác. Tổng toàn app từ 1140 lên 1202 câu; 0 giữ, 0 sửa, 0 bỏ, 62 thêm trong Session 9.
- Test nguồn đối chiếu Markdown, JSON và TypeScript; test registry, ID, schema, progress, bookmark, Review, luyện bookmark và Thi thử đều đạt. Full suite 121/121 đạt; ESLint, TypeScript, production build Webpack và `git diff --check` đạt.
- Browser production `localhost:3145`: quiz hiện 62 câu; câu 1 chấm đúng và link trang 6, câu 2 giữ nháp sau reload, toán tử `$group`/`$lookup`/`$size` hiện nguyên vẹn, nhóm cuối 51–62 và câu 62 mở đúng. Bookmark và chấm sai câu 62 làm Review tăng một câu; PDF trả HTTP 200. Chưa làm thủ công cả 62 câu trên browser; test tự động đã so toàn bộ nội dung. Không commit, push hoặc deploy.

## 19/11/2026: Bước 1, đồng bộ tài liệu và metadata với source

- Sửa ba chỗ lệch với source: `docs/multi-subject-architecture.md` ghi Database Session 1–9 (trước là 1–6) và đổi ngày cập nhật; `README.md` ghi baseline 121/121 test, 1202 câu (Blockchain 653, Database 549) thay cho 65/65; `app/layout.tsx` đổi metadata từ "Create Next App" sang "Ju Study Hub" kèm mô tả tiếng Việt. Không đổi logic, route, dữ liệu hay key storage.
- Bổ sung phần bản đồ dự án vào `CLAUDE.md` (stack, nội dung học, route, storage, trạng thái Supabase, test, nợ kỹ thuật) và gỡ mục tài liệu lệch khỏi danh sách nợ.
- `npm test` 121/121 đạt; ESLint, TypeScript `--noEmit --incremental false`, production build Webpack và `git diff --check` đạt. Production `next start` trả `<title>Ju Study Hub</title>` ở `/` và `/subjects/database`. Chưa kiểm tra trên tab trình duyệt thật. Không commit, push hoặc deploy.

## 19/11/2026: Bước 2, gom catalog dùng chung và build tĩnh route môn

- Tạo `data/catalog.ts` với `subjectSections`, `reviewCatalog`, `bookmarkCatalog` dựng một lần từ registry. `app/review`, `app/bookmarks`, `app/bookmarks/practice` và `data/exam-catalog.ts` dùng module này thay cho bốn đoạn dựng lặp; `examSections` giờ là `subjectSections`. Không đổi ID, thứ tự, nội dung câu hay key storage; `/bookmarks` vẫn chỉ gửi prompt và ID xuống client.
- Thêm `generateStaticParams` và `dynamicParams = false` cho `/subjects/[subjectId]` và `/subjects/[subjectId]/[chapterId]`. Build cho thấy hai trang môn và 17 trang chapter là SSG (●). ID không tồn tại trả 404 ở tầng router; `notFound()` trong page được giữ nguyên.
- Quiz `/quiz/[subjectId]/[chapterId]` vẫn là ƒ (dynamic) vì đọc `searchParams`. Chuyển sang tĩnh cần đổi cách đọc `?questionId=` sang client, chạm vào `useQuizProgress`, nên để thành task riêng.
- Thêm 2 test trong `tests/subjects.test.mjs` (catalog dẫn xuất khớp registry, `generateStaticParams` khớp registry). `npm test` 123/123, ESLint, TypeScript `--noEmit --incremental false`, production build Webpack và `git diff --check` đạt.
- Browser production `localhost:3151`: các route hợp lệ trả 200; `/subjects/database/chapter-2`, `/subjects/missing`, `/subjects/constructor`, `/subjects/__proto__` trả 404. Chấm sai câu 1 Session 9 làm Ôn câu sai thành (1); bookmark hiện ở `/bookmarks` với đúng môn, chapter, prompt; Review bắt đầu lượt và ghi `review-state:v2`; luyện bookmark ghi `bookmark-practice:v1`; Thi thử liệt kê 2 môn, chapter đầy đủ và "Toàn bộ (653 câu)". Chưa kiểm tra mobile, keyboard hay reduced motion (không đổi UI). Không commit, push hoặc deploy.

## 19/11/2026: Bước 3, tải lười ngân hàng câu hỏi cho các trang dùng catalog

- Đo trước khi sửa (production, `next start`): `/review`, `/bookmarks/practice`, `/exam`, `/exam/attempt` mỗi trang khoảng 1,24 MB HTML thô (235 KB gzip) vì nhúng toàn bộ 1202 câu kèm đáp án; `/bookmarks` 350 KB thô (50 KB gzip). Bấm link từ trang chủ sang `/exam` tải `/exam?_rsc=` 230 KB gzip (1,16 MB giải nén). Giả thuyết trang chủ tự prefetch các trang này không được xác nhận (không thấy request prefetch).
- Thêm `lib/lazy-resource.ts` (tải một lần, chia sẻ request đồng thời, không cache lỗi), `hooks/useLazyResource.ts` và `components/LazyCatalog.tsx` (bốn wrapper, trạng thái đang tải và lỗi có nút Thử lại). Năm trang trong `app/` chỉ render wrapper. Bốn component `ReviewMistakes`, `BookmarkPractice`, `BookmarkedQuestions`, `ExamApp` không đổi và vẫn nhận đủ catalog, nên ngữ nghĩa "câu không còn trong ngân hàng" không đổi. Không đổi ID, key storage hay schema.
- Sau khi sửa: HTML năm trang còn khoảng 7 KB thô (2,4 KB gzip). Catalog nằm trong một chunk `660.*.js` (894 KB thô, 217 KB gzip), tên có hash. Tổng byte tải lần đầu cho một trang gần như không giảm (230 KB chuyển thành 217 KB); lợi ích là chunk dùng chung và cache được giữa các trang, còn RSC mỗi trang chỉ khoảng 1,7 KB.
- Thêm `tests/lazy-catalog.test.mjs` (hành vi tải một lần và thử lại sau lỗi; kiểm tra trang không import ngân hàng, chỉ `LazyCatalog` dùng `import()`), cập nhật test trang bookmark. `npm test` 126/126, ESLint, TypeScript, production build Webpack đạt.
- Browser production: chặn chunk thì hiện thông báo lỗi và nút Thử lại, khôi phục rồi bấm thì tải được và trang đúng; sang `/review` sau đó không tải lại chunk (RSC 1,7 KB). Tải đầy đủ `/review`, `/bookmarks`, `/bookmarks/practice`, `/exam`: chấm sai, bookmark, Review, luyện bookmark đúng; Thi thử tạo đề 10 câu Database, nộp (2 đúng, 8 sai), kho câu sai tăng từ 2 lên 10, `mistakesApplied` bật, tải lại `/exam/attempt` khôi phục kết quả. Chưa kiểm tra mobile, keyboard hay reduced motion cho trạng thái đang tải và lỗi (không dùng style mới ngoài lớp sẵn có của `StorageBootstrapGate`). Không commit, push hoặc deploy.

## 19/11/2026: Bước 4, build tĩnh trang quiz

- Trang `/quiz/[subjectId]/[chapterId]` trước đó là ƒ (dynamic) vì đọc `searchParams`. Thêm `generateStaticParams` và `dynamicParams = false`, bỏ `searchParams` khỏi trang. Tạo `components/QuizChapter.tsx` (client, trong `Suspense`) đọc `?questionId=` bằng `useSearchParams` rồi mount `QuizRunner` với giá trị đó; thêm `questionIdFromSearchParams` vào `lib/quiz-progress.ts` (chỉ chấp nhận đúng một tham số không rỗng; trước đây mảng tham số bị bỏ qua, giờ tham số lặp cũng bị bỏ qua, cùng kết quả). `useQuizProgress` và `QuizRunner` không đổi.
- Viết test trước: `questionIdFromSearchParams` (thất bại cho tới khi cài đặt) và test hook cho tình huống URL bị xóa `questionId` sau khi người học tự chuyển câu, ở cả hai thứ tự (đạt ngay, xác nhận hook an toàn khi `useSearchParams` thấy tham số thành null). Test trang quiz được viết lại: kiểm tra `generateStaticParams` khớp registry, `dynamicParams = false`, trang không chứa `searchParams`; kiểm tra `key` của Runner đổi theo chapter. `npm test` 128/128, ESLint, TypeScript, production build Webpack và `git diff --check` đạt. Bảng route của build không còn route ƒ; 17 trang quiz là SSG.
- Production `next start`: các trang quiz hợp lệ trả 200 với `x-nextjs-cache: HIT` và `s-maxage=31536000`; `/quiz/database/chapter-2`, `/quiz/missing/x`, `/quiz/constructor/session-1` trả 404. Kích thước HTML không đổi (170 KB thô, 19 KB gzip) vì props câu hỏi vẫn nằm trong HTML. HTML tĩnh chỉ chứa màn hình của `StorageBootstrapGate` cả trước lẫn sau thay đổi, nên cây quiz render ở client không làm mất nội dung hiển thị ban đầu.
- Browser (production, `localhost:3154`): mở link `?questionId=db-s9-q005` hiện Câu 5; chuyển câu bằng tay xóa tham số khỏi URL và không nhảy ngược (5, 6, 7); mở không tham số khôi phục Câu 7 với trạng thái đã chấm; mở `?questionId=db-s9-q003` khi đã có tiến độ hiện Câu 3 và giữ đáp án câu 7; `history.pushState` đổi sang `?questionId=db-s9-q010` khi đang mount chuyển sang Câu 10; tham số lặp hoặc ID không tồn tại giữ Câu 10; bấm "Mở câu hỏi" từ `/bookmarks` (điều hướng client) mở Câu 10 dù vị trí lưu là Câu 7, RSC 18 KB. Chưa kiểm tra mobile, keyboard hay reduced motion cho fallback "Đang tải bài quiz..." (dùng lớp Tailwind như các trạng thái tải khác), và chưa chạy lại Review, luyện bookmark sau bước này vì không đổi file nào của chúng. Không commit, push hoặc deploy.

## 20/11/2026: Stage 3B, gỡ chặn RPC CAS và diễn tập migration

- Preflight chỉ đọc trên Supabase local (PostgreSQL 17.11) xác nhận nguyên nhân lỗi `42501`: `postgres` là `CREATEROLE`, không phải superuser, `createrole_self_grant` rỗng, nên chỉ có `ADMIN OPTION` chứ không có `SET` trên role vừa tạo; `postgres` cũng có `BYPASSRLS`. Đối chiếu tài liệu PostgreSQL 17 (ALTER FUNCTION, GRANT, `createrole_self_grant`).
- Đổi tên `20261022175648_quiz_progress_cas_rpc.sql.stage3b-blocked` thành `.sql` và sửa ba chỗ: cấp rồi thu hồi `SET` và `CREATE` quanh `ALTER FUNCTION ... OWNER`; đưa `REVOKE/GRANT` quyền function lên trước lệnh đổi owner (lỗi thứ tự phát hiện khi đọc lại, lần trước dừng sớm nên chưa lộ); thêm hàm `public.studyhub_current_uid()` thay `auth.uid()` vì `postgres` không cấp được `USAGE` trên schema `auth` (diễn tập lộ ra `permission denied for schema auth`). `create role` bọc kiểm tra `pg_roles` để chạy lại được sau `db reset`.
- Diễn tập: chạy trọn migration trong một transaction, kiểm tra catalog, smoke test RPC (applied, already_applied, conflict, reset và tombstone, từ chối input sai, từ chối INSERT/UPDATE trực tiếp, anon và authenticated không gọi được thứ không được phép) rồi ROLLBACK. Tất cả đạt, thoát mã 0 với `ON_ERROR_STOP`. Sau rollback: role và function không tồn tại, lịch sử migration chỉ có core, 4 Auth users và rows `2|3|3|3` nguyên vẹn. Kịch bản diễn tập nằm ngoài repo (scratchpad).
- **Chưa áp migration và chưa chạy Stage 3C.** Lý do: Windows đang giữ chỗ dải cổng `54213-54312` và `54313-54412`, trùm lên `54321-54329`, nên Docker không bind cổng và CLI báo `ECONNREFUSED 127.0.0.1:54322` (cũng chặn REST với JWT thật). Việc sửa là thay đổi hệ thống hoặc cấu hình dự án nên chờ Ju quyết định. Đã chạy `supabase start` (không reset, không `--no-backup`); không đổi cấu hình, không commit, push hoặc deploy.
- Không đổi code ứng dụng; chỉ đổi SQL migration và tài liệu, nên không chạy lại `npm test`, lint, build.

## 20/11/2026: Stage 3B, áp migration RPC CAS vào database local

- Ju chạy `net stop winnat` rồi `net start winnat` (Administrator). Dải cổng bị Windows giữ chỗ biến mất (`netsh ... excludedportrange` chỉ còn các dải không liên quan), container tự publish lại `54321` đến `54324`, CLI nối được. Không đổi `config.toml`.
- Trước khi áp: lịch sử chỉ có bản core, role và function chưa tồn tại, 4 Auth users và rows `2|3|3|3`; `supabase migration list --local` cho thấy `20261022175648` đang chờ. Áp bằng `supabase migration up --local` (không reset, không `--no-backup`): thành công, lịch sử ghi bản RPC với 23 câu lệnh, `migration list` khớp local và remote.
- Catalog sau khi áp khớp kết quả diễn tập: `cas_quiz_progress` thuộc `studyhub_quiz_rpc` (`SECURITY DEFINER`, `search_path=""`), `studyhub_current_uid` thuộc `postgres`; chỉ `authenticated` và role hàm có `EXECUTE` trên RPC, chỉ role hàm có `EXECUTE` trên hàm trợ giúp; `anon` và `service_role` không có; role hàm `NOLOGIN`, `NOINHERIT`, `NOBYPASSRLS`, không có `CREATE` trên `public`; `postgres` không còn `SET` trên role hàm; `authenticated` chỉ có `SELECT` trên `quiz_progress` (không INSERT/UPDATE cấp bảng hay cột); `bookmarks`, `mistakes`, `review_rounds` giữ nguyên quyền ghi trực tiếp. Dữ liệu `4|2|3|3|3` nguyên vẹn.
- **Chưa chạy Stage 3C** (hai connection đồng thời, REST/RPC với JWT thật của hai user, owner khác, áp lại từ đầu sau `db reset`, lost response), nên chưa gọi là database-enforced CAS. Chỉ có smoke test một session ở bước diễn tập. Không đổi code ứng dụng; không chạy lại `npm test`, lint, build. Không commit, push hoặc deploy.

## 20/11/2026: Stage 3C, kiểm chứng RPC CAS trên Supabase local

- Viết `supabase/verification/stage3c-cas-rpc.mjs` (không nằm trong `tests/` nên `npm test` không cần database; không thêm dependency). Script từ chối API không phải localhost, không in key hay mật khẩu, tạo hai user Auth thử mới (`stage3c-*@example.com`), gọi RPC qua REST với JWT thật, và tự dọn. Bốn user và 11 row có sẵn không bị đụng tới.
- Kết quả (chạy ba lần, lần cuối đầy đủ): 25 PASS, 1 LIMIT, 1 N/A, 0 FAIL. Gồm: 25 tranh chấp tạo và 20 tranh chấp cập nhật (6 request song song) luôn đúng một bên thắng; hai kết nối `psql` giữ khóa thì bên sau chờ khoảng 2,2 giây rồi `conflict`; 22 lời gọi sai đầu vào bị từ chối và không ghi gì; retry và mất response cho `already_applied`; reset và tombstone đúng; ghi trực tiếp INSERT, upsert, PATCH, DELETE dưới owner đều `42501`; `anon`, `service_role` và hàm trợ giúp bị từ chối; kiểm kê đường ghi chỉ còn vùng tin cậy cùng role hàm; mô phỏng áp lại từ đầu trên database tạm đạt.
- LIMIT (B06c): dùng lại operation ID cũ ở revision hiện tại được coi là ý định mới, đúng giới hạn đã nêu (không có sổ idempotency). N/A (C02c): `pg_graphql` không bật nên không có đường GraphQL.
- Đối chứng âm (N01): cùng phép thử giữ khóa cho `applied:2 / conflict:2` với RPC thật và `applied:2 / applied:3` (lost update) với biến thể cố ý bỏ `FOR UPDATE` và điều kiện revision, nên bộ test phát hiện được lỗi. Lượt chạy đầu có R01 lỗi do hàm `auth.uid()` giả trong phần mô phỏng chỉ đọc một dạng claim; đã sửa cho giống bản thật và chạy lại toàn bộ.
- Kiểm tra độc lập sau khi chạy: số row `4|2|3|3|3`, không còn user `stage3c-*`, row `subject_id = 'stage3c'` hay database `stage3c_fresh`; lịch sử migration vẫn hai bản.
- Ghi kết quả, giới hạn và phần chưa kiểm chứng ở `docs/supabase/cas-rpc-validation.md`; cập nhật `cas-rpc-design.md` và `CLAUDE.md`. Sửa một câu sai ở bản trước: `supabase start` áp migration đang chờ khi thực sự khởi động database, chỉ không áp khi stack đã chạy sẵn.
- Chưa kiểm chứng: `supabase db reset` thật (chỉ mô phỏng, vì sẽ xóa dữ liệu thử), cloud, pooler, tải lớn, JWT hết hạn; ba bảng core còn lại chưa có RPC. Không đổi code ứng dụng nên không chạy lại `npm test`, lint, build. Không commit, push hoặc deploy.

## 20/11/2026: Stage 4A, chuẩn bị cấu hình đăng nhập Google

- Ju duyệt gói khuyến nghị cho Stage 4: A1 Supabase local trước, B1 giữ phiên client-only (chỉ `@supabase/supabase-js`, không `proxy.ts`), C1 khóa riêng theo tài khoản với tiền tố khác `ju-study-hub:`, D1 chỉ Google trên giao diện, E chỉ thêm `supabase-js` (ở 4D). Ghi vào `docs/supabase/auth-setup.md`. Chia 4A đến 4E; mỗi task dừng để Ju review.
- `supabase/config.toml`: thêm `[auth.external.google]` với `client_id` và `secret` đọc từ biến môi trường, **`enabled = false`** trong file commit (không biết CLI có chịu Google bật mà thiếu giá trị hay không; để stack local hiện có vẫn khởi động được); sửa `additional_redirect_urls` từ `https://127.0.0.1:3000` (https, sai với dev) thành hai URL callback đầy đủ `http://127.0.0.1:3000/auth/callback` và `http://localhost:3000/auth/callback`. Container Auth đang chạy vẫn giữ danh sách cũ, nên thay đổi chỉ có hiệu lực sau khi dừng và khởi động lại stack; mình chưa làm việc đó.
- `.gitignore`: thêm `!.env.example` (trước đó `.env*` chặn cả mẫu). Thêm `.env.example` (hai biến `NEXT_PUBLIC_SUPABASE_*`, bỏ trống một giá trị) và `supabase/.env.example` (hai biến Google). Không có giá trị giống secret; `.env`, `.env.local`, `supabase/.env` vẫn bị bỏ qua (`git check-ignore`).
- Viết `docs/supabase/auth-setup.md`: checklist Ju tạo OAuth client (Web application, redirect URI `http://127.0.0.1:54321/auth/v1/callback`), điền `supabase/.env`, bật `enabled = true`, dừng và khởi động lại stack (không `--no-backup`), lệnh kiểm tra không lộ secret (chỉ in độ dài), phương án dự phòng cho vị trí file `.env`. Cập nhật `environment-setup.md` và `CLAUDE.md`.
- Kiểm tra: `supabase status` báo `CliConfigParseError` khi cố ý làm hỏng TOML và đọc được file thật sau khi sửa, nên cú pháp hợp lệ; lệnh kiểm tra container Auth đã thử trên stack hiện tại (cho `0` vì chưa có giá trị); `/auth/v1/settings` hiện `google: false`.
- Không xác minh được: CLI đọc file `.env` ở đâu (`supabase status` và `supabase start` khi stack đang chạy không kiểm tra cấu hình, thử với biến không tồn tại vẫn không báo lỗi; không dừng stack vì cổng Windows từng bị chặn) và hành vi khi Google bật mà thiếu giá trị. Cả hai ghi rõ là chưa xác minh trong tài liệu. Chưa tạo OAuth client (việc của Ju), chưa đăng nhập thật. Không đổi code ứng dụng, không cài dependency, không đụng database; không commit, push hoặc deploy.

## 20/11/2026: Stage 4A hoàn tất, Ju bật Google trên Supabase local

- Ju tạo Google OAuth client (Web application, redirect URI `http://127.0.0.1:54321/auth/v1/callback`), điền `supabase/.env`, đổi `enabled = true` trong `[auth.external.google]`, dừng và khởi động lại stack. Kết quả lệnh kiểm tra Ju gửi: `enabled=true`, độ dài Client ID 73 và Secret 36 (gồm ký tự xuống dòng, tức 72 và 35 ký tự), danh sách redirect là hai URL `/auth/callback`. Không có secret nào xuất hiện trong chat.
- Mình kiểm tra thêm phía Supabase, không cần đăng nhập Google: `GET /auth/v1/settings` báo `google: true`; `GET /auth/v1/authorize?provider=google` trả 302 sang `accounts.google.com/o/oauth2/v2/auth` với `response_type=code`, `scope=email profile`, Client ID 72 ký tự và `redirect_uri` đúng `http://127.0.0.1:54321/auth/v1/callback` (khớp từng ký tự với URI đã đăng ký), cùng kết quả cho cả hai origin dev.
- Sau khi khởi động lại stack: 4 Auth users và rows `4|2|3|3|3` nguyên vẹn, hai migration và RPC còn nguyên, mọi container khỏe, cổng `54321` đến `54324` publish bình thường. `supabase/.env` bị Git bỏ qua và không được theo dõi.
- Xác minh được điều trước đó ghi là chưa chắc: CLI **đọc `supabase/.env`** cho `env(...)` trên máy này. Cập nhật `auth-setup.md` (bảng trạng thái, bước 4 và 7, mục chưa xác minh, mục đã kiểm tra), chú thích trong `config.toml` (không còn "để tắt trong file commit") và `CLAUDE.md`.
- Vẫn chưa xác minh: đăng nhập Google thật đến cùng (chỉ Ju làm được); việc danh sách redirect từ chối `redirect_to` lạ (`state` của luồng PKCE là giá trị đục nên không đọc được từ ngoài, chỉ lộ ra ở bước callback); CLI có khởi động được khi Google bật mà thiếu giá trị (nên máy mới phải tạo `supabase/.env` trước `supabase start`). Không đổi code ứng dụng, không cài dependency, không đụng database; không commit, push hoặc deploy.

## 20/11/2026: Stage 4B, hàm thuần tách dữ liệu theo danh tính

- Thêm `lib/identity.ts` (kiểu `Identity` khách hoặc tài khoản, `identityFromUserId`, `isValidIdentity`, `physicalKey`, `parseAccountKey`, `logicalKeyOf`, `matchesStorageEvent`) và `lib/scoped-storage.ts` (`scopedStorage(base, resolveIdentity)` bọc một `StudyStorage`). Không phụ thuộc window, React hay SDK; **không file nào của ứng dụng import chúng**, nên hành vi ứng dụng không đổi.
- Quy tắc: khóa khách đi qua nguyên vẹn; khóa tài khoản là `ju-study-hub-account:<userId>:<khóa logic>` với `userId` là UUID chữ thường, cố ý không bắt đầu bằng `ju-study-hub:` vì cổng Stage 1 coi khóa lạ dưới tiền tố đó là lỗi và chặn app; danh tính được đọc ở mỗi lần gọi; danh tính hỏng ném lỗi trước khi chạm storage và không bao giờ rơi về khách; khóa dưới tiền tố tài khoản và khóa không phải chuỗi bị từ chối; lỗi của storage nền đi qua nguyên vẹn.
- Viết test trước (`tests/identity-storage.test.mjs`, 10 test, thất bại khi chưa có module). Gồm: khóa khách (quét mọi chuỗi `ju-study-hub:` trong mã nguồn cộng khóa cố định) đi qua từng byte, kể cả giá trị không phải JSON, rỗng, nhiều byte và có ký tự điều khiển; không khóa hiện có nào dùng tiền tố tài khoản và chỉ `lib/identity.ts` nhắc tới nó; `readRawSource` của Stage 1 trả `complete` và không chụp dữ liệu tài khoản khi có cả khóa khách và khóa hai tài khoản; khách và hai tài khoản cô lập kể cả khi xóa; đổi danh tính giữa chừng không trộn và không xóa dữ liệu bên kia; 15 danh tính hỏng đều ném lỗi mà storage không bị gọi; ánh xạ khóa và sự kiện `storage` khớp đúng chủ sở hữu.
- Kiểm tra bằng đột biến: đổi tiền tố sang `ju-study-hub:account:` (5 test thất bại), bỏ `userId` khỏi khóa (4), cho danh tính hỏng rơi về khách (1), bỏ từ chối tiền tố dành riêng (1); khôi phục thì 10/10, file giống hệt bản gốc. Lượt đầu 2 test thất bại do chính test: `assert.throws(..., Error)` so lớp `Error` khác realm với mã chạy trong `vm`; đã đổi sang so khớp thông điệp lỗi.
- `npm test` 138/138, ESLint và TypeScript `--noEmit --incremental false` đạt. Không chạy production build và không kiểm tra browser vì không có thay đổi nào chạm tới ứng dụng (module chưa được import). Cập nhật `docs/storage-architecture.md` (mục mới kèm 5 việc còn lại cho 4C), `docs/supabase/auth-setup.md`, `CLAUDE.md`. Không đổi khóa hay schema dữ liệu đã lưu, không cài dependency, không đụng database; không commit, push hoặc deploy.

## 20/11/2026: Stage 4C, nối danh tính vào lớp lưu trữ, cổng khởi động và listener

- `lib/storage.ts`: `localStudyStorage` giờ là `scopedStorage(browserStorage, getActiveIdentity)`; `browserStorage` (localStorage trần) là private. 9 module cũ vẫn import `localStudyStorage` và không phải sửa. Thêm `lib/active-identity.ts` (đặt một lần trước khi component đọc storage; đọc sớm hoặc đổi tại chỗ thì ném lỗi), `lib/identity-source.ts` (nguồn danh tính; hiện luôn là khách; khóa `jsh-dev-identity` chỉ ở development) và `sameIdentity` trong `lib/identity.ts`.
- `StorageBootstrapGate`: chụp thô, rồi xác định danh tính, rồi mới mount con; danh tính lỗi thì chặn dữ liệu, hiện thông báo và Thử lại, không rơi về khách; sau khi mở, theo dõi đổi danh tính ở tab khác và tải lại khi khác hoặc không đọc được. Bốn listener `storage` (`BookmarkedQuestions`, `ExamApp`, `LevelProgress`, `QuizRunner`) dùng `matchesStorageEvent(getActiveIdentity(), ...)`.
- Viết test trước: `tests/active-identity.test.mjs` (10 test, gồm hai chốt chặn quét mã nguồn: chỉ `storage.ts`, bản chụp thô và `identity-source.ts` được nhắc tới `localStorage`; bốn listener không so khóa thô) và viết lại `tests/storage-bootstrap-gate.test.mjs` (hợp đồng thứ tự mới, danh tính lỗi, kết quả muộn bị hủy, phát hiện đổi danh tính). Cập nhật phần dựng môi trường của `storage`, `bookmarks`, `mistakes`, `review-mistakes`, `bookmarked-questions` bằng helper `tests/helpers/load-storage.mjs`; phần khẳng định giữ nguyên. Lần đầu 35 test cũ thất bại đúng như dự đoán vì `storage.ts` bắt đầu import module danh tính.
- Đột biến (4 lần): bỏ lớp danh tính trong `storage.ts` (2 test thất bại), cổng rơi về khách khi danh tính lỗi (1), cho đổi danh tính tại chỗ (1), listener so khóa thô trở lại (1); khôi phục thì 158/158. `npm test` 158/158, ESLint và TypeScript đạt, production build đạt và mọi route tĩnh giữ nguyên.
- Bản build: chuỗi `jsh-dev-identity` có 0 lần trong `.next/static` lẫn `.next/server` (đối chứng: tiền tố tài khoản có trong 4 file bundle).
- Browser, production (`127.0.0.1:3160`), cố ý đặt `jsh-dev-identity` để chứng minh bị bỏ qua: quiz, bookmark, Review, luyện bookmark, Thi thử (10 câu, 4 đúng 6 sai, kho câu sai 1 lên 7), khôi phục sau tải lại, tiến độ chapter đều đúng, chỉ có khóa gốc của khách, không có khóa tài khoản, bản chụp thô không lỗi.
- Browser, development (dev server của Ju ở `127.0.0.1:3000`, giữ nguyên tiến trình): khách, A và B có ba vùng riêng, đổi qua lại không trộn, bookmark của A không rò sang B hay khách; tab khác đổi danh tính thì tab này tự tải lại và chạy với tư cách mới (phân biệt bằng số câu sai, vì tiến độ "1/62" giống nhau giữa khách và A); listener: sự kiện của khóa chính chủ làm mới (1 lần đọc), của B hoặc của khách bị bỏ qua (0), khóa không liên quan (0), `null` làm mới (1); tab cùng danh tính tự cập nhật tiến độ 1/62 lên 2/62 không tải lại; danh tính hỏng chặn dữ liệu, sửa rồi Thử lại thì mở được. Dọn: xóa 8 khóa của mình (không dùng `clear()`), không đụng tiến trình dev của Ju.
- Sự cố trong lúc kiểm thử: `localStorage.clear()` bị chặn vì origin `127.0.0.1:3000` có thể chứa dữ liệu thật của Ju; mình kiểm tra chỉ đọc (0 khóa), tránh ghi đè, và nhận ra hai khóa xuất hiện sau đó chính là do script đầu của mình (kết quả `undefined` vì `return` cấp cao nhất). Phát hiện có từ Stage 1: trên `http://192.168.x.x` không có `crypto.subtle` nên bản chụp thô lỗi và app không mở được dữ liệu. Chưa kiểm chứng: đăng nhập thật (4D), Safari và Firefox, mobile, bàn phím, reduced motion cho màn hình lỗi danh tính (dùng cùng lớp style với các màn hình lỗi sẵn có). Không đổi key hay schema khách, không cài dependency, không đụng database; không commit, push hoặc deploy.

## 01/12/2026: Thêm câu hỏi NoSQL lý thuyết: Session 9 (cập nhật), Session 10 (Redis + Cassandra), Session 11 (Neo4j)

- Phạm vi theo yêu cầu của Ju: NoSQL chỉ thi lý thuyết, nên câu mới chỉ hỏi lý thuyết và bám slide `DB9_MongoDB.pdf`, `DB10_Redis_Cassandra.pdf`, `DB11_Neo4j.pdf`; dùng `Quiz_6_NoSQL.pdf` làm guideline độ khó. 30 câu của Quiz 6 được thêm đúng chapter, giữ nguyên chữ và thứ tự đáp án (MongoDB 9, Session 10 có 16, Neo4j 5); câu 7 và 19 (so sánh nhiều loại DB) nằm ở mục "Choosing among NoSQL families" của Session 10.
- Session 9: bỏ 10 câu mục "Hands-on lab and applied MQL" (`db-s9-q053` đến `q062`, ID không dùng lại), thêm 22 câu mới (`db-s9-q063` đến `q084`, 9 câu từ Quiz 6), còn 74 câu, revision 1 lên 2. 52 câu giữ nguyên nội dung (so sánh với bản cũ: giống hệt). Kiểm tra code và test: tiến độ bỏ câu đã mất, câu sai và Review bỏ qua, bookmark hiện là câu đã bị xóa.
- Session 10 (`session-10`): 83 câu mới, gồm Redis (key-value, RDB/AOF, 5 kiểu dữ liệu, TTL, cache-aside, eviction, session), Cassandra (wide-column, ring, partition/clustering key, query-first, LSM, tunable consistency) và bảng so sánh slide 4.10. Session 11 (`session-11`): 49 câu mới (property graph, Cypher ở mức khái niệm, đường đi và recommendation, khi nào dùng graph).
- Đã cân độ dài đáp án ở các câu mới tự viết (124 câu): đáp án đúng là câu dài nhất ở 31% số câu, vị trí A đến D chia đều; một số đáp án sai được thêm cụm trung tính để dài hơn. Câu của Quiz 6 và 52 câu cũ không đổi.
- Thêm `docs/session-{10,11}-*.md|json`, cập nhật `docs/session-9-*`, PDF slide `database-session-{10,11}-slides.pdf`, `tests/session-{10,11}-reviewed.test.mjs`, cập nhật baseline trong `tests/quiz-data.test.mjs` và danh sách chapter trong `tests/subjects.test.mjs`. Tổng toàn app 1202 lên 1346 câu.
- Kiểm tra: `npm test` 192/192, TypeScript, ESLint và `next build --webpack` đạt. Chưa kiểm tra trên browser. Chưa kiểm chứng: câu hỏi Neo4j mục "Graph algorithms" chỉ ở mức tên (slide ghi không bắt buộc).

## 07/12/2026: Tách quiz Blockchain "Chapter 1 + 2" thành Session 1 và Session 2 theo slide

- Theo yêu cầu của Ju: thay chapter `chapter-1` (25 câu, không bám slide) bằng hai chapter mới bám `Session01-slides.pdf` (41 trang) và `Session02-slides.pdf` (48 trang, đọc trên Drive của thầy). `session-1` có 39 câu (`bc-s1-q01` đến `q39`), `session-2` có 61 câu (`bc-s2-q01` đến `q61`), revision 0, `source` dạng "Session N, slide M" như Session 5 đến 8. Tổng toàn app 1346 lên 1421 câu.
- Cover: S1 có câu cho 22 slide (p6 đến p39), S2 cho 33 slide (p6 đến p45). Chưa có câu riêng: S1 p4 (lộ trình môn), p20 (cài wallet, app giả), p33 đến p35 (các bước lab); S2 p4 (ôn lại buổi 1), p39 (lộ trình), p46 (bài về nhà); các slide chỉ có sơ đồ (S1 p7, p22; S2 p14, p22) được hỏi qua nội dung chữ liên quan. Thuật ngữ giữ tiếng Anh; 25 công thức `$...$` đã render thử bằng KaTeX, 0 lỗi.
- Cân đáp án: vị trí đúng chia đều a đến d (S1 10/10/10/9, S2 16/14/16/15); viết lại distractor ở 46 câu để đáp án đúng không dài hơn hẳn. Không dùng "tất cả các ý trên".
- File: thêm `data/blockchain/session-1.ts`, `session-2.ts`; sửa `data/blockchain/index.ts` (bỏ `chapter1`), `app/dev/quiz-console/page.tsx` (preview dùng `session1`), baseline trong `tests/quiz-data.test.mjs`. `data/blockchain/chapter-1.ts` không còn được import, giữ lại để Ju quyết định xóa.
- Tác động dữ liệu cũ: tiến độ, câu sai và bookmark của `chapter-1` (`bc-ch1-2-q*`) không còn câu tương ứng; key storage không đổi.
- Kiểm tra: `npm test` 192/192, TypeScript, ESLint các file đã sửa, `git diff --check` đạt. Chưa kiểm tra trên browser và chưa chạy production build. Không commit, push hoặc deploy.

## 08/12/2026: Sửa link "Nguồn tham khảo" 404 ở Blockchain Session 1 và 2

- Nguyên nhân: `source` của Session 1, 2 (và Session 5 đến 8) là trích dẫn chữ như "Session 1, slide 6", nhưng `QuizQuestion` luôn đặt `source` vào `href`. Trình duyệt hiểu đó là đường dẫn tương đối `/quiz/blockchain/Session%201,%20slide%206` nên trả 404. `ExamApp` đã có kiểm tra riêng nên Thi thử không bị.
- Sửa: thêm `lib/question-source.ts` (`isLinkSource`: chỉ URL http(s) hoặc đường dẫn bắt đầu bằng một `/`); `QuizQuestion` chỉ render link khi là link thật, còn lại hiện chữ "Nguồn tham khảo: Session 1, slide 6"; `ExamApp` dùng chung hàm này. Không đổi data, ID, revision hay storage.
- Test: `tests/question-source.test.mjs` kiểm tra hàm, việc cả hai component dùng hàm, mọi link `/references/...` trong ngân hàng trỏ tới file có thật trong `public/`, và 100 câu Session 1, 2 đều là trích dẫn chữ.
- Kiểm tra: `npm test` 196/196, TypeScript, ESLint các file đã sửa, `git diff --check` đạt. Browser trên dev server cổng 3000: chấm câu `bc-s1-q01` hiện "Nguồn tham khảo: Session 1, slide 6" không còn link; `/references/session-4-slides.pdf` trả 200. Chưa chạy production build.
- Chưa làm: chưa có file `Session01-slides.pdf`, `Session02-slides.pdf` trong repo nên chưa thể có link mở đúng trang slide; khi Ju có file, chép vào `public/references/` rồi đổi `source` sang `/references/...#page=N`.
- Bổ sung cùng ngày: chép nguyên vẹn `Session01-slides.pdf` của Ju (41 trang, SHA-256 `fcb93dc34c26320b3ec86cea6634c1f0f74be2772488e74a611067d0846d1443`) thành `public/references/blockchain-session-1-slides.pdf`; đổi 39 `source` của Session 1 từ "Session 1, slide N" sang `/references/blockchain-session-1-slides.pdf#page=N` (số slide trùng số trang PDF). Không đổi ID, nội dung câu, revision. Test kiểm tra mọi trang nằm trong 1 đến 41; Session 2 vẫn là nguồn dạng chữ vì chưa có PDF. `npm test` 197/197, TypeScript, ESLint đạt; browser: câu `bc-s1-q01` có link `#page=6`, file PDF trả 200 `application/pdf`.
- Bổ sung Session 2 (theo yêu cầu của Ju): `Session02-slides.pdf` trên Drive bị chặn tải, nên chụp 48 trang từ trình xem Drive (1397x784 mỗi trang, đã đối chiếu số trang in trên slide 1 đến 48) và ghép thành `public/references/blockchain-session-2-slides.pdf` (48 trang, khoảng 5,6 MB, ảnh không chọn được chữ). Đổi 61 `source` sang `/references/blockchain-session-2-slides.pdf#page=N`. Ghi chú trong `session-2.ts`: file là bản sao slide bị chặn tải, chỉ dùng local, không deploy công khai. Test gộp thành một test cho cả Session 1 (41 trang) và Session 2 (48 trang). `npm test` 197/197, TypeScript, ESLint đạt; browser: câu `bc-s2-q01` có link `#page=6`, PDF trả 200.

## Viết lại Session 3 Blockchain bám slide (09/12/2026)

- Chép `Session03-slides.pdf` của Ju (48 trang) thành `public/references/blockchain-session-3-slides.pdf`.
- `data/blockchain/session-3.ts` viết lại: 75 câu theo thứ tự slide, ID mới `bc-s3-q01` đến `bc-s3-q75`, `revision: 3`, mỗi `source` là `/references/blockchain-session-3-slides.pdf#page=N`. Đáp án đúng chia a 19, b 19, c 19, d 18; LaTeX cho công thức (108 công thức, KaTeX render 0 lỗi); thuật ngữ chuyên ngành giữ tiếng Anh. Slide 12, 15, 25, 33 chỉ có hình nên chưa trích.
- Bản cũ 151 câu (revision 2, ID `bc-session3-q001`...) giữ nguyên trong `data/blockchain/session-3-legacy.ts` (export `session3Legacy`), không được import; khôi phục bằng cách đổi import trong `data/blockchain/index.ts`.
- Tác động dữ liệu đã lưu: tiến độ, câu sai, bookmark theo ID `bc-session3-*` thành ref mồ côi (không bị xóa, khôi phục lại nếu quay về bản cũ); key storage không đổi.
- Test: baseline `tests/quiz-data.test.mjs` cập nhật (75 câu, revision 3, hash mới, tổng 1345 ID); `tests/question-source.test.mjs` thêm Session 3 (75 câu, trang 1 đến 48). `npm test` 198/198, TypeScript, ESLint, `git diff --check` đạt. Browser: câu `bc-s3-q41` sau khi chấm có link `#page=27`, PDF trả 200. Chưa chạy production build.
- Tài liệu lệch: `docs/session-3-sources.md` vẫn mô tả bộ cũ; `CLAUDE.md` vẫn ghi quy ước ID `bc-session3-q001`.
- Bổ sung cùng ngày (Ju duyệt sau khi so sánh với bộ cũ): thêm 10 câu `bc-s3-q76` đến `bc-s3-q85` cho các ý slide còn mỏng (slide 19 state trie, 22 điểm G và chi phí discrete log, 24 BLS12-381, 26 yêu cầu với nonce k, 34 entropy 256 bit và 2048 từ, 39 tiền tố 3…, 40 clipboard hijack, 41 "coin nằm trong app ví", 46 bài về nhà iancoleman offline). Chèn theo thứ tự slide, ID cũ giữ nguyên nên tiến độ 75 câu đầu không đổi. Session 3 còn 85 câu, `revision: 4`, đáp án đúng a 21, b 21, c 21, d 22. Baseline test cập nhật (85 câu, hash mới, tổng 1355 ID). `npm test` 198/198, TypeScript, ESLint, `git diff --check` đạt, KaTeX 122 công thức 0 lỗi; browser: câu `bc-s3-q78` hiện công thức, chấm đúng và có link `#page=22`.

## Rút gọn Session 4 Blockchain (09/12/2026)

- Theo yêu cầu của Ju: giảm 181 câu (A1–G30) xuống 97 câu mà vẫn phủ mọi slide có nội dung (5 đến 36) và cả ba trang worksheet. Bản đủ 181 câu giữ trong `data/blockchain/session-4-legacy.ts` (export `session4Legacy`), không được import.
- Câu giữ lại giữ nguyên ID `bc-session4-qNNN` và thứ tự gốc, nên tiến độ, câu sai, bookmark của các câu này còn nguyên; 84 câu bị bỏ thành ref mồ côi (không xóa). `revision` lên 2.
- Bỏ: câu trùng ý (ví dụ 3 câu cùng hỏi giao dịch 6,73 BTC, 2 câu coinbase maturity 100 block, câu lab lặp lại câu slide), câu chỉ đổi số liệu, câu định nghĩa quá dễ (viết tắt P2PKH, mô hình stack machine).
- Sửa: câu 123 (coinbase vượt "subsidy cộng phí" thay cho chỉ "subsidy"); câu 78 bỏ cách viết "B là đáp án"; 9 câu trích nguồn ngoài (BIP, whitepaper) đổi về trang slide hoặc worksheet có ý đó. Viết lại phương án nhiễu quá dễ đoán ở 77 câu, giữ nguyên chữ của đáp án đúng (5 câu rút gọn chữ đáp án đúng, cùng ý).
- Đáp án đúng a 24, b 25, c 24, d 24; 6 câu (012, 029, 033, 064, 077, 140) đổi vị trí đáp án đúng để cân, đáp án đã lưu của 6 câu này có thể bị chấm khác.
- Baseline `tests/quiz-data.test.mjs` cập nhật (97 câu, revision 2, hash mới, tổng 1271 ID). `npm test` 198/198, TypeScript, ESLint, `git diff --check` đạt. Browser: câu `bc-session4-q123` hiện "Câu 70 / 97", chấm xong có link `#page=30`.
- Tài liệu lệch: `docs/session-4-sources.md` vẫn mô tả bộ 181 câu và đánh số câu theo bản cũ.

## Tạo câu hỏi Session 9 Blockchain (09/12/2026)

- Chép `Session09-slides.pdf` (45 trang) và worksheet Lab 9 (7 trang) của Ju vào `public/references/blockchain-session-9-slides.pdf` và `blockchain-session-9-worksheet.pdf`.
- `data/blockchain/session-9.ts` mới: 64 câu `bc-s9-q01` đến `bc-s9-q64`, `revision: 1`, đăng ký sau Session 8 trong `data/blockchain/index.ts`. Phủ slide 4, 5, 7, 8, 10 đến 15, 18, 19, 21 đến 27, 30, 32 đến 34, 36, 37, 39 đến 41 và câu hỏi Q2, Q4 đến Q7 của worksheet; mỗi `source` mở đúng trang. Slide 9, 20, 31, 35 chỉ có hình nên chưa ra câu. Đáp án đúng a, b, c, d mỗi loại 16; công thức LaTeX 7, KaTeX 0 lỗi.
- Test: baseline `tests/quiz-data.test.mjs` thêm Session 9 (64 câu, revision 1, tổng 1335 ID); `tests/question-source.test.mjs` thêm test link Session 9 (slide 45 trang, worksheet 7 trang). `npm test` 199/199, TypeScript, ESLint, `git diff --check` đạt. Browser: Session 9 hiện trong danh sách chapter, câu 2 hiển thị công thức, câu 26 có link worksheet `#page=6`, hai PDF trả 200.
- Bổ sung cùng ngày: đối chiếu với `Bo50CauHoiOnTap_Buoi9_SV.docx` của giảng viên (50 câu hỏi, bản sinh viên chỉ có đề, không có phương án và đáp án). 43 câu đã có câu tương ứng; thêm 7 câu `bc-s9-q65` đến `bc-s9-q71` cho các ý còn thiếu (hàm readContract, wallet_switchEthereumChain, vai trò nonce trong SIWE, tên thư viện wagmi, hook đọc, hook chờ receipt, Subsquid), chèn theo thứ tự slide, ID cũ giữ nguyên. Session 9 còn 71 câu, `revision: 2`, đáp án đúng a 18, b 18, c 18, d 17. Baseline cập nhật (tổng 1342 ID). `npm test` 199/199, TypeScript, ESLint, `git diff --check` đạt. Chưa kiểm tra browser vì dev server cổng 3000 đã dừng.

## Đối chiếu Session 1 Blockchain với Bo50 Buổi 1 (09/12/2026)

- `Bo50CauHoiOnTap_Buoi1_SV.docx` thực tế có 40 câu (chỉ đề, không có đáp án). 33 câu đã có câu tương ứng trong 39 câu hiện tại; thêm 7 câu `bc-s1-q40` đến `bc-s1-q46` cho ý còn thiếu: website đòi seed để nhận airdrop (slide 12), định nghĩa smart contract (15), ERC-20 fungible khác NFT (17), ứng dụng NFT (17), chọn đúng mạng khi rút từ CEX (25, nối với cảnh báo Chain ID ở slide 13), cách approve an toàn (27), coin testnet không có giá trị (30). Chèn theo thứ tự slide, ID cũ giữ nguyên.
- Session 1 còn 46 câu, `revision` 0 lên 1, đáp án đúng a 11, b 12, c 11, d 12. Baseline cập nhật (tổng 1349 ID). `npm test` 199/199, TypeScript, ESLint, `git diff --check` đạt. Browser: câu `bc-s1-q44` hiện "Câu 32 / 46", chấm xong có link `#page=25`; Session 9 (câu `bc-s9-q67`) hiện "Câu 24 / 71".

## Đối chiếu Session 3 Blockchain với Bo50 Buổi 3 (09/12/2026)

- `Bo50CauHoiOnTap_Buoi3-SV.docx` có đủ 50 câu (chỉ đề, không có đáp án). 47 câu đã có câu tương ứng trong 85 câu hiện tại; thêm 3 câu `bc-s3-q86` đến `bc-s3-q88`: tính tất định của hàm băm (slide 6, trước đây chỉ xuất hiện như phương án nhiễu), chữ ký trong giao dịch chứng minh điều gì (slide 31), địa chỉ bc1q (slide 39). Mọi ý thầy hỏi đều nằm trong slide. Chèn theo thứ tự slide, ID cũ giữ nguyên.
- Session 3 còn 88 câu, `revision` 4 lên 5, đáp án đúng 22 mỗi chữ a đến d. Baseline cập nhật (tổng 1352 ID). `npm test` 199/199, TypeScript, ESLint, `git diff --check` đạt. Browser: câu `bc-s3-q87` hiện "Câu 56 / 88".

## Đối chiếu Session 4 Blockchain với Bo50 Buổi 4 (09/12/2026)

- `Bo50CauHoiOnTap_Buoi4_SV.docx` có 50 câu (chỉ đề). 46 câu đã có câu tương ứng trong 97 câu hiện tại (câu 35 của thầy, block đào chậm hơn thì độ khó giảm, là chiều ngược của `bc-session4-q088` nên tính là đã phủ). Thêm 4 câu `bc-session4-q182` đến `q185` (đánh số sau ID lớn nhất của bản legacy để không trùng): Script kết thúc TRUE là hợp lệ (slide 10), P2SH khóa vào H(redeem script) (slide 12), Lightning cập nhật off-chain, chỉ mở và đóng kênh lên chain (slide 36), trình tự kiểm PoW ở Task 4.1 (worksheet trang 1). Chèn theo thứ tự slide, ID cũ giữ nguyên.
- Session 4 còn 101 câu, `revision` 2 lên 3, đáp án đúng a 26, b 25, c 25, d 25. Baseline cập nhật (tổng 1356 ID). `npm test` 199/199, TypeScript, ESLint, `git diff --check` đạt. Browser: câu `bc-session4-q184` hiện "Câu 89 / 101".

## Rút gọn Session 4 Blockchain còn 73 câu (09/12/2026)

- Theo yêu cầu của Ju (hơn 100 câu là nhiều): bỏ 28 câu trùng ý hoặc dễ, giữ câu phủ các ý Bo50 Buổi 4 hỏi và câu tính toán. Bỏ: 003, 009, 019, 029, 033, 037, 039, 048, 058, 065, 068, 081, 082, 089, 095, 097, 102, 108, 110, 120, 128, 130, 144, 146, 147, 159, 169, 176 (tiền tố `bc-session4-q`). Ý giải quyết natural fork của q110 được gộp vào giải thích q109. Q183 đổi vị trí phương án b và c để cân đáp án (a 18, b 18, c 19, d 18).
- Mọi trang slide và worksheet có câu trước đó vẫn còn ít nhất một câu. Bản 101 câu lưu ở `data/blockchain/session-4-101-legacy.ts` (không import); bản 181 câu vẫn ở `session-4-legacy.ts`. `revision` 3 lên 4, baseline cập nhật (tổng 1328 ID). `npm test` 199/199, TypeScript, ESLint, `git diff --check` đạt. Browser: câu q109 hiện "Câu 46 / 73".

## Đối chiếu Session 5 Blockchain với Bo50 Buổi 5 và gắn link slide (09/12/2026)

- `Bo50CauHoiOnTap_Buoi5_SV.docx` có 45 câu (chỉ đề), phần lớn hỏi về lab. 33 câu đã có câu tương ứng trong 65 câu; 3 câu thuần ghi nhớ thao tác (lệnh `pip install web3`, hai ảnh chụp phải nộp, số byte extraData tách riêng) không thêm câu riêng. Thêm 7 câu `bc-s5-q66` đến `bc-s5-q72` gom 9 câu còn lại của thầy theo từng phần lab: Lab 5.1 cùng address nhờ BIP44 (thầy câu 1, 2, 4, 5), lời gọi web3.py (7, 8), ExtraDataToPOAMiddleware (9, 10), tham số fee_history (19, 20), trường receipt (24, 33, 34, 35), vì sao dùng Sepolia Etherscan (41), tab Logs và Decode Input Data (37, 42, 43, 45). Đặt cuối chapter theo thứ tự worksheet.
- Nguồn: chép `Slides/Session05.pdf` (46 trang, bản ảnh, số trang trùng số slide; đã OCR bằng Windows OCR để đối chiếu) và worksheet Lab 05 (6 trang) vào `public/references/blockchain-session-5-{slides,worksheet}.pdf`. Mọi `source` của Session 5 đổi từ chữ ("Session 5, slide N", "Lab 5, Qn") sang link trang; nguồn ghép hai slide lấy trang chứa ý chính (q21 trang 17, q32 trang 20, q54 trang 33), câu Lab Qn trỏ tới trang worksheet có câu hỏi đó. Test link Session 9 gộp thành vòng lặp kiểm cả Session 5.
- Session 5 có 72 câu, `revision` 2 lên 3, đáp án đúng 18 mỗi chữ. Baseline cập nhật (tổng 1335 ID). `npm test` 200/200, TypeScript, ESLint, `git diff --check` đạt. Browser: `bc-s5-q17` hiện "Câu 17 / 72", link `#page=15`; hai PDF trả 200.

## Đối chiếu Session 6 Blockchain với Bo50 Buổi 6 và gắn link slide (09/12/2026)

- `Bo50CauHoiOnTap_Buoi6_SV.docx` có 50 câu (chỉ đề), gần như toàn bộ về Lab 6. 41 câu đã có câu tương ứng trong 83 câu; 3 câu thuần ghi nhớ thao tác không thêm (lệnh `npm init -y`, chọn "JavaScript project", phiên bản solidity trong config, đã gần với `bc-s6-q06`). Thêm 4 câu cho 6 câu còn lại: thao tác swap-and-pop (thầy câu 35, worksheet trang 2), lệnh deploy và lưu address (8, 18, slide 36), đọc contract bạn học khi không có explorer (9, 39, slide 37), bài nộp và điều kiện đạt (40, 48, 50, worksheet trang 3). ID `bc-s6-q84` đến `q87`, chèn theo thứ tự slide.
- Nguồn: chép `Slides/Session06-slides.pdf` (48 trang, có text, số trang trùng số slide) và worksheet Lab 06 (3 trang) vào `public/references/blockchain-session-6-{slides,worksheet}.pdf`. Mọi `source` đổi từ chữ sang link; nguồn ghép lấy slide đầu (q35 lấy trang 17), câu chỉ ghi "Lab 6.1" trỏ worksheet trang 1 hoặc 2. Test link mở rộng sang Session 6.
- Session 6 có 87 câu, `revision` 0 lên 1, đáp án đúng a 22, b 22, c 22, d 21. Baseline cập nhật (tổng 1339 ID). `npm test` 201/201, TypeScript, ESLint, `git diff --check` đạt. Browser: `bc-s6-q84` hiện "Câu 75 / 87"; hai PDF trả 200.

## Đối chiếu Session 7 Blockchain với Bo50 Buổi 7 và gắn link slide (09/12/2026)

- `Bo50CauHoiOnTap_Buoi7_SV.docx` có 50 câu (chỉ đề). 47 câu đã có câu tương ứng trong 68 câu; thêm 3 câu `bc-s7-q69` đến `q71`: quy đổi token 6 decimals (thầy câu 12, slide 8, có LaTeX), `ownerOf(tokenId)` của ERC-721 (câu 16, slide 23), tiền tố `data:application/json;base64,` của tokenURI (câu 37, slide 28). Chèn theo thứ tự slide.
- Nguồn: chép `Slides/Session07-slides.pdf` (43 trang, có text, giống hệt bản trong thư mục Slides And Labs) và worksheet Lab 07 (4 trang) vào `public/references/blockchain-session-7-{slides,worksheet}.pdf`. Mọi `source` đổi sang link: nguồn bắt đầu bằng slide lấy slide đầu, nguồn chỉ có "Lab 7, page N" trỏ worksheet trang N. Test link mở rộng sang Session 7.
- Session 7 có 71 câu, `revision` 0 lên 1, đáp án đúng a 18, b 18, c 18, d 17. Baseline cập nhật (tổng 1342 ID). `npm test` 202/202, TypeScript, ESLint, `git diff --check` đạt. Browser: `bc-s7-q69` hiện "Câu 8 / 71", 7 công thức KaTeX, 0 lỗi.

## Đối chiếu Session 8 Blockchain với Bo50 Buổi 8 và gắn link slide (09/12/2026)

- `Bo50CauHoiOnTap_Buoi8_SV.docx` có 50 câu (chỉ đề). Cả 50 câu đã có câu tương ứng trong 80 câu hiện tại, nên không thêm câu nào.
- Nguồn: hai bản `Session08-slides.pdf` trong máy khác byte nhưng cùng nội dung chữ (42 trang); chép bản trong thư mục Slides And Labs (mới hơn) và worksheet Lab 08 (4 trang) vào `public/references/blockchain-session-8-{slides,worksheet}.pdf`. Mọi `source` đổi sang link: nguồn ghép lấy slide chứa ý chính (q01 trang 5), câu Lab trỏ trang worksheet có phần đó (Lab 08.1 và Q1 đến Q3 trang 2, Q4 đến Q6, 08.3, 08.4 trang 3, pass condition trang 1). Test link mở rộng sang Session 8.
- `revision` 0 lên 1 (chỉ đổi nguồn), số câu và ID giữ nguyên. `npm test` 203/203, TypeScript, ESLint, `git diff --check` đạt; hai PDF trả 200.

## Tạo bộ câu Blockchain Session 10: DeFi (09/12/2026)

- Chapter mới `data/blockchain/session-10.ts` (`session-10`, revision 1), 74 câu `bc-s10-q01` đến `bc-s10-q74`, đăng ký sau `session9` trong `data/blockchain/index.ts`. Đáp án đúng a19 b19 c18 d18; đáp án đúng dài nhất chỉ ở 13/74 câu.
- Nguồn: `Session10-slides.pdf` (47 trang) và `Session10-DeFi_lab_lab10_worksheet.pdf` (5 trang), chép vào `public/references/blockchain-session-10-{slides,worksheet}.pdf` (chỉ dùng local). Mỗi `source` mở đúng trang. Không có Bo50 cho Buổi 10; đã đối chiếu 60 câu ôn tập trong `TổngHợpLýThuyết_BộCâuHỏiÔnTập_Slide10.docx` và thêm các ý tài liệu này nhấn mạnh (ví dụ HF 1,600/1,000/75%, supply rate 7.2%, chia nhỏ lệnh không xoá price impact).
- Slide không ra câu: 1 đến 4, 8, 22, 21, 38 (bìa, mục tiêu, lịch, ôn lại, tiêu đề phần, giải lao), 45 đến 47 (buổi sau, tài liệu), 42 (code Lab 10.1 và 10.2, đã hỏi qua trang worksheet). Slide chỉ có hình 11, 16, 25 không có câu riêng; nội dung của chúng được hỏi qua slide 10, 17, 24.
- Ký tự `$` chỉ tiền đã escape thành `\$`; 102 công thức KaTeX đều parse được. Baseline `tests/quiz-data.test.mjs` (74 câu, `seenIds` 1416) và vòng lặp `tests/question-source.test.mjs` cập nhật. `npm test` 204/204, TypeScript, ESLint, `git diff --check` đạt; trang quiz, trang môn và hai PDF trả 200, kiểm tra hiển thị bằng browser mà không trả lời câu nào.

## Chú thích nghĩa cho câu 2 Session 2 Blockchain (09/12/2026)

- `bc-s2-q02`: đáp án đúng đổi thành "chống tampering (sửa trái phép) và revision (sửa lại lịch sử)", giải thích ghi "tampering (bị sửa đổi trái phép) và revision (bị chỉnh sửa lại, đổi lịch sử)". Ý câu và ID giữ nguyên; chú thích trong đáp án được giữ ngắn để đáp án đúng không dài hơn hẳn các đáp án sai. `revision` của chapter tăng từ 0 lên 1, baseline cập nhật.

## Tạo bộ câu Blockchain Session 11: Layer-2 và Zero-Knowledge (09/12/2026)

- Chapter mới `data/blockchain/session-11.ts` (`session-11`, revision 1), 70 câu `bc-s11-q01` đến `bc-s11-q70`, đăng ký sau `session10`. Đáp án đúng a18 b18 c17 d17; đáp án đúng dài nhất ở 17/70 câu.
- Nguồn: `Session11-slides.pdf` (47 trang) và `Session11-L2-ZK_lab_lab11_worksheet.pdf` (6 trang), chép vào `public/references/blockchain-session-11-{slides,worksheet}.pdf` (chỉ dùng local). Đã đối chiếu 60 câu ôn tập trong `TongHopLyThuyet_Slide11_Kem60CauOnTap.docx`; mọi ý trong đó đều có câu tương ứng.
- Slide không ra câu: 1 đến 5, 22, 23, 36, 37 (bìa, mục tiêu, lịch, ôn lại, tiêu đề phần, giải lao), 44 đến 47 (bài về nhà, buổi sau, tài liệu; ý bài về nhà đã hỏi qua worksheet). Slide chỉ có hình 12, 16, 19, 26 không có câu riêng; nội dung được hỏi qua slide 11, 13, 17, 20, 24, 25.
- 87 công thức KaTeX parse được, `$` chỉ tiền đã escape. `npm test` 205/205, TypeScript, ESLint, `git diff --check` đạt; trang quiz và hai PDF trả 200, xem trên browser mà không trả lời câu nào.

## Tạo bộ câu Blockchain Session 12: Ứng dụng và kinh tế token (09/12/2026)

- Chapter mới `data/blockchain/session-12.ts` (`session-12`, revision 1), 72 câu `bc-s12-q01` đến `bc-s12-q72`, đăng ký sau `session11`. Đáp án đúng 18 mỗi chữ; đáp án đúng dài nhất ở 10/72 câu. Thuật ngữ khó (Sybil, allowlist, SPV, faucet, sink, cliff, FDV...) được chú thích nghĩa tiếng Việt trong phần giải thích.
- Nguồn: `Session12-slides.pdf` (46 trang) và `Session12-Applications-Tokenomics_lab_lab12_worksheet.pdf` (5 trang), chép vào `public/references/blockchain-session-12-{slides,worksheet}.pdf` (chỉ dùng local). Đã đối chiếu `TổngHợpLýThuyết_Slide12.docx` (bộ câu ôn tập kèm theo) và thêm các ví dụ tính trong đó (token giá 2 USD, APY 40% so với lạm phát 60%, phí so với phát thải).
- Slide không ra câu: 1 đến 4, 28 (bìa, mục tiêu, lịch, ôn lại, giải lao), 37 và 40 (bảng LEARN và bài tập, đã hỏi qua slide 38, 41 và worksheet), 43 đến 46 (bài về nhà, buổi sau, tài liệu). Slide chỉ có hình 12 (ngăn xếp RWA) không có câu riêng; slide hình 20 (vòng đời DAO) và 33 (sink và faucet) có câu dựa trên tài liệu tổng hợp.
- 38 công thức KaTeX parse được, không có `$` chỉ tiền chưa escape. `npm test` 206/206, TypeScript, ESLint, `git diff --check` đạt; trang quiz và hai PDF trả 200, xem trên browser mà không trả lời câu nào.

## 09/12/2026: Blockchain Session 13

- Thêm `data/blockchain/session-13.ts` (64 câu, revision 1, "Session 13: Pháp lý, doanh nghiệp và đổi mới có trách nhiệm"), đăng ký trong `data/blockchain/index.ts`, cập nhật baseline trong `tests/quiz-data.test.mjs` (1622 ID) và `tests/question-source.test.mjs`. Đáp án đúng chia đều 16 câu mỗi chữ a đến d; đáp án đúng dài nhất ở 6/64 câu.
- Nguồn: `Session13-slides.pdf` (46 trang) và worksheet Lab 13 (6 trang), chép vào `public/references/blockchain-session-13-{slides,worksheet}.pdf` (chỉ dùng local). Không có tài liệu ôn tập riêng của giảng viên cho Buổi 13. Nội dung pháp lý ghi theo slide (đầu 2026).
- Slide không ra câu: 1 đến 6 và 27 (bìa, mục tiêu, lịch, seminar, ôn lại, giải lao), 43 đến 46 (bài về nhà, buổi sau, tài liệu). Slide chỉ có hình 10 (bản đồ pháp lý) và 32 (sơ đồ quyết định) không có câu riêng, nội dung đã hỏi qua slide 9 và 33; slide hình 21 (Travel Rule) có câu.
- Không có công thức KaTeX, không có `$` chưa escape. `npm test` 207/207, TypeScript, ESLint, `git diff --check` đạt; trang quiz và hai PDF trả 200, xem trên browser mà không trả lời câu nào.

## 09/12/2026: Thanh tiến độ chapter chia đúng và sai

- `lib/quiz-progress.ts`: `summarizeProgress` trả thêm `correct` và `wrong` khi câu có `correctOptionId`; không đổi khóa hay schema lưu tiến độ.
- `components/LevelProgress.tsx` và `LevelSelect.module.css`: thanh tiến độ có phần đúng (màu accent cũ) và phần sai (đỏ `#e0566f`); dòng trạng thái thêm "x đúng · y sai", `aria-valuetext` cũng có số đúng và sai. Trang `/subjects/[subjectId]` truyền thêm `correctOptionId` cho mỗi câu.
- Thêm test chia đúng và sai trong `tests/quiz-progress.test.mjs`. `npm test` 208/208, TypeScript, ESLint, `git diff --check` đạt; xem trên browser với tiến độ có sẵn ở `/subjects/blockchain`.

## 12/12/2026: Blockchain Session 4 hiển thị công thức bằng LaTeX

- `data/blockchain/session-4.ts`: chuyển công thức trong câu hỏi, đáp án và giải thích sang `$...$` (weight, phí và vsize, điều kiện PoW, retarget `new_target = old_target × actual/expected`, chuỗi subsidy, `(q/p)^z`, `n ≥ 3f + 1`, `O(n²)`, giải mã `bits` ra target, công thức fee, các ngưỡng 1/3 và 2/3). Không đổi ID, thứ tự hay đáp án đúng; revision 4 lên 5 (baseline trong `tests/quiz-data.test.mjs`).
- Không sửa component: `MathText` đã render KaTeX cho câu hỏi, đáp án và giải thích ở quiz, Review, bookmark và Thi thử.
- 70 công thức parse được bằng KaTeX ở chế độ strict, không có dấu `$` mở hoặc đóng sai. `npm test` 208/208, TypeScript, ESLint, `git diff --check` đạt; xem trên browser câu 36 và 56 không có lỗi render.

## 22/12/2026: Allowlist email cho đăng nhập (D11, bước 1a)

- Quyết định D11 (Ju duyệt 22/12/2026): chỉ email trong `public.allowed_emails` mới có tài khoản và dữ liệu cloud; chế độ khách giữ nguyên. Ghi ở `docs/supabase/decisions.md` và `docs/supabase/auth-setup.md` (cách thêm, gỡ email; lưu ý bật hook khi lên cloud).
- Migration `supabase/migrations/20261222120000_email_allowlist.sql`: bảng `allowed_emails` (email viết thường, client không truy cập được), hook `studyhub_before_user_created` từ chối tạo user ngoài danh sách (HTTP 403), hàm `studyhub_is_allowed()` đọc email trong JWT, và policy RLS `restrictive` trên `quiz_progress` (cả vai trò RPC), `bookmarks`, `mistakes`, `review_rounds`. `supabase/config.toml` bật `[auth.hook.before_user_created]`.
- Script `supabase/verification/stage4-allowlist.mjs`: 9 PASS, 0 FAIL, 2 INFO trên Supabase local (chạy trong container của Claude với Google client giả). Ghi nhận: hook không áp dụng cho admin API dùng service role, và người bị gỡ vẫn đăng nhập được; RLS chặn dữ liệu của họ ngay, dữ liệu được giữ và hiện lại khi thêm lại email.
- `stage3c-cas-rpc.mjs` cập nhật để thêm user thử vào danh sách và đưa email vào claims; C03c chấp nhận thêm `studyhub_is_allowed` (chỉ đọc). Kết quả vẫn 25 PASS, 1 LIMIT, 1 N/A.
- Lần đầu chạy `supabase db reset` thật (trên stack trong container, không phải máy Ju): ba migration áp sạch từ đầu, hai script kiểm chứng đạt sau reset.
- Chưa kiểm chứng: đăng nhập Google thật đi qua hook (chỉ thử đăng ký email, tài liệu Supabase cho thấy hook chạy với mọi provider), stack trên máy Windows của Ju, cloud.

## 22/12/2026: Đăng nhập Google trong ứng dụng (4D, bước 1b)

- Ju chốt: nút đăng nhập ở góc phải trên mọi trang; email ngoài danh sách thì báo rõ và cho dùng tiếp chế độ khách.
- Thêm `@supabase/supabase-js` (2.121.0), chỉ import trong `lib/supabase-client.ts` qua `import()`: bản không cấu hình không tải SDK; khi cấu hình, SDK nằm trong chunk riêng (khoảng 66 KB gzip), layout không chứa nó.
- `lib/auth-session.ts` (hàm thuần), `lib/identity-source.ts` lấy danh tính từ phiên Supabase (khóa dev vẫn thắng ở development; lỗi nạp phiên thì dùng chủ phiên đã lưu, không đoán khách), `components/AuthControl.tsx` (nút, email, đăng xuất, thông báo, tự đăng xuất khi `studyhub_is_allowed()` trả `false`), `components/AuthCallback.tsx` và `app/auth/callback/page.tsx` (tĩnh).
- Test: `tests/auth-session.test.mjs` (10 test) và cập nhật hai test cũ; đột biến "lỗi nạp phiên thì về khách" làm test fail. `npm test` 186/186, ESLint, TypeScript, `next build --webpack` (mọi trang vẫn tĩnh, có `/auth/callback`), `git diff --check` đạt.
- Browser (Playwright, `next start` với Supabase local trong container): yêu cầu authorize đúng `provider=google`, `redirect_to=http://127.0.0.1:3000/auth/callback`, PKCE S256; callback lỗi của hook hiện thông báo từ chối; phiên hợp lệ hiện email, khóa tiến độ nằm dưới `ju-study-hub-account:<id>:` còn khóa khách nguyên vẹn; đăng xuất ở tab khác làm tab này tải lại về khách; gỡ email khỏi danh sách thì tự đăng xuất kèm thông báo; màn hình 375 px và 700 px không che thanh tab của quiz; phím Tab đầu tiên tới nút đăng nhập; bản build thiếu biến môi trường không có nút và không gọi Supabase.
- Sửa trong lúc kiểm tra: `AuthControl` trên trang callback từng "ăn" mất thông báo trước khi chuyển trang; nay bỏ qua trang callback.
- Chưa kiểm chứng: đăng nhập Google thật và bước đổi mã PKCE với Google (container chỉ có client giả), máy Windows của Ju, cloud. README còn ghi baseline cũ 121 test, nên cập nhật ở task riêng.
