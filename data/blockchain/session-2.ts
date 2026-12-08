import type { Chapter } from "@/types/quiz";

// Câu hỏi bám slide Session02-slides.pdf của môn Blockchain Technology and Cryptocurrency (TS. Nguyễn Trung Thành).
// Thay cho chapter "Chapter 1 + 2" cũ; `source` mở public/references/blockchain-session-2-slides.pdf đúng trang (số slide trùng số trang PDF).
// File PDF đó ghép từ ảnh chụp 48 trang trên Drive (bản gốc bị chặn tải); chỉ dùng local, không deploy công khai.

export const session2: Chapter = {
  id: "session-2",
  title: "Session 2: Tổng quan Blockchain",
  description: "61 câu ôn tập Session 2 và Lab 2: ba định nghĩa blockchain, clearing house, distributed ledger, public vs private, hash-linking, P2P và flooding, Proof-of-Work, confirmations và finality, mining reward, Blockchain 2.0 stack, Web3 và Layer-2.",
  revision: 1,
  questions: [
    {
      id: "bc-s2-q01",
      prompt: "Slide buổi 2 đưa ra ba định nghĩa blockchain. Điểm chung (common thread) của ba định nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Một database do một tổ chức uy tín vận hành cho nhiều bên",
        },
        {
          id: "b",
          text: "Một sổ cái chung không ai sở hữu nhưng mọi người tin được",
        },
        {
          id: "c",
          text: "Một mạng thanh toán thay thế hoàn toàn ngân hàng trung ương",
        },
        {
          id: "d",
          text: "Một chuỗi file được mã hóa để không ai đọc được",
        },
      ],
      correctOptionId: "b",
      explanation: "Ba góc nhìn (công nghệ sau Bitcoin, decentralized database, secure P2P protocol) đều quy về một sổ cái chung không ai sở hữu mà mọi người tin được.",
      source: "/references/blockchain-session-2-slides.pdf#page=6",
    },
    {
      id: "bc-s2-q02",
      prompt: "Định nghĩa \"a decentralized database\" (kiểu Wikipedia) mô tả blockchain là gì?",
      options: [
        {
          id: "a",
          text: "Giao thức P2P để chia sẻ file lớn giữa các node mà không cần lưu lịch sử",
        },
        {
          id: "b",
          text: "Một bảng SQL được một công ty nhân bản sang nhiều máy chủ của chính họ",
        },
        {
          id: "c",
          text: "Danh sách block ngày càng dài, chống tampering (sửa trái phép) và revision (sửa lại lịch sử)",
        },
        {
          id: "d",
          text: "Sổ cái chỉ dùng cho Bitcoin, không áp dụng cho loại dữ liệu nào khác",
        },
      ],
      correctOptionId: "c",
      explanation: "Theo góc nhìn database, blockchain là danh sách block ngày càng dài và được bảo vệ khỏi tampering (bị sửa đổi trái phép) và revision (bị chỉnh sửa lại, đổi lịch sử).",
      source: "/references/blockchain-session-2-slides.pdf#page=6",
    },
    {
      id: "bc-s2-q03",
      prompt: "Mốc thời gian nào đúng theo slide \"A short history\"?",
      options: [
        {
          id: "a",
          text: "2008 công bố whitepaper; 2009 bản đầu tiên chạy; khoảng 2014 Blockchain 2.0",
        },
        {
          id: "b",
          text: "2009 công bố whitepaper; 2010 bản đầu tiên chạy; khoảng 2017 Blockchain 2.0",
        },
        {
          id: "c",
          text: "2008 bản đầu tiên chạy; 2009 công bố whitepaper; khoảng 2014 Blockchain 2.0",
        },
        {
          id: "d",
          text: "2008 công bố whitepaper; 2014 bản đầu tiên chạy; khoảng 2022 Blockchain 2.0",
        },
      ],
      correctOptionId: "a",
      explanation: "Whitepaper công bố năm 2008, bản đầu tiên chạy năm 2009 (genesis 3/1/2009), và khoảng 2014 bắt đầu Blockchain 2.0.",
      source: "/references/blockchain-session-2-slides.pdf#page=7",
    },
    {
      id: "bc-s2-q04",
      prompt: "\"Blockchain 2.0\" (khoảng 2014) đánh dấu bước chuyển nào?",
      options: [
        {
          id: "a",
          text: "Từ chuyển tiền đơn giản sang smart contract lập trình được",
        },
        {
          id: "b",
          text: "Từ public blockchain sang private blockchain cho doanh nghiệp",
        },
        {
          id: "c",
          text: "Từ block 1 MB sang block lớn hơn để tăng số giao dịch",
        },
        {
          id: "d",
          text: "Từ Proof-of-Work sang Proof-of-Stake để tiết kiệm năng lượng",
        },
      ],
      correctOptionId: "a",
      explanation: "Blockchain 2.0 chuyển từ chuyển tiền đơn giản sang smart contract lập trình được, biến sổ cái thành máy tính toàn cầu.",
      source: "/references/blockchain-session-2-slides.pdf#page=7",
    },
    {
      id: "bc-s2-q05",
      prompt: "Trong mô hình thanh toán online truyền thống, vấn đề slide nhấn mạnh ở mỗi trung gian là gì?",
      options: [
        {
          id: "a",
          text: "Mỗi trung gian phải giải câu đố Proof-of-Work trước khi được chuyển tiền đi tiếp",
        },
        {
          id: "b",
          text: "Mỗi trung gian lưu một bản sao đầy đủ của sổ cái công khai mà ai cũng kiểm tra được",
        },
        {
          id: "c",
          text: "Mỗi trung gian là hệ thống đóng, thiếu minh bạch mà bạn buộc phải tin và đều thu phí",
        },
        {
          id: "d",
          text: "Mỗi trung gian hoạt động miễn phí như dịch vụ công nhưng xử lý chậm vì ít nhân sự",
        },
      ],
      correctOptionId: "c",
      explanation: "Mỗi trung gian trong chuỗi thanh toán là hệ thống đóng, thiếu minh bạch mà bạn buộc phải tin, và trung gian nào cũng thu phí.",
      source: "/references/blockchain-session-2-slides.pdf#page=8",
    },
    {
      id: "bc-s2-q06",
      prompt: "\"Blockchain's pitch\" theo slide là gì?",
      options: [
        {
          id: "a",
          text: "Giữ trung gian nhưng làm họ minh bạch hơn",
        },
        {
          id: "b",
          text: "Ẩn danh hoàn toàn mọi giao dịch",
        },
        {
          id: "c",
          text: "Thay ngân hàng bằng một clearing house toàn cầu",
        },
        {
          id: "d",
          text: "Bỏ trung gian được tin cậy nhưng vẫn giữ sự tin cậy",
        },
      ],
      correctOptionId: "d",
      explanation: "Ý tưởng của blockchain là bỏ các trung gian được tin cậy nhưng vẫn giữ sự tin cậy.",
      source: "/references/blockchain-session-2-slides.pdf#page=8",
    },
    {
      id: "bc-s2-q07",
      prompt: "Ý nào thuộc nhóm \"You don't really own your account\" trong slide về mô hình truyền thống?",
      options: [
        {
          id: "a",
          text: "Ngân hàng có thể đóng băng hoặc thay đổi tiền, hoặc từ chối giao dịch",
        },
        {
          id: "b",
          text: "Dữ liệu thẻ có thể bị đánh cắp và nhân viên ngân hàng có thể nhập sai",
        },
        {
          id: "c",
          text: "Séc và chuyển khoản thường mất nhiều ngày mới được thanh toán xong",
        },
        {
          id: "d",
          text: "Hệ thống đóng nên người dùng không thể tự kiểm toán được sổ sách",
        },
      ],
      correctOptionId: "a",
      explanation: "Nhóm \"không thực sự sở hữu tài khoản\" gồm việc ngân hàng đóng băng hoặc thay đổi tiền và việc từ chối giao dịch. Các ý còn lại là slow settlement, error-prone và closed.",
      source: "/references/blockchain-session-2-slides.pdf#page=9",
    },
    {
      id: "bc-s2-q08",
      prompt: "Netting trong clearing house nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Các ngân hàng giữ séc của nhau và chỉ thanh toán phần chênh lệch ròng",
        },
        {
          id: "b",
          text: "Mỗi lệnh được thanh toán ngay lập tức qua ngân hàng trung ương",
        },
        {
          id: "c",
          text: "Ngân hàng trung ương in thêm tiền để bù cho bên thiếu",
        },
        {
          id: "d",
          text: "Mọi ngân hàng giữ bản sao sổ cái của nhau",
        },
      ],
      correctOptionId: "a",
      explanation: "Netting: các ngân hàng giữ séc và hối phiếu của nhau, rồi chỉ thanh toán phần chênh lệch ròng qua ngân hàng trung ương.",
      source: "/references/blockchain-session-2-slides.pdf#page=10",
    },
    {
      id: "bc-s2-q09",
      prompt: "Ví dụ trong slide: thay vì 1.000 lệnh thanh toán, các ngân hàng làm gì?",
      options: [
        {
          id: "a",
          text: "Gộp thành 1.000 block riêng",
        },
        {
          id: "b",
          text: "Trao đổi một số dư cuối ngày",
        },
        {
          id: "c",
          text: "Chia thành 10 đợt 100 lệnh",
        },
        {
          id: "d",
          text: "Gửi 1.000 lệnh qua clearing house theo thời gian thực",
        },
      ],
      correctOptionId: "b",
      explanation: "Nhờ netting, thay vì 1.000 lệnh, các ngân hàng chỉ trao đổi một số dư cuối ngày.",
      source: "/references/blockchain-session-2-slides.pdf#page=10",
    },
    {
      id: "bc-s2-q10",
      prompt: "Câu tóm tắt vấn đề của clearing house: \"One central book = ...\"",
      options: [
        {
          id: "a",
          text: "one ledger, many copies, no single owner at all",
        },
        {
          id: "b",
          text: "one bottleneck, one point of failure, one gatekeeper",
        },
        {
          id: "c",
          text: "one fee, one delay, one settlement currency",
        },
        {
          id: "d",
          text: "one consensus, one provenance, one finality",
        },
      ],
      correctOptionId: "b",
      explanation: "Một cuốn sổ trung tâm vừa là nút thắt, vừa là điểm hỏng duy nhất, vừa là người gác cổng.",
      source: "/references/blockchain-session-2-slides.pdf#page=11",
    },
    {
      id: "bc-s2-q11",
      prompt: "Đặc điểm nào đúng với distributed ledger theo slide?",
      options: [
        {
          id: "a",
          text: "Mọi node giữ bản sao đầy đủ và không có bản \"chính thức\"",
        },
        {
          id: "b",
          text: "Mỗi node giữ một phần dữ liệu để tiết kiệm dung lượng",
        },
        {
          id: "c",
          text: "Bản sao của ngân hàng trung ương được coi là bản chính thức",
        },
        {
          id: "d",
          text: "Một node chính giữ bản gốc, các node khác giữ bản tóm tắt",
        },
      ],
      correctOptionId: "a",
      explanation: "Mọi node giữ bản sao đầy đủ và không có bản \"chính thức\" nào; ý \"dữ liệu nằm ở một chỗ\" là ngộ nhận.",
      source: "/references/blockchain-session-2-slides.pdf#page=12",
    },
    {
      id: "bc-s2-q12",
      prompt: "Theo bảng Distributed vs centralized, để thay đổi lịch sử trên distributed ledger cần gì?",
      options: [
        {
          id: "a",
          text: "Đa số mạng đồng ý cộng với làm lại công việc",
        },
        {
          id: "b",
          text: "Admin của mạng phê duyệt thay đổi",
        },
        {
          id: "c",
          text: "Chữ ký của node đã tạo block gốc",
        },
        {
          id: "d",
          text: "Khởi động lại toàn bộ các node trong mạng",
        },
      ],
      correctOptionId: "a",
      explanation: "Ở sổ tập trung, admin sửa được lịch sử. Ở sổ phân tán, cần đa số mạng đồng ý và phải làm lại công việc.",
      source: "/references/blockchain-session-2-slides.pdf#page=13",
    },
    {
      id: "bc-s2-q13",
      prompt: "Ở distributed ledger, người dùng tin vào điều gì thay vì tin operator?",
      options: [
        {
          id: "a",
          text: "Tin vào ngân hàng trung ương",
        },
        {
          id: "b",
          text: "Tin vào node nhanh nhất",
        },
        {
          id: "c",
          text: "Tin vào protocol (giao thức)",
        },
        {
          id: "d",
          text: "Tin vào sàn giao dịch lớn nhất",
        },
      ],
      correctOptionId: "c",
      explanation: "Sổ tập trung buộc bạn tin operator; sổ phân tán để bạn tin vào protocol.",
      source: "/references/blockchain-session-2-slides.pdf#page=13",
    },
    {
      id: "bc-s2-q14",
      prompt: "Trade-off của distributed ledger mà slide nêu là gì?",
      options: [
        {
          id: "a",
          text: "Ghi nhanh hơn mỗi lần nhưng dễ bị kiểm duyệt hoặc thao túng hơn",
        },
        {
          id: "b",
          text: "Ghi chậm hơn mỗi lần nhưng khó kiểm duyệt hoặc thao túng hơn nhiều",
        },
        {
          id: "c",
          text: "Chi phí vận hành rẻ hơn nhưng mức bảo mật dữ liệu thấp hơn hẳn",
        },
        {
          id: "d",
          text: "Bảo mật cao hơn nhưng chỉ chạy được trong mạng nội bộ của một bên",
        },
      ],
      correctOptionId: "b",
      explanation: "Đánh đổi: distributed ledger ghi chậm hơn mỗi lần, nhưng khó kiểm duyệt hoặc thao túng hơn nhiều.",
      source: "/references/blockchain-session-2-slides.pdf#page=13",
    },
    {
      id: "bc-s2-q15",
      prompt: "Bốn từ thay thế trung gian (\"the four words\") theo slide là:",
      options: [
        {
          id: "a",
          text: "Mining, hashing, signing, broadcasting",
        },
        {
          id: "b",
          text: "Consensus, encryption, anonymity, finality",
        },
        {
          id: "c",
          text: "Consensus, provenance, immutability, finality",
        },
        {
          id: "d",
          text: "Decentralization, transparency, scalability, privacy",
        },
      ],
      correctOptionId: "c",
      explanation: "Bốn yếu tố thay cho trung gian: consensus, provenance, immutability, finality.",
      source: "/references/blockchain-session-2-slides.pdf#page=15",
    },
    {
      id: "bc-s2-q16",
      prompt: "Trong bốn từ thay trung gian, \"provenance\" nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Toàn bộ lịch sử của mỗi tài sản đều nhìn thấy được",
        },
        {
          id: "b",
          text: "Mọi node trung thực thống nhất một lịch sử",
        },
        {
          id: "c",
          text: "Bản ghi cũ không thể âm thầm viết lại",
        },
        {
          id: "d",
          text: "Sau đủ confirmations, giao dịch được coi là xong",
        },
      ],
      correctOptionId: "a",
      explanation: "Provenance là truy xuất nguồn gốc: toàn bộ lịch sử của mỗi tài sản đều nhìn thấy được. Ba ý còn lại là consensus, immutability và finality.",
      source: "/references/blockchain-session-2-slides.pdf#page=15",
    },
    {
      id: "bc-s2-q17",
      prompt: "Ghép đúng: public blockchain vs private (permissioned) blockchain về consensus:",
      options: [
        {
          id: "a",
          text: "Public: PoW/PoS (open); Private: PBFT/PoA (known validators)",
        },
        {
          id: "b",
          text: "Public: PoW (open); Private: PoW với số node ít hơn",
        },
        {
          id: "c",
          text: "Public: PoA (known validators); Private: PoS (open)",
        },
        {
          id: "d",
          text: "Public: PBFT/PoA (known validators); Private: PoW/PoS (open)",
        },
      ],
      correctOptionId: "a",
      explanation: "Public blockchain dùng PoW hoặc PoS mở cho mọi người; private hoặc permissioned dùng PBFT hoặc PoA với validator đã biết.",
      source: "/references/blockchain-session-2-slides.pdf#page=16",
    },
    {
      id: "bc-s2-q18",
      prompt: "Trust model của private (permissioned) blockchain theo slide là gì?",
      options: [
        {
          id: "a",
          text: "Trustless, không cần tin ai",
        },
        {
          id: "b",
          text: "Giảm nhu cầu tin cậy giữa các bên đã biết",
        },
        {
          id: "c",
          text: "Tin hoàn toàn vào một operator duy nhất",
        },
        {
          id: "d",
          text: "Tin vào node có nhiều hashrate nhất",
        },
      ],
      correctOptionId: "b",
      explanation: "Public blockchain là trustless; private blockchain chỉ giảm nhu cầu tin cậy giữa các bên đã biết nhau.",
      source: "/references/blockchain-session-2-slides.pdf#page=16",
    },
    {
      id: "bc-s2-q19",
      prompt: "Mạng TrustKeys L1 của môn học được xếp vào loại nào?",
      options: [
        {
          id: "a",
          text: "Public, permissionless, Proof-of-Work như Bitcoin",
        },
        {
          id: "b",
          text: "Private, PBFT, không tương thích với EVM",
        },
        {
          id: "c",
          text: "Permissioned, Proof-of-Authority, EVM-compatible",
        },
        {
          id: "d",
          text: "Public, Proof-of-Stake, chạy như Layer-2 rollup",
        },
      ],
      correctOptionId: "c",
      explanation: "TrustKeys L1 là chain permissioned chạy Proof-of-Authority, nhanh, miễn phí và tương thích EVM, phù hợp cho lớp học.",
      source: "/references/blockchain-session-2-slides.pdf#page=16",
    },
    {
      id: "bc-s2-q20",
      prompt: "Trường hợp nào slide gợi ý một database thường vẫn tốt hơn shared ledger?",
      options: [
        {
          id: "a",
          text: "Thanh toán xuyên biên giới giữa nhiều ngân hàng ở nhiều quốc gia",
        },
        {
          id: "b",
          text: "Một ứng dụng riêng có một chủ sở hữu tin cậy, không cần sổ chung",
        },
        {
          id: "c",
          text: "Tài trợ thương mại giữa nhiều doanh nghiệp chưa tin nhau",
        },
        {
          id: "d",
          text: "Đối soát giữa các clearing house thuộc nhiều quốc gia khác nhau",
        },
      ],
      correctOptionId: "b",
      explanation: "Shared ledger có ích khi nhiều bên không tin nhau (thanh toán xuyên biên giới, trade finance). Nếu chỉ có một chủ tin cậy thì database thường tốt hơn.",
      source: "/references/blockchain-session-2-slides.pdf#page=17",
    },
    {
      id: "bc-s2-q21",
      prompt: "Công thức cấu trúc block theo slide là gì?",
      options: [
        {
          id: "a",
          text: "block = data + chữ ký của ngân hàng trung ương",
        },
        {
          id: "b",
          text: "block = data + private key của miner + timestamp",
        },
        {
          id: "c",
          text: "block = hash của block sau + data",
        },
        {
          id: "d",
          text: "block = data + hash của nó + hash của block trước",
        },
      ],
      correctOptionId: "d",
      explanation: "Mỗi block chứa dữ liệu, hash của chính nó và hash của block trước, lặp lại mãi về phía trước.",
      source: "/references/blockchain-session-2-slides.pdf#page=20",
    },
    {
      id: "bc-s2-q22",
      prompt: "Điều gì làm cho cả chuỗi trở nên tamper-evident?",
      options: [
        {
          id: "a",
          text: "Mỗi block được mã hóa bằng private key của miner",
        },
        {
          id: "b",
          text: "Mỗi block có timestamp không đổi",
        },
        {
          id: "c",
          text: "Liên kết ngược bằng hash của block trước",
        },
        {
          id: "d",
          text: "Mỗi node chỉ lưu block mới nhất",
        },
      ],
      correctOptionId: "c",
      explanation: "Liên kết ngược bằng hash của block trước khiến mọi thay đổi ở block cũ đều bị phát hiện, tức chuỗi tamper-evident.",
      source: "/references/blockchain-session-2-slides.pdf#page=20",
    },
    {
      id: "bc-s2-q23",
      prompt: "SHA-256 cho đầu ra có kích thước bao nhiêu?",
      options: [
        {
          id: "a",
          text: "160 bit",
        },
        {
          id: "b",
          text: "Thay đổi theo độ dài đầu vào",
        },
        {
          id: "c",
          text: "256 bit",
        },
        {
          id: "d",
          text: "512 bit",
        },
      ],
      correctOptionId: "c",
      explanation: "SHA-256 nhận đầu vào bất kỳ và luôn trả fingerprint cố định 256 bit.",
      source: "/references/blockchain-session-2-slides.pdf#page=21",
    },
    {
      id: "bc-s2-q24",
      prompt: "Ví dụ $\\text{sha256}(\\text{\"Blockchain 2026\"})$ và $\\text{sha256}(\\text{\"blockchain 2026\"})$ cho hai digest hoàn toàn khác nhau minh họa tính chất nào?",
      options: [
        {
          id: "a",
          text: "One-way",
        },
        {
          id: "b",
          text: "Fixed-size",
        },
        {
          id: "c",
          text: "Avalanche",
        },
        {
          id: "d",
          text: "Collision",
        },
      ],
      correctOptionId: "c",
      explanation: "Chỉ đổi chữ B hoa thành b thường mà digest khác hoàn toàn: đó là avalanche. Hàm vẫn deterministic vì cùng input luôn cho cùng output.",
      source: "/references/blockchain-session-2-slides.pdf#page=21",
    },
    {
      id: "bc-s2-q25",
      prompt: "Tính chất \"deterministic\" của hash function nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Không thể suy ngược input từ digest",
        },
        {
          id: "b",
          text: "Cùng input luôn cho cùng digest",
        },
        {
          id: "c",
          text: "Hai input khác nhau luôn cho digest khác nhau",
        },
        {
          id: "d",
          text: "Digest luôn bắt đầu bằng các số 0",
        },
      ],
      correctOptionId: "b",
      explanation: "Deterministic nghĩa là cùng input luôn cho cùng digest. Không suy ngược được là one-way; hai input khác nhau vẫn có thể va chạm về lý thuyết.",
      source: "/references/blockchain-session-2-slides.pdf#page=21",
    },
    {
      id: "bc-s2-q26",
      prompt: "Nếu sửa một byte trong một block cũ, điều gì xảy ra theo slide?",
      options: [
        {
          id: "a",
          text: "Chỉ block đó bị đánh dấu lỗi, còn các block phía sau vẫn hợp lệ như cũ",
        },
        {
          id: "b",
          text: "Block đó được chuyển xuống cuối chuỗi và chờ được xác nhận lại",
        },
        {
          id: "c",
          text: "Các node tự động sửa lại byte đó theo bản sao của đa số mạng",
        },
        {
          id: "d",
          text: "Hash của block đó đổi nên prevHash lưu trong block sau không còn khớp",
        },
      ],
      correctOptionId: "d",
      explanation: "Đổi một byte làm hash của block đó đổi, nên prevHash lưu trong block sau không còn khớp và chuỗi bị gãy từ điểm đó.",
      source: "/references/blockchain-session-2-slides.pdf#page=23",
    },
    {
      id: "bc-s2-q27",
      prompt: "Slide phân biệt vai trò của hashing và consensus như thế nào?",
      options: [
        {
          id: "a",
          text: "Hashing ngăn mọi sửa đổi tuyệt đối; consensus giúp phát hiện sửa đổi",
        },
        {
          id: "b",
          text: "Hashing cho khả năng phát hiện sửa đổi; consensus thêm chi phí sửa",
        },
        {
          id: "c",
          text: "Hashing tạo ra phần thưởng block; consensus tạo ra phí giao dịch",
        },
        {
          id: "d",
          text: "Hashing và consensus cùng mã hóa block để người ngoài không đọc được",
        },
      ],
      correctOptionId: "b",
      explanation: "Hashing giúp phát hiện sửa đổi (tamper-evidence), còn consensus khiến việc sửa trở nên tốn kém. Immutable không có nghĩa là tuyệt đối không đổi được.",
      source: "/references/blockchain-session-2-slides.pdf#page=23",
    },
    {
      id: "bc-s2-q28",
      prompt: "Trong mạng P2P của blockchain, một node cần giao tiếp với ai để lan truyền dữ liệu?",
      options: [
        {
          id: "a",
          text: "Mọi node khác trong mạng",
        },
        {
          id: "b",
          text: "Chỉ miner đang dẫn đầu",
        },
        {
          id: "c",
          text: "Chỉ central server",
        },
        {
          id: "d",
          text: "Chỉ một vài node hàng xóm",
        },
      ],
      correctOptionId: "d",
      explanation: "Mỗi node không cần nói chuyện với mọi node khác, chỉ cần vài hàng xóm; dữ liệu lan dần từng bước ra cả mạng.",
      source: "/references/blockchain-session-2-slides.pdf#page=24",
    },
    {
      id: "bc-s2-q29",
      prompt: "Trong flooding/broadcast protocol, một node làm gì khi nghe được giao dịch mới?",
      options: [
        {
          id: "a",
          text: "Chuyển tiếp ngay cho mọi hàng xóm, kiểm tra sau khi đã gửi",
        },
        {
          id: "b",
          text: "Lưu lại và chờ đến block tiếp theo mới chuyển tiếp đi",
        },
        {
          id: "c",
          text: "Gửi về coordinator để được xác nhận trước khi lan truyền",
        },
        {
          id: "d",
          text: "Kiểm tra rồi chuyển tiếp cho hàng xóm; bản trùng bị bỏ qua",
        },
      ],
      correctOptionId: "d",
      explanation: "Node nghe được giao dịch sẽ kiểm tra rồi mới chuyển tiếp cho hàng xóm; bản trùng bị bỏ qua để thông điệp không lặp vô hạn.",
      source: "/references/blockchain-session-2-slides.pdf#page=25",
    },
    {
      id: "bc-s2-q30",
      prompt: "Thứ tự đúng của Bitcoin's operating principle theo slide là:",
      options: [
        {
          id: "a",
          text: "Miner mine block → broadcast giao dịch → giải PoW → các node xác nhận block",
        },
        {
          id: "b",
          text: "Broadcast giao dịch → miner gom vào block → giải PoW → broadcast block và nối chuỗi",
        },
        {
          id: "c",
          text: "Miner giải PoW → broadcast giao dịch → gom vào block → nối block vào chuỗi",
        },
        {
          id: "d",
          text: "Broadcast block rỗng → broadcast giao dịch → giải PoW → miner gom vào block",
        },
      ],
      correctOptionId: "b",
      explanation: "Người dùng broadcast giao dịch, miner gom vào block đang đào, một miner tìm được block hợp lệ bằng PoW, rồi block được broadcast và nối vào bản sao chuỗi của mọi node.",
      source: "/references/blockchain-session-2-slides.pdf#page=26",
    },
    {
      id: "bc-s2-q31",
      prompt: "Tính chất cốt lõi của một Proof-of-Work theo slide là gì?",
      options: [
        {
          id: "a",
          text: "Dễ tạo ra nhưng cần rất nhiều tài nguyên để kiểm tra",
        },
        {
          id: "b",
          text: "Khó tạo (tốn thời gian, năng lượng) nhưng dễ kiểm tra",
        },
        {
          id: "c",
          text: "Khó tạo ra và cũng tốn tài nguyên tương đương để kiểm tra",
        },
        {
          id: "d",
          text: "Dễ tạo ra và chỉ miner tạo ra nó mới kiểm tra được",
        },
      ],
      correctOptionId: "b",
      explanation: "PoW tốn thời gian và năng lượng để tạo ra nhưng ai cũng kiểm tra nhanh được, và nó hoạt động như một quá trình ngẫu nhiên xác suất thấp.",
      source: "/references/blockchain-session-2-slides.pdf#page=27",
    },
    {
      id: "bc-s2-q32",
      prompt: "Bitcoin dùng scheme Proof-of-Work nào?",
      options: [
        {
          id: "a",
          text: "Ethash",
        },
        {
          id: "b",
          text: "Clique",
        },
        {
          id: "c",
          text: "Hashcash",
        },
        {
          id: "d",
          text: "Scrypt",
        },
      ],
      correctOptionId: "c",
      explanation: "Bitcoin dùng Hashcash làm Proof-of-Work.",
      source: "/references/blockchain-session-2-slides.pdf#page=27",
    },
    {
      id: "bc-s2-q33",
      prompt: "Điều kiện để một block hợp lệ trong PoW của Bitcoin là gì?",
      options: [
        {
          id: "a",
          text: "$\\text{SHA256}(\\text{SHA256}(\\text{block\\_header})) < \\text{target}$",
        },
        {
          id: "b",
          text: "$\\text{SHA256}(\\text{SHA256}(\\text{block\\_header})) > \\text{target}$",
        },
        {
          id: "c",
          text: "$\\text{SHA256}(\\text{nonce}) = \\text{target}$",
        },
        {
          id: "d",
          text: "$\\text{SHA256}(\\text{prevHash} + \\text{nonce}) < \\text{difficulty}$",
        },
      ],
      correctOptionId: "a",
      explanation: "Block hợp lệ khi $\\text{SHA256}(\\text{SHA256}(\\text{block\\_header})) < \\text{target}$, tức hash phải bắt đầu bằng nhiều số 0.",
      source: "/references/blockchain-session-2-slides.pdf#page=28",
    },
    {
      id: "bc-s2-q34",
      prompt: "Khi target giảm (nhỏ hơn), điều gì xảy ra?",
      options: [
        {
          id: "a",
          text: "Có nhiều hash hợp lệ hơn nên đào dễ hơn (difficulty giảm)",
        },
        {
          id: "b",
          text: "Block được tạo nhanh hơn vì miner thử ít lần hơn",
        },
        {
          id: "c",
          text: "Có ít hash hợp lệ hơn nên đào khó hơn (difficulty tăng)",
        },
        {
          id: "d",
          text: "Block subsidy tăng gấp đôi để bù cho miner",
        },
      ],
      correctOptionId: "c",
      explanation: "Target nhỏ hơn thì ít hash thỏa điều kiện hơn, nên đào khó hơn và difficulty tăng.",
      source: "/references/blockchain-session-2-slides.pdf#page=28",
    },
    {
      id: "bc-s2-q35",
      prompt: "Miner thay đổi trường nào rồi băm lại hàng tỉ lần để tìm block hợp lệ?",
      options: [
        {
          id: "a",
          text: "nonce",
        },
        {
          id: "b",
          text: "prevHash",
        },
        {
          id: "c",
          text: "target",
        },
        {
          id: "d",
          text: "Merkle root của block trước",
        },
      ],
      correctOptionId: "a",
      explanation: "Miner đổi trường nonce rồi băm lại hàng tỉ lần cho tới khi hash nhỏ hơn target.",
      source: "/references/blockchain-session-2-slides.pdf#page=28",
    },
    {
      id: "bc-s2-q36",
      prompt: "Bitcoin điều chỉnh difficulty để đạt mục tiêu nào?",
      options: [
        {
          id: "a",
          text: "Mỗi block khoảng 1 phút",
        },
        {
          id: "b",
          text: "Mỗi ngày đúng 6 block",
        },
        {
          id: "c",
          text: "Mỗi block khoảng 60 phút",
        },
        {
          id: "d",
          text: "Mỗi block khoảng 10 phút",
        },
      ],
      correctOptionId: "d",
      explanation: "Difficulty được tự điều chỉnh để Bitcoin ra khoảng một block mỗi 10 phút.",
      source: "/references/blockchain-session-2-slides.pdf#page=28",
    },
    {
      id: "bc-s2-q37",
      prompt: "Vì sao viết lại quá khứ trên chuỗi PoW là \"economically infeasible\"?",
      options: [
        {
          id: "a",
          text: "Vì cần có private key của mọi miner đã đào các block phía sau",
        },
        {
          id: "b",
          text: "Vì sửa block cũ thì miner tự mất toàn bộ phần thưởng đã nhận trước",
        },
        {
          id: "c",
          text: "Vì block cũ bị xóa khỏi mọi node sau khi có đủ 6 confirmations",
        },
        {
          id: "d",
          text: "Vì phải làm lại PoW của block đó và mọi block sau, rồi vượt cả mạng",
        },
      ],
      correctOptionId: "d",
      explanation: "Mỗi block cam kết với cả chuỗi PoW phía trước. Muốn sửa block cũ phải làm lại PoW của nó và mọi block sau, trong khi chuỗi trung thực vẫn dài thêm, nên việc này bất khả thi về kinh tế.",
      source: "/references/blockchain-session-2-slides.pdf#page=29",
    },
    {
      id: "bc-s2-q38",
      prompt: "Theo quy ước Bitcoin, bao nhiêu confirmations được coi là gần như chốt và mất khoảng bao lâu?",
      options: [
        {
          id: "a",
          text: "$\\ge 1$ confirmation, khoảng 10 phút",
        },
        {
          id: "b",
          text: "$\\ge 3$ confirmations, khoảng 30 phút",
        },
        {
          id: "c",
          text: "$\\ge 6$ confirmations, khoảng 60 phút",
        },
        {
          id: "d",
          text: "$\\ge 12$ confirmations, khoảng 2 giờ",
        },
      ],
      correctOptionId: "c",
      explanation: "Mỗi block mới là thêm một confirmation. Quy ước Bitcoin là $\\ge 6$ confirmations, khoảng $6 \\times 10 = 60$ phút.",
      source: "/references/blockchain-session-2-slides.pdf#page=30",
    },
    {
      id: "bc-s2-q39",
      prompt: "Finality của Bitcoin theo slide có bản chất gì?",
      options: [
        {
          id: "a",
          text: "Không có finality vì mọi block đều có thể bị thay bất kỳ lúc nào",
        },
        {
          id: "b",
          text: "Deterministic: chốt tuyệt đối và không thể đảo ngược sau 6 block",
        },
        {
          id: "c",
          text: "Deterministic: chốt ngay khi đa số validator đã ký vào block",
        },
        {
          id: "d",
          text: "Probabilistic: không bao giờ đúng 100%, chỉ cực kỳ khó đảo ngược",
        },
      ],
      correctOptionId: "d",
      explanation: "Finality của Bitcoin chỉ là xác suất: càng nhiều confirmation thì càng khó đảo ngược nhưng không bao giờ đúng 100%. PoS và BFT cho finality nhanh hơn hoặc tất định.",
      source: "/references/blockchain-session-2-slides.pdf#page=30",
    },
    {
      id: "bc-s2-q40",
      prompt: "Thành phần nào KHÔNG được slide liệt kê là nội dung cơ bản của một Bitcoin block?",
      options: [
        {
          id: "a",
          text: "Recent transactions",
        },
        {
          id: "b",
          text: "Hash của block trước",
        },
        {
          id: "c",
          text: "Nonce thắng (lời giải bài toán)",
        },
        {
          id: "d",
          text: "Private key của miner",
        },
      ],
      correctOptionId: "d",
      explanation: "Một Bitcoin block chứa các giao dịch gần đây, hash của block trước, nonce thắng và bằng chứng PoW. Private key của miner không nằm trong block.",
      source: "/references/blockchain-session-2-slides.pdf#page=31",
    },
    {
      id: "bc-s2-q41",
      prompt: "Merkle root trong block có vai trò gì theo slide?",
      options: [
        {
          id: "a",
          text: "Quy định target cho block kế tiếp",
        },
        {
          id: "b",
          text: "Lưu số dư hiện tại của mọi address",
        },
        {
          id: "c",
          text: "Tóm tắt toàn bộ giao dịch trong block",
        },
        {
          id: "d",
          text: "Chứa chữ ký số của miner tạo block",
        },
      ],
      correctOptionId: "c",
      explanation: "Merkle root tóm tắt mọi giao dịch trong block; Session 3 sẽ dựng Merkle tree chi tiết.",
      source: "/references/blockchain-session-2-slides.pdf#page=31",
    },
    {
      id: "bc-s2-q42",
      prompt: "Vì sao mining được thiết kế cố ý tốn tài nguyên (deliberately resource-intensive)?",
      options: [
        {
          id: "a",
          text: "Để block ra đều đặn và mạng đạt đồng thuận an toàn, khó giả mạo",
        },
        {
          id: "b",
          text: "Để giới hạn số giao dịch mỗi block và đẩy phí giao dịch lên cao",
        },
        {
          id: "c",
          text: "Để tạo nhu cầu mua phần cứng và từ đó tăng giá trị của Bitcoin",
        },
        {
          id: "d",
          text: "Để chỉ các miner lớn có đủ tài nguyên mới kiểm tra được giao dịch",
        },
      ],
      correctOptionId: "a",
      explanation: "Mining cố ý tốn tài nguyên để block ra đều đặn, và mục đích thật là giúp một mạng không có người đứng đầu đạt đồng thuận an toàn về thứ tự giao dịch.",
      source: "/references/blockchain-session-2-slides.pdf#page=32",
    },
    {
      id: "bc-s2-q43",
      prompt: "Phần thưởng của miner tìm được block hợp lệ gồm những gì?",
      options: [
        {
          id: "a",
          text: "Block subsidy cộng transaction fees của block",
        },
        {
          id: "b",
          text: "Chỉ có transaction fees của các giao dịch trong block",
        },
        {
          id: "c",
          text: "Block subsidy cộng lãi suất từ số coin đang staking",
        },
        {
          id: "d",
          text: "Gas fee trả bằng ETH cộng phần thưởng từ validator",
        },
      ],
      correctOptionId: "a",
      explanation: "Phần thưởng gồm block subsidy (coin mới phát hành) cộng transaction fees của các giao dịch trong block.",
      source: "/references/blockchain-session-2-slides.pdf#page=33",
    },
    {
      id: "bc-s2-q44",
      prompt: "Block subsidy của Bitcoin năm 2024 là 3,125 BTC và halving khoảng mỗi 4 năm. Nếu chưa có thay đổi nào khác, subsidy sau lần halving kế tiếp là bao nhiêu?",
      options: [
        {
          id: "a",
          text: "$6{,}25$ BTC",
        },
        {
          id: "b",
          text: "$3{,}125$ BTC",
        },
        {
          id: "c",
          text: "$1{,}5625$ BTC",
        },
        {
          id: "d",
          text: "$0{,}78125$ BTC",
        },
      ],
      correctOptionId: "c",
      explanation: "Halving chia đôi subsidy: $3{,}125 / 2 = 1{,}5625$ BTC.",
      source: "/references/blockchain-session-2-slides.pdf#page=33",
    },
    {
      id: "bc-s2-q45",
      prompt: "Tổng cung Bitcoin theo slide có đặc điểm gì?",
      options: [
        {
          id: "a",
          text: "Không giới hạn, tăng 2% mỗi năm",
        },
        {
          id: "b",
          text: "Giới hạn ở 21 triệu BTC",
        },
        {
          id: "c",
          text: "Giới hạn ở 21 tỷ BTC",
        },
        {
          id: "d",
          text: "Được điều chỉnh bởi Bitcoin Foundation",
        },
      ],
      correctOptionId: "b",
      explanation: "Phát hành Bitcoin có trần, tổng cung tiến dần tới 21 triệu BTC. Miner cũng không tạo coin miễn phí, vì họ tốn điện thật.",
      source: "/references/blockchain-session-2-slides.pdf#page=33",
    },
    {
      id: "bc-s2-q46",
      prompt: "Mô hình software stack của Blockchain 2.0 trong slide lấy từ nguồn nào?",
      options: [
        {
          id: "a",
          text: "Dinh et al., BLOCKBENCH, SIGMOD 2017",
        },
        {
          id: "b",
          text: "Buterin, Ethereum whitepaper 2014",
        },
        {
          id: "c",
          text: "Nakamoto, Bitcoin whitepaper 2008",
        },
        {
          id: "d",
          text: "Antonopoulos, Mastering Bitcoin",
        },
      ],
      correctOptionId: "a",
      explanation: "Mô hình ngăn xếp lấy từ Dinh et al., BLOCKBENCH, SIGMOD 2017, một mô hình tham chiếu để so sánh các blockchain.",
      source: "/references/blockchain-session-2-slides.pdf#page=34",
    },
    {
      id: "bc-s2-q47",
      prompt: "Ghép đúng tầng trong stack với ví dụ:",
      options: [
        {
          id: "a",
          text: "Consensus layer: LevelDB/RocksDB; Data-model layer: PoW/PoS",
        },
        {
          id: "b",
          text: "Data-model layer: EVM, Docker; Consensus layer: LevelDB/RocksDB",
        },
        {
          id: "c",
          text: "Consensus layer: EVM, Docker; Smart-contract execution engine: PBFT/PoA",
        },
        {
          id: "d",
          text: "Smart-contract execution engine: EVM; Data-model layer: LevelDB/RocksDB",
        },
      ],
      correctOptionId: "d",
      explanation: "Consensus layer gồm PoW, PoS, PBFT, PoA; execution engine là EVM hoặc Docker; data-model layer là key-value store như LevelDB, RocksDB.",
      source: "/references/blockchain-session-2-slides.pdf#page=35",
    },
    {
      id: "bc-s2-q48",
      prompt: "Slide phân biệt Blockchain 1.0 và Blockchain 2.0 thế nào?",
      options: [
        {
          id: "a",
          text: "1.0 là private chain; 2.0 là public chain mở cho mọi người",
        },
        {
          id: "b",
          text: "1.0 dùng Proof-of-Stake; 2.0 chuyển sang Proof-of-Work",
        },
        {
          id: "c",
          text: "1.0 chưa có block; 2.0 mới gom giao dịch thành block",
        },
        {
          id: "d",
          text: "1.0 là chuyển tiền; 2.0 là nền tảng lập trình được",
        },
      ],
      correctOptionId: "d",
      explanation: "Blockchain 1.0 dùng để chuyển tiền; Blockchain 2.0 là nền tảng lập trình được.",
      source: "/references/blockchain-session-2-slides.pdf#page=35",
    },
    {
      id: "bc-s2-q49",
      prompt: "Phát biểu nào đúng theo slide \"Modernizing the picture\"?",
      options: [
        {
          id: "a",
          text: "Bitcoin chuyển sang PoS năm 2022 (\"the Merge\"), Ethereum vẫn dùng PoW",
        },
        {
          id: "b",
          text: "Ethereum chuyển sang PoA năm 2020, Bitcoin chuyển sang PoS năm 2024",
        },
        {
          id: "c",
          text: "Cả Ethereum và Bitcoin vẫn dùng PoW, chỉ đổi thuật toán hash",
        },
        {
          id: "d",
          text: "Ethereum chuyển sang PoS năm 2022 (\"the Merge\"), Bitcoin vẫn dùng PoW",
        },
      ],
      correctOptionId: "d",
      explanation: "Ethereum chuyển sang PoS năm 2022 (\"the Merge\"), validator đặt cọc coin thay vì đốt điện. Bitcoin vẫn dùng PoW.",
      source: "/references/blockchain-session-2-slides.pdf#page=36",
    },
    {
      id: "bc-s2-q50",
      prompt: "So với PoW, slide nói PoS dùng ít năng lượng hơn khoảng bao nhiêu?",
      options: [
        {
          id: "a",
          text: "Khoảng 99,9%",
        },
        {
          id: "b",
          text: "Khoảng 90%",
        },
        {
          id: "c",
          text: "Khoảng 50%",
        },
        {
          id: "d",
          text: "Khoảng 10%",
        },
      ],
      correctOptionId: "a",
      explanation: "PoS dùng ít hơn khoảng 99,9% năng lượng so với PoW nhưng dựa trên giả định an toàn khác.",
      source: "/references/blockchain-session-2-slides.pdf#page=36",
    },
    {
      id: "bc-s2-q51",
      prompt: "Theo slide Web3, Web1, Web2, Web3 lần lượt là:",
      options: [
        {
          id: "a",
          text: "read; read + write (platforms own your data); read + write + own",
        },
        {
          id: "b",
          text: "read + write; read (platforms own your data); read + own",
        },
        {
          id: "c",
          text: "read; write (platforms own your data); read + write + share",
        },
        {
          id: "d",
          text: "read + own; read + write (platforms own your data); read",
        },
      ],
      correctOptionId: "a",
      explanation: "Web1 chỉ đọc; Web2 đọc và ghi nhưng nền tảng sở hữu dữ liệu; Web3 đọc, ghi và sở hữu.",
      source: "/references/blockchain-session-2-slides.pdf#page=37",
    },
    {
      id: "bc-s2-q52",
      prompt: "Thái độ slide khuyên đối với thuật ngữ Web3 là gì?",
      options: [
        {
          id: "a",
          text: "Web3 là chuẩn kỹ thuật đã được W3C công nhận và áp dụng rộng rãi",
        },
        {
          id: "b",
          text: "Web3 chỉ là tên gọi khác của Ethereum và các dapp chạy trên đó",
        },
        {
          id: "c",
          text: "Web3 là hướng đi và cũng là thuật ngữ marketing, cần soi xét tuyên bố",
        },
        {
          id: "d",
          text: "Web3 đã thay thế hoàn toàn Web2 trong các ứng dụng phổ biến hiện nay",
        },
      ],
      correctOptionId: "c",
      explanation: "Web3 là một hướng đi và cũng là thuật ngữ marketing, nên cần soi xét các tuyên bố cụ thể.",
      source: "/references/blockchain-session-2-slides.pdf#page=37",
    },
    {
      id: "bc-s2-q53",
      prompt: "Layer-2 (L2) giải quyết vấn đề gì của L1 theo slide?",
      options: [
        {
          id: "a",
          text: "L1 thiếu bảo mật nên L2 thay thế hoàn toàn tầng consensus của L1",
        },
        {
          id: "b",
          text: "L1 không hỗ trợ smart contract nên L2 bổ sung EVM cho các chain cũ",
        },
        {
          id: "c",
          text: "L1 an toàn nhưng chậm và đắt lúc cao điểm; L2 gộp giao dịch rồi chốt về L1",
        },
        {
          id: "d",
          text: "L1 không có native coin nên L2 phát hành token riêng để trả phí gas",
        },
      ],
      correctOptionId: "c",
      explanation: "L1 an toàn nhưng chậm và đắt lúc cao điểm. L2 gộp nhiều giao dịch rồi chốt bằng chứng về L1.",
      source: "/references/blockchain-session-2-slides.pdf#page=38",
    },
    {
      id: "bc-s2-q54",
      prompt: "Nhóm nào gồm toàn ZK / validity rollups theo slide?",
      options: [
        {
          id: "a",
          text: "zkSync, StarkNet, Scroll, Linea, Polygon zkEVM",
        },
        {
          id: "b",
          text: "Polygon PoS, Polkadot, Cosmos, StarkNet",
        },
        {
          id: "c",
          text: "Arbitrum, Base, Optimism, Polygon zkEVM",
        },
        {
          id: "d",
          text: "Arbitrum, StarkNet, Polygon PoS, Linea",
        },
      ],
      correctOptionId: "a",
      explanation: "ZK hoặc validity rollups gồm zkSync, StarkNet, Scroll, Linea, Polygon zkEVM. Arbitrum, Base, Optimism là optimistic rollups; Polygon PoS là sidechain.",
      source: "/references/blockchain-session-2-slides.pdf#page=38",
    },
    {
      id: "bc-s2-q55",
      prompt: "Polygon PoS được slide xếp vào nhóm nào?",
      options: [
        {
          id: "a",
          text: "Optimistic rollup",
        },
        {
          id: "b",
          text: "ZK rollup",
        },
        {
          id: "c",
          text: "Layer-1 PoW",
        },
        {
          id: "d",
          text: "Sidechain",
        },
      ],
      correctOptionId: "d",
      explanation: "Polygon PoS thuộc nhóm sidechains và parachains, cùng với hệ Polkadot và Cosmos.",
      source: "/references/blockchain-session-2-slides.pdf#page=38",
    },
    {
      id: "bc-s2-q56",
      prompt: "Ngộ nhận \"Immutable = literally unchangeable\" được slide chỉnh lại thế nào?",
      options: [
        {
          id: "a",
          text: "Đúng, dữ liệu blockchain không bao giờ có thể thay đổi",
        },
        {
          id: "b",
          text: "Immutable chỉ áp dụng cho private blockchain",
        },
        {
          id: "c",
          text: "Chỉ immutable sau khi được ngân hàng xác nhận",
        },
        {
          id: "d",
          text: "Tamper-evident cộng với chi phí viết lại rất cao",
        },
      ],
      correctOptionId: "d",
      explanation: "Immutable trong thực tế là tamper-evident cộng chi phí viết lại rất cao, không phải tuyệt đối không đổi được.",
      source: "/references/blockchain-session-2-slides.pdf#page=40",
    },
    {
      id: "bc-s2-q57",
      prompt: "Ngộ nhận \"All blockchains use PoW\" được slide chỉnh lại thế nào?",
      options: [
        {
          id: "a",
          text: "Chỉ Bitcoin và Ethereum dùng PoW",
        },
        {
          id: "b",
          text: "Ethereum dùng PoS từ 2022; còn có PoA, BFT",
        },
        {
          id: "c",
          text: "Mọi private blockchain đều dùng PoW",
        },
        {
          id: "d",
          text: "PoW đã bị loại bỏ khỏi mọi blockchain",
        },
      ],
      correctOptionId: "b",
      explanation: "Không phải chain nào cũng dùng PoW: Ethereum dùng PoS từ 2022, ngoài ra còn PoA và BFT.",
      source: "/references/blockchain-session-2-slides.pdf#page=40",
    },
    {
      id: "bc-s2-q58",
      prompt: "Trong Lab 02, cách kiểm tra hash chain của TrustKeys L1 là gì?",
      options: [
        {
          id: "a",
          text: "So sánh chữ ký của validator với public key đã công bố",
        },
        {
          id: "b",
          text: "Kiểm tra parentHash mỗi block bằng hash của block trước",
        },
        {
          id: "c",
          text: "Kiểm tra mọi block trong tip đều có cùng số giao dịch",
        },
        {
          id: "d",
          text: "Kiểm tra nonce của mỗi block có nhỏ hơn target của mạng",
        },
      ],
      correctOptionId: "b",
      explanation: "Lab 02 kiểm tra parentHash của mỗi block có bằng đúng hash của block ngay trước hay không; khớp hết thì chuỗi liền mạch.",
      source: "/references/blockchain-session-2-slides.pdf#page=43",
    },
    {
      id: "bc-s2-q59",
      prompt: "Lab 02 truy vấn mạng bằng giao thức nào và cần những gì?",
      options: [
        {
          id: "a",
          text: "JSON-RPC, cần MetaMask đã import key",
        },
        {
          id: "b",
          text: "REST API, cần private key",
        },
        {
          id: "c",
          text: "WebSocket, cần seed phrase",
        },
        {
          id: "d",
          text: "JSON-RPC, không cần wallet hay key",
        },
      ],
      correctOptionId: "d",
      explanation: "Lab hỏi block mới nhất qua JSON-RPC trên mạng thật và chỉ đọc dữ liệu, không cần wallet hay key.",
      source: "/references/blockchain-session-2-slides.pdf#page=43",
    },
    {
      id: "bc-s2-q60",
      prompt: "Chạy lại chain explorer sau một phút thấy block tip cao hơn. Điều đó cho thấy gì?",
      options: [
        {
          id: "a",
          text: "Chuỗi vừa bị fork và cần chọn lại nhánh",
        },
        {
          id: "b",
          text: "Chuỗi đang sống và chỉ nối thêm (append-only)",
        },
        {
          id: "c",
          text: "Explorer đang đọc nhầm sang một mạng khác",
        },
        {
          id: "d",
          text: "Các block cũ vừa bị ghi đè bằng block mới",
        },
      ],
      correctOptionId: "b",
      explanation: "Tip cao hơn sau một phút cho thấy chuỗi đang chạy và chỉ nối thêm block mới.",
      source: "/references/blockchain-session-2-slides.pdf#page=44",
    },
    {
      id: "bc-s2-q61",
      prompt: "Câu hỏi thảo luận của lab: block có trường extraData dài 97 byte (> 32). Điều này gợi ý họ consensus nào và khác Bitcoin PoW thế nào?",
      options: [
        {
          id: "a",
          text: "Proof-of-Work: extraData chứa nonce dài hơn nên miner phải thử nhiều lần hơn Bitcoin",
        },
        {
          id: "b",
          text: "Proof-of-Stake: extraData lưu số coin đã stake của validator đề xuất block đó",
        },
        {
          id: "c",
          text: "Proof-of-Authority (clique): extraData chứa chữ ký của signer đã biết, không giải câu đố hash",
        },
        {
          id: "d",
          text: "PBFT: extraData lưu danh sách giao dịch bị từ chối trong vòng bỏ phiếu trước",
        },
      ],
      correctOptionId: "c",
      explanation: "TrustKeys L1 chạy PoA (clique): extraData gồm 32 byte vanity cộng 65 byte chữ ký signer, $32 + 65 = 97$. Block do validator đã biết ký thay vì giải câu đố hash như Bitcoin PoW.",
      source: "/references/blockchain-session-2-slides.pdf#page=45",
    },
  ],
};
