import type { Chapter } from "@/types/quiz";

// Bộ rút gọn từ 181 câu A1–G30 do Ju cung cấp (ngày 09/12/2026): giữ 97 câu, mỗi slide có nội dung và mỗi phần worksheet còn ít nhất một câu.
// ID giữ nguyên theo bản gốc (có khoảng trống là câu đã bỏ). Bản đủ 181 câu: session-4-legacy.ts. Xem docs/session-4-sources.md.
// Giải thích dựa trên slide, worksheet và tài liệu Bitcoin chính thức.

export const session4: Chapter = {
  id: "session-4",
  title: "Session 4: Bitcoin chuyên sâu và đồng thuận",
  description: "73 câu ôn tập Session 4 và Lab 4: UTXO, Bitcoin Script, SegWit và Taproot, phí và mempool, mining và difficulty, đồng thuận Nakamoto, tấn công 51%, BFT và Lightning Network.",
  revision: 5,
  questions: [
    {
      id: "bc-session4-q001",
      prompt: "Bài toán cốt lõi mà Bitcoin giải quyết theo slide là gì?",
      options: [
        {
          id: "a",
          text: "Bảo mật giao dịch bằng cách mã hóa toàn bộ nội dung trên chuỗi",
        },
        {
          id: "b",
          text: "Double-spending mà không cần trusted third party",
        },
        {
          id: "c",
          text: "Giảm phí chuyển tiền quốc tế nhờ ngân hàng trung gian xác nhận nhanh",
        },
        {
          id: "d",
          text: "Tạo tiền điện tử mà danh tính mọi người dùng đều được xác minh",
        },
      ],
      correctOptionId: "b",
      explanation: "Chi tiêu hai lần là dùng cùng một khoản tiền cho nhiều giao dịch. Bitcoin dùng lịch sử chung và PoW để ngăn việc này mà không cần bên trung gian tin cậy.",
      source: "/references/session-4-slides.pdf#page=5",
    },
    {
      id: "bc-session4-q006",
      prompt: "Một Bitcoin transaction thông thường làm gì với UTXO?",
      options: [
        {
          id: "a",
          text: "Trừ dần giá trị trên UTXO cũ, phần còn lại giữ nguyên txid",
        },
        {
          id: "b",
          text: "Tiêu UTXO cũ và tạo output mới",
        },
        {
          id: "c",
          text: "Khóa UTXO cũ tới khi người nhận xác nhận rồi mới chuyển",
        },
        {
          id: "d",
          text: "Cập nhật số dư của địa chỉ gửi và địa chỉ nhận",
        },
      ],
      correctOptionId: "b",
      explanation: "Giao dịch tiêu các UTXO được tham chiếu rồi tạo đầu ra mới. Nó không sửa trực tiếp giá trị của UTXO cũ.",
      source: "/references/session-4-slides.pdf#page=7",
    },
    {
      id: "bc-session4-q007",
      prompt: "“Balance Bitcoin của Alice” được hiểu chính xác nhất là gì?",
      options: [
        {
          id: "a",
          text: "Một biến balance duy nhất trong blockchain",
        },
        {
          id: "b",
          text: "Số BTC ghi trong wallet.dat",
        },
        {
          id: "c",
          text: "Tổng mọi transaction Alice từng nhận",
        },
        {
          id: "d",
          text: "Tổng các UTXO mà khóa của Alice có thể mở",
        },
      ],
      correctOptionId: "d",
      explanation: "Ví cộng các UTXO có thể chi tiêu để hiển thị số dư. Những khoản đã tiêu không còn được cộng dù Alice từng nhận chúng.",
      source: "/references/session-4-slides.pdf#page=6",
    },
    {
      id: "bc-session4-q008",
      prompt: "Một lợi thế của UTXO model về song song hóa là gì?",
      options: [
        {
          id: "a",
          text: "Transaction tiêu các UTXO khác nhau có thể tương đối độc lập",
        },
        {
          id: "b",
          text: "Mọi transaction của một người phải có nonce tuần tự",
        },
        {
          id: "c",
          text: "Mọi transaction phải sửa cùng một balance",
        },
        {
          id: "d",
          text: "Một UTXO có thể được nhiều transaction tiêu một phần cùng lúc",
        },
      ],
      correctOptionId: "a",
      explanation: "Hai giao dịch dùng các UTXO khác nhau không tranh chấp cùng đầu vào. Điều này tạo điều kiện xử lý độc lập, dù vẫn phải kiểm tra các quy tắc chung.",
      source: "/references/session-4-slides.pdf#page=6",
    },
    {
      id: "bc-session4-q011",
      prompt: "Thông tin nào phù hợp nhất với một transaction input?",
      options: [
        {
          id: "a",
          text: "Previous txid, output index và unlocking data",
        },
        {
          id: "b",
          text: "Amount, địa chỉ người nhận và locking script mới",
        },
        {
          id: "c",
          text: "Địa chỉ người gửi, số dư hiện tại và chữ ký",
        },
        {
          id: "d",
          text: "Previous block hash, output index và public key của miner",
        },
      ],
      correctOptionId: "a",
      explanation: "txid cùng chỉ số output xác định khoản đang tiêu; dữ liệu mở khóa chứng minh quyền chi tiêu. Khóa riêng không được đưa vào giao dịch.",
      source: "/references/session-4-slides.pdf#page=8",
    },
    {
      id: "bc-session4-q012",
      prompt: "Một transaction output thường chứa gì?",
      options: [
        {
          id: "a",
          text: "Previous txid, output index và scriptSig",
        },
        {
          id: "b",
          text: "Value và chữ ký của người nhận",
        },
        {
          id: "c",
          text: "Value và locking script",
        },
        {
          id: "d",
          text: "Địa chỉ người gửi và số dư còn lại sau giao dịch",
        },
      ],
      correctOptionId: "c",
      explanation: "Output nêu giá trị tính bằng satoshi và scriptPubKey, tức điều kiện khóa. Giao dịch sau phải thỏa điều kiện ấy để tiêu output.",
      source: "/references/session-4-slides.pdf#page=8",
    },
    {
      id: "bc-session4-q013",
      prompt: "Một UTXO khi được sử dụng sẽ được xử lý thế nào?",
      options: [
        {
          id: "a",
          text: "Có thể tiêu từng phần trực tiếp",
        },
        {
          id: "b",
          text: "Có thể tiêu lặp lại nếu còn balance",
        },
        {
          id: "c",
          text: "Được tiêu một lần và toàn bộ",
        },
        {
          id: "d",
          text: "Được tiêu một lần, phần chưa dùng tự quay về UTXO cũ",
        },
      ],
      correctOptionId: "c",
      explanation: "Một UTXO được tiêu trọn vẹn một lần. Nếu cần giữ lại tiền thừa, giao dịch tạo output mới trả về người gửi.",
      source: "/references/session-4-slides.pdf#page=8",
    },
    {
      id: "bc-session4-q015",
      prompt: "Nếu người dùng quên tạo change output thì điều gì xảy ra?",
      options: [
        {
          id: "a",
          text: "Phần còn lại trở thành fee",
        },
        {
          id: "b",
          text: "Transaction tự động bị reject",
        },
        {
          id: "c",
          text: "Phần còn lại được hoàn tự động",
        },
        {
          id: "d",
          text: "Miner tự tạo change output",
        },
      ],
      correctOptionId: "a",
      explanation: "Không tạo output tiền thừa khiến phần dư được tính vào phí nếu giao dịch được chấp nhận. Ví có thể cảnh báo, nhưng giao thức không tự hoàn tiền.",
      source: "/references/session-4-slides.pdf#page=8",
    },
    {
      id: "bc-session4-q017",
      prompt: "Giá trị miner có thể nhận từ coinbase gồm gì?",
      options: [
        {
          id: "a",
          text: "Chỉ subsidy",
        },
        {
          id: "b",
          text: "Subsidy + transaction fees",
        },
        {
          id: "c",
          text: "Chỉ transaction fees",
        },
        {
          id: "d",
          text: "Toàn bộ BTC trong block",
        },
      ],
      correctOptionId: "b",
      explanation: "Mức nhận tối đa là trợ cấp block cộng phí giao dịch trong block. Phí chuyển từ người dùng sang miner, không phải BTC mới được phát hành.",
      source: "/references/session-4-slides.pdf#page=9",
    },
    {
      id: "bc-session4-q020",
      prompt: "Coinbase maturity chủ yếu giúp giảm rủi ro nào?",
      options: [
        {
          id: "a",
          text: "Miner tiêu phần thưởng trước khi chia cho các thành viên pool",
        },
        {
          id: "b",
          text: "Chữ ký coinbase bị sửa làm đổi txid (malleability)",
        },
        {
          id: "c",
          text: "Reward của một block bị mất do reorganization",
        },
        {
          id: "d",
          text: "Phát hành vượt trần 21 triệu khi nhiều block ra cùng lúc",
        },
      ],
      correctOptionId: "c",
      explanation: "Nếu block bị thay khỏi chuỗi, phần thưởng của nó cũng mất hiệu lực. Chờ 100 block hạn chế lan truyền rủi ro này sang các giao dịch con.",
      source: "/references/session-4-slides.pdf#page=9",
    },
    {
      id: "bc-session4-q025",
      prompt: "Alice có một UTXO 0.8 BTC, muốn gửi Bob 0.5 BTC và trả fee 0.0001 BTC. Change hợp lý là bao nhiêu?",
      options: [
        {
          id: "a",
          text: "0.3000 BTC",
        },
        {
          id: "b",
          text: "0.2999 BTC",
        },
        {
          id: "c",
          text: "0.1999 BTC",
        },
        {
          id: "d",
          text: "0.7999 BTC",
        },
      ],
      correctOptionId: "b",
      explanation: "Tiền thừa: $0{,}8 - 0{,}5 - 0{,}0001 = 0{,}2999$ BTC. Hai output trả Bob và Alice cộng lại bằng đầu vào trừ phí.",
      source: "/references/session-4-slides.pdf#page=19",
    },
    {
      id: "bc-session4-q027",
      prompt: "Vì sao Bitcoin Script cố ý không Turing-complete?",
      options: [
        {
          id: "a",
          text: "Để Script chạy nhanh hơn EVM nhờ được biên dịch sang mã máy",
        },
        {
          id: "b",
          text: "Để tránh loop tùy ý, dễ xác định việc thực thi sẽ kết thúc",
        },
        {
          id: "c",
          text: "Vì opcode lặp từng gây lỗi tràn số trong SHA-256 nên bị gỡ",
        },
        {
          id: "d",
          text: "Để miner tính phí theo số bước thực thi giống gas",
        },
      ],
      correctOptionId: "b",
      explanation: "Script không có vòng lặp tùy ý và có giới hạn thực thi. Nhờ đó việc xác minh có phạm vi hữu hạn, tránh chương trình chạy mãi.",
      source: "/references/session-4-slides.pdf#page=10",
    },
    {
      id: "bc-session4-q182",
      prompt: "Theo slide, một Bitcoin Script được coi là hợp lệ khi nào?",
      options: [
        {
          id: "a",
          text: "Khi chạy hết các opcode và kết thúc với TRUE trên đỉnh stack",
        },
        {
          id: "b",
          text: "Khi tổng gas tiêu thụ không vượt quá gas limit của giao dịch",
        },
        {
          id: "c",
          text: "Khi vòng lặp trong script dừng trước giới hạn 201 lần lặp",
        },
        {
          id: "d",
          text: "Khi miner xác nhận script và đưa giao dịch vào một block",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 10: stack machine: push data, execute opcodes, end with TRUE = valid. Script không có vòng lặp và không đo phí thực thi (no fee-metering), nên không có gas limit; tính hợp lệ do mọi node tự kiểm giống hệt nhau, không phụ thuộc miner.",
      source: "/references/session-4-slides.pdf#page=10",
    },
    {
      id: "bc-session4-q031",
      prompt: "Để tiêu một P2PKH output, người chi tiêu thường cung cấp gì?",
      options: [
        {
          id: "a",
          text: "Chữ ký và địa chỉ 1... của người nhận",
        },
        {
          id: "b",
          text: "Signature và public key",
        },
        {
          id: "c",
          text: "Public key và hash160 của private key",
        },
        {
          id: "d",
          text: "Chữ ký và redeem script đã băm",
        },
      ],
      correctOptionId: "b",
      explanation: "Khóa công khai phải băm ra đúng hash đã khóa; chữ ký phải hợp lệ với khóa đó. Người chi tiêu không công bố khóa riêng.",
      source: "/references/session-4-slides.pdf#page=11",
    },
    {
      id: "bc-session4-q183",
      prompt: "Một output P2SH khóa tiền vào giá trị nào?",
      options: [
        {
          id: "a",
          text: "Khóa công khai của người nhận, viết ở dạng nén 33 byte",
        },
        {
          id: "b",
          text: "Băm của redeem script, H(script), thay cho chính script",
        },
        {
          id: "c",
          text: "Toàn bộ redeem script, ghi rõ ngay trong output",
        },
        {
          id: "d",
          text: "Băm của chữ ký multisig mà người nhận sẽ tạo ra sau này",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 12: lock to H(script) instead of the script itself; người tiêu tiết lộ redeem script và dữ liệu thỏa nó khi tiêu. Khuôn mẫu: commit to a hash now, reveal the program later, tiền đề cho Taproot/MAST.",
      source: "/references/session-4-slides.pdf#page=12",
    },
    {
      id: "bc-session4-q038",
      prompt: "Ứng dụng nổi bật ban đầu của P2SH là gì?",
      options: [
        {
          id: "a",
          text: "Multisig",
        },
        {
          id: "b",
          text: "Ẩn số tiền của giao dịch",
        },
        {
          id: "c",
          text: "Thanh toán off-chain như Lightning",
        },
        {
          id: "d",
          text: "Gộp nhiều chữ ký Schnorr thành một",
        },
      ],
      correctOptionId: "a",
      explanation: "P2SH cho phép điều kiện như cần 2 trong 3 chữ ký mà người gửi chỉ dùng một địa chỉ. Sự phức tạp được chuyển sang lúc chi tiêu.",
      source: "/references/session-4-slides.pdf#page=12",
    },
    {
      id: "bc-session4-q043",
      prompt: "P2TR Taproot thường dùng dạng address nào?",
      options: [
        {
          id: "a",
          text: "3... Base58Check",
        },
        {
          id: "b",
          text: "bc1p... Bech32m",
        },
        {
          id: "c",
          text: "bc1q... Bech32",
        },
        {
          id: "d",
          text: "1... Base58Check",
        },
      ],
      correctOptionId: "b",
      explanation: "Taproot dùng witness phiên bản 1 với Bech32m, tạo tiền tố bc1p trên mainnet. Bech32m khác checksum Bech32 của phiên bản 0.",
      source: "/references/session-4-slides.pdf#page=15",
    },
    {
      id: "bc-session4-q044",
      prompt: "SegWit trực tiếp xử lý vấn đề nổi bật nào?",
      options: [
        {
          id: "a",
          text: "Double-spend khi giao dịch chưa có xác nhận nào",
        },
        {
          id: "b",
          text: "Address reuse làm lộ lịch sử giao dịch",
        },
        {
          id: "c",
          text: "Transaction malleability",
        },
        {
          id: "d",
          text: "Selfish mining của các pool lớn",
        },
      ],
      correctOptionId: "c",
      explanation: "SegWit tách witness khỏi txid, ngăn sửa chữ ký làm đổi txid với giao dịch thỏa điều kiện SegWit. Nó không loại bỏ mọi cách biến đổi giao dịch.",
      source: "/references/session-4-slides.pdf#page=13",
    },
    {
      id: "bc-session4-q046",
      prompt: "Công thức weight được slide sử dụng là gì?",
      options: [
        {
          id: "a",
          text: "$\\text{baseSize} + \\text{witnessSize}$",
        },
        {
          id: "b",
          text: "$\\text{baseSize} \\times 4 + \\text{witnessSize}$",
        },
        {
          id: "c",
          text: "$\\text{baseSize} \\times \\text{witnessSize}$",
        },
        {
          id: "d",
          text: "$\\text{baseSize} / 4$",
        },
      ],
      correctOptionId: "b",
      explanation: "Mỗi byte phần cơ sở tính 4 đơn vị trọng lượng, mỗi byte witness tính 1. $\\text{witnessSize}$ ở đây là phần dữ liệu thêm ngoài baseSize.",
      source: "/references/session-4-slides.pdf#page=13",
    },
    {
      id: "bc-session4-q049",
      prompt: "Vì sao SegWit có thể được triển khai như soft fork?",
      options: [
        {
          id: "a",
          text: "Node cũ vẫn có thể chấp nhận chuỗi theo quy tắc tương thích",
        },
        {
          id: "b",
          text: "Mọi node cũ bị loại khỏi mạng",
        },
        {
          id: "c",
          text: "Vì SegWit không thay đổi transaction",
        },
        {
          id: "d",
          text: "Vì mọi node phải nâng cấp cùng lúc tại một block định trước",
        },
      ],
      correctOptionId: "a",
      explanation: "Node cũ chấp nhận dạng giao dịch tương thích nhưng không kiểm tra đầy đủ điều kiện witness mới. Node nâng cấp áp dụng thêm ràng buộc SegWit.",
      source: "/references/session-4-slides.pdf#page=13",
    },
    {
      id: "bc-session4-q050",
      prompt: "BIP-340 liên quan chủ yếu tới gì?",
      options: [
        {
          id: "a",
          text: "RBF (replace-by-fee)",
        },
        {
          id: "b",
          text: "P2SH multisig",
        },
        {
          id: "c",
          text: "SegWit v0 witness",
        },
        {
          id: "d",
          text: "Schnorr signatures",
        },
      ],
      correctOptionId: "d",
      explanation: "BIP-340 đặc tả chữ ký Schnorr trên secp256k1. Nó là phần chữ ký của bộ nâng cấp Taproot, không phải quy tắc tăng phí RBF.",
      source: "/references/session-4-slides.pdf#page=14",
    },
    {
      id: "bc-session4-q053",
      prompt: "Một lợi ích quan trọng của Taproot là gì?",
      options: [
        {
          id: "a",
          text: "Có thể chỉ tiết lộ script branch cần dùng, cải thiện privacy và hiệu quả",
        },
        {
          id: "b",
          text: "Gộp mọi script branch vào chữ ký nên không cần Merkle tree",
        },
        {
          id: "c",
          text: "Bắt buộc tiết lộ toàn bộ script tree để node kiểm đủ điều kiện",
        },
        {
          id: "d",
          text: "Chuyển địa chỉ sang Base58Check để ví cũ vẫn đọc được",
        },
      ],
      correctOptionId: "a",
      explanation: "Đường script chỉ tiết lộ script được dùng và đường chứng minh; đường khóa có thể không tiết lộ script nào. Điều này tiết kiệm dữ liệu và tăng riêng tư.",
      source: "/references/session-4-slides.pdf#page=14",
    },
    {
      id: "bc-session4-q056",
      prompt: "Transaction fee của Bitcoin phụ thuộc trực tiếp nhất vào yếu tố nào?",
      options: [
        {
          id: "a",
          text: "Giá trị BTC gửi",
        },
        {
          id: "b",
          text: "Số confirmation mà người nhận yêu cầu",
        },
        {
          id: "c",
          text: "Số BTC người gửi sở hữu",
        },
        {
          id: "d",
          text: "Kích thước/vsize và fee rate",
        },
      ],
      correctOptionId: "d",
      explanation: "Phí bằng vsize nhân mức phí trên mỗi vB. Gửi nhiều BTC hơn không tự làm giao dịch tốn nhiều chỗ hơn.",
      source: "/references/session-4-slides.pdf#page=16",
    },
    {
      id: "bc-session4-q057",
      prompt: "Một transaction 141 vB ở 10 sat/vB trả khoảng bao nhiêu fee?",
      options: [
        {
          id: "a",
          text: "141 sat",
        },
        {
          id: "b",
          text: "1,410 sat",
        },
        {
          id: "c",
          text: "14,100 sat",
        },
        {
          id: "d",
          text: "141,000 sat",
        },
      ],
      correctOptionId: "b",
      explanation: "$141 \\times 10 = 1.410$ satoshi. Đây là phép nhân kích thước ảo với mức phí, không phải phần trăm số BTC chuyển đi.",
      source: "/references/session-4-slides.pdf#page=16",
    },
    {
      id: "bc-session4-q059",
      prompt: "Mempool nên được hiểu thế nào?",
      options: [
        {
          id: "a",
          text: "Mỗi node có waiting room riêng, không có một mempool toàn cục duy nhất",
        },
        {
          id: "b",
          text: "Một database duy nhất do Bitcoin Core quản lý toàn cầu",
        },
        {
          id: "c",
          text: "Chỉ mining pool mới có mempool",
        },
        {
          id: "d",
          text: "Là nơi chứa confirmed transaction",
        },
      ],
      correctOptionId: "a",
      explanation: "Mỗi node tự lưu tập giao dịch chưa xác nhận mà nó chấp nhận. Do thời điểm nhận và chính sách khác nhau, các mempool có thể không giống nhau.",
      source: "/references/session-4-slides.pdf#page=17",
    },
    {
      id: "bc-session4-q061",
      prompt: "RBF, BIP-125, cho phép điều gì?",
      options: [
        {
          id: "a",
          text: "Thay giao dịch đã có 1 xác nhận bằng bản trả phí cao hơn",
        },
        {
          id: "b",
          text: "Phát lại transaction tiêu cùng coin với fee cao hơn",
        },
        {
          id: "c",
          text: "Tạo giao dịch con phí cao để kéo giao dịch cha vào block",
        },
        {
          id: "d",
          text: "Gửi lại đúng giao dịch cũ để thêm node nhận được",
        },
      ],
      correctOptionId: "b",
      explanation: "RBF thay giao dịch chưa xác nhận bằng giao dịch xung đột trả phí cao hơn theo chính sách node. Nó không sửa một giao dịch đã nằm chắc trong lịch sử chuỗi.",
      source: "/references/session-4-slides.pdf#page=17",
    },
    {
      id: "bc-session4-q062",
      prompt: "CPFP hoạt động theo ý tưởng nào?",
      options: [
        {
          id: "a",
          text: "Gửi lại giao dịch cha với phí cao hơn, tiêu cùng UTXO",
        },
        {
          id: "b",
          text: "Miner gộp phí của cha và con rồi chia đều cho pool",
        },
        {
          id: "c",
          text: "Tạo high-fee child tiêu output của low-fee parent để package hấp dẫn hơn",
        },
        {
          id: "d",
          text: "Giao dịch con thay thế cha, cha bị xóa khỏi mempool",
        },
      ],
      correctOptionId: "c",
      explanation: "Giao dịch con trả phí cao và tiêu output của giao dịch cha. Muốn nhận phí con, miner phải đưa cả cha vào block, khiến cả nhóm hấp dẫn hơn.",
      source: "/references/session-4-slides.pdf#page=17",
    },
    {
      id: "bc-session4-q064",
      prompt: "Vì sao transaction 2-input thường đắt hơn 1-input ở cùng fee rate?",
      options: [
        {
          id: "a",
          text: "Vì transaction thường có vsize lớn hơn",
        },
        {
          id: "b",
          text: "Vì gửi nhiều BTC hơn",
        },
        {
          id: "c",
          text: "Vì giao thức cộng một khoản phí cố định cho mỗi input",
        },
        {
          id: "d",
          text: "Vì phí tính theo phần trăm tổng giá trị các input",
        },
      ],
      correctOptionId: "a",
      explanation: "Thêm input thường cần thêm tham chiếu và dữ liệu mở khóa, làm vsize tăng. Với cùng sat/vB và loại input tương đương, phí vì thế cao hơn.",
      source: "/references/session-4-slides.pdf#page=19",
    },
    {
      id: "bc-session4-q066",
      prompt: "Ordinals/inscriptions năm 2023 tận dụng vùng nào để đưa dữ liệu ảnh/text vào Bitcoin?",
      options: [
        {
          id: "a",
          text: "OP_RETURN trong scriptPubKey, giới hạn 80 byte",
        },
        {
          id: "b",
          text: "Coinbase input của miner",
        },
        {
          id: "c",
          text: "Witness data",
        },
        {
          id: "d",
          text: "Trường version của block header",
        },
      ],
      correctOptionId: "c",
      explanation: "Inscriptions đưa dữ liệu vào witness của giao dịch Bitcoin. Dữ liệu vẫn sử dụng trọng lượng block, không phải được lưu miễn phí ngoài chuỗi.",
      source: "/references/session-4-slides.pdf#page=18",
    },
    {
      id: "bc-session4-q072",
      prompt: "Một transaction có weight 749 WU sẽ có vsize theo cách tính trong lab là bao nhiêu?",
      options: [
        {
          id: "a",
          text: "186 vB",
        },
        {
          id: "b",
          text: "187 vB",
        },
        {
          id: "c",
          text: "749 vB",
        },
        {
          id: "d",
          text: "188 vB",
        },
      ],
      correctOptionId: "d",
      explanation: "$749 / 4 = 187{,}25$, làm tròn lên thành $\\lceil 187{,}25 \\rceil = 188$ vB. 187 vB là kết quả cắt phần lẻ và không đúng quy tắc đã nêu.",
      source: "/references/session-4-worksheet.pdf#page=2",
    },
    {
      id: "bc-session4-q073",
      prompt: "Transaction 187 vB ở khoảng 3.6 triệu sat/vB sẽ trả xấp xỉ bao nhiêu?",
      options: [
        {
          id: "a",
          text: "0.067 BTC",
        },
        {
          id: "b",
          text: "0.67 BTC",
        },
        {
          id: "c",
          text: "6.73 BTC",
        },
        {
          id: "d",
          text: "67.3 BTC",
        },
      ],
      correctOptionId: "c",
      explanation: "$187 \\times 3.600.000 = 673.200.000$ satoshi $= 6{,}732$ BTC. Làm tròn đến hai chữ số thập phân được khoảng 6,73 BTC.",
      source: "/references/session-4-worksheet.pdf#page=2",
    },
    {
      id: "bc-session4-q077",
      prompt: "Tập nào sau đây gồm các trường chính của Bitcoin block header?",
      options: [
        {
          id: "a",
          text: "version, previous hash, txid, time, bits, nonce",
        },
        {
          id: "b",
          text: "version, previous hash, Merkle root, time, target, extraNonce",
        },
        {
          id: "c",
          text: "version, previous hash, Merkle root, time, bits, nonce",
        },
        {
          id: "d",
          text: "previous hash, Merkle root, coinbase, time, difficulty, nonce",
        },
      ],
      correctOptionId: "c",
      explanation: "Sáu trường gồm version, hash block trước, Merkle root, thời gian, bits và nonce. bits mã hóa ngưỡng PoW; nonce là giá trị được thay đổi để thử băm.",
      source: "/references/session-4-slides.pdf#page=21",
    },
    {
      id: "bc-session4-q078",
      prompt: "Điều kiện PoW của Bitcoin được biểu diễn chính xác nhất là gì?",
      options: [
        {
          id: "a",
          text: "$\\text{hash} > \\text{target}$",
        },
        {
          id: "b",
          text: "$\\text{dSHA256}(\\text{header}) < \\text{target}$",
        },
        {
          id: "c",
          text: "$\\text{nonce} = \\text{target}$",
        },
        {
          id: "d",
          text: "$\\text{SHA256}(\\text{header}) < \\text{target}$, chỉ băm một lần",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 21 và lab viết $\\text{dSHA256}(\\text{header}) < \\text{target}$: băm SHA-256 hai lần rồi so với target. Chính xác theo Bitcoin Core, hash được chấp nhận khi nhỏ hơn hoặc bằng target ($\\le$).",
      source: "/references/session-4-slides.pdf#page=21",
    },
    {
      id: "bc-session4-q080",
      prompt: "Nếu không gian nonce 32-bit đã được thử hết, miner có thể làm gì?",
      options: [
        {
          id: "a",
          text: "Đổi previous block hash sang một block khác cùng độ cao",
        },
        {
          id: "b",
          text: "Tăng trường bits để nới target",
        },
        {
          id: "c",
          text: "Đổi extraNonce trong coinbase, làm Merkle root và header thay đổi",
        },
        {
          id: "d",
          text: "Đảo thứ tự byte của nonce rồi thử lại từ đầu",
        },
      ],
      correctOptionId: "c",
      explanation: "Đổi extraNonce làm txid coinbase thay đổi, kéo theo Merkle root và header mới. Miner nhờ đó có thêm không gian thử ngoài nonce 32 bit.",
      source: "/references/session-4-slides.pdf#page=21",
    },
    {
      id: "bc-session4-q085",
      prompt: "Bitcoin retarget difficulty sau mỗi bao nhiêu block?",
      options: [
        {
          id: "a",
          text: "100",
        },
        {
          id: "b",
          text: "210,000",
        },
        {
          id: "c",
          text: "840,000",
        },
        {
          id: "d",
          text: "2,016",
        },
      ],
      correctOptionId: "d",
      explanation: "Bitcoin mainnet điều chỉnh ngưỡng sau mỗi 2.016 block. Mục tiêu là đưa thời gian tạo block trung bình về khoảng 10 phút.",
      source: "/references/session-4-slides.pdf#page=22",
    },
    {
      id: "bc-session4-q088",
      prompt: "Nếu 2,016 block được đào chỉ trong một nửa thời gian kỳ vọng, điều gì hợp lý xảy ra?",
      options: [
        {
          id: "a",
          text: "Target tăng gấp đôi, difficulty giảm",
        },
        {
          id: "b",
          text: "Target giữ nguyên, chỉ subsidy giảm",
        },
        {
          id: "c",
          text: "Target giảm khoảng một nửa, difficulty tăng",
        },
        {
          id: "d",
          text: "Target giảm còn $1/4$ do bị kẹp $\\times 4$",
        },
      ],
      correctOptionId: "c",
      explanation: "Tỉ số thời gian là $\\frac{\\text{actual}}{\\text{expected}} = \\frac{1}{2}$ nên $\\text{new\\_target} = \\text{old\\_target} \\times \\frac{\\text{actual}}{\\text{expected}} \\approx \\frac{1}{2} \\times \\text{old\\_target}$, tức target mới xấp xỉ một nửa target cũ. Ngưỡng thấp hơn làm xác suất tìm block mỗi lần thử giảm.",
      source: "/references/session-4-slides.pdf#page=22",
    },
    {
      id: "bc-session4-q091",
      prompt: "Tăng hashrate có đồng nghĩa mạng phát hành nhiều BTC hơn mãi mãi không?",
      options: [
        {
          id: "a",
          text: "Có, vì hashrate cao tạo nhiều block hơn mãi mãi",
        },
        {
          id: "b",
          text: "Có, cho tới kỳ halving tiếp theo",
        },
        {
          id: "c",
          text: "Không, difficulty adjustment kéo lịch phát hành về quỹ đạo",
        },
        {
          id: "d",
          text: "Không, vì subsidy tự giảm khi hashrate tăng",
        },
      ],
      correctOptionId: "c",
      explanation: "Độ khó điều chỉnh để đưa nhịp block về mục tiêu. Nó không tăng trợ cấp mỗi block hay trần cung, dù lịch theo ngày có thể lệch tạm thời.",
      source: "/references/session-4-slides.pdf#page=22",
    },
    {
      id: "bc-session4-q092",
      prompt: "Bitcoin halving diễn ra xấp xỉ mỗi bao nhiêu block?",
      options: [
        {
          id: "a",
          text: "210,000",
        },
        {
          id: "b",
          text: "2,016",
        },
        {
          id: "c",
          text: "100",
        },
        {
          id: "d",
          text: "840",
        },
      ],
      correctOptionId: "a",
      explanation: "Trợ cấp Bitcoin mainnet giảm một nửa theo mỗi 210.000 block. Khoảng bốn năm chỉ là quy đổi theo nhịp block trung bình.",
      source: "/references/session-4-slides.pdf#page=23",
    },
    {
      id: "bc-session4-q094",
      prompt: "Chuỗi subsidy nào đúng?",
      options: [
        {
          id: "a",
          text: "$50 \\to 40 \\to 30 \\to 20 \\to 10$",
        },
        {
          id: "b",
          text: "$50 \\to 25 \\to 12.5 \\to 6.25 \\to 3.125$",
        },
        {
          id: "c",
          text: "$100 \\to 50 \\to 25 \\to 12.5 \\to 6.25$",
        },
        {
          id: "d",
          text: "$50 \\to 25 \\to 12.5 \\to 6.25 \\to 3.0$",
        },
      ],
      correctOptionId: "b",
      explanation: "Mỗi kỳ lấy một nửa trợ cấp kỳ trước: 50, 25, 12,5, 6,25 rồi 3,125 BTC. Không phải giảm đi một lượng BTC cố định.",
      source: "/references/session-4-slides.pdf#page=23",
    },
    {
      id: "bc-session4-q096",
      prompt: "Khi subsidy tiến dần về 0, nguồn security budget nào ngày càng quan trọng?",
      options: [
        {
          id: "a",
          text: "Transaction fees",
        },
        {
          id: "b",
          text: "Subsidy tăng lại sau mỗi kỳ retarget",
        },
        {
          id: "c",
          text: "Phí rút tiền của các sàn giao dịch",
        },
        {
          id: "d",
          text: "Tiền phạt slashing của miner gian lận",
        },
      ],
      correctOptionId: "a",
      explanation: "Khi BTC mới từ trợ cấp giảm, phí của người dùng trở thành nguồn trả công ngày càng quan trọng. Điều này không bảo đảm mức thu nhập miner trong tương lai.",
      source: "/references/session-4-slides.pdf#page=23",
    },
    {
      id: "bc-session4-q100",
      prompt: "Vì sao PoW tạo “security wall” về kinh tế?",
      options: [
        {
          id: "a",
          text: "Muốn tấn công phải huy động phần cứng, điện và thời gian tương đương đáng kể",
        },
        {
          id: "b",
          text: "Hash của mỗi block được mã hóa nên kẻ tấn công không thể sửa nội dung",
        },
        {
          id: "c",
          text: "Mỗi miner phải đặt cọc BTC và bị phạt (slashing) nếu tạo block gian lận",
        },
        {
          id: "d",
          text: "Full node chỉ nhận block từ các pool đã đăng ký danh tính",
        },
      ],
      correctOptionId: "a",
      explanation: "PoW khiến việc tạo chuỗi cạnh tranh cần máy móc, điện và thời gian. Chi phí kinh tế này tạo rào cản, không chứng minh tấn công là bất khả thi.",
      source: "/references/session-4-slides.pdf#page=24",
    },
    {
      id: "bc-session4-q101",
      prompt: "“Share” trong mining pool chủ yếu là gì?",
      options: [
        {
          id: "a",
          text: "Phần thưởng chia cho miner sau khi pool tìm được block",
        },
        {
          id: "b",
          text: "Một block hợp lệ mà miner nộp cho pool",
        },
        {
          id: "c",
          text: "Phần hashrate miner thuê từ pool",
        },
        {
          id: "d",
          text: "Low-difficulty PoW chứng minh miner đã đóng góp work",
        },
      ],
      correctOptionId: "d",
      explanation: "Share là kết quả băm đạt ngưỡng dễ hơn ngưỡng mạng để ghi nhận đóng góp. Phần lớn share không đủ điều kiện trở thành block Bitcoin.",
      source: "/references/session-4-slides.pdf#page=25",
    },
    {
      id: "bc-session4-q103",
      prompt: "Cơ chế nào được slide nhắc tới như một cách giảm lo ngại tập trung của pool?",
      options: [
        {
          id: "a",
          text: "Luật đồng thuận giới hạn mỗi pool tối đa 10% tổng hashrate của mạng",
        },
        {
          id: "b",
          text: "Mạng tự chuyển sang PoS khi một pool vượt quá 50% hashrate",
        },
        {
          id: "c",
          text: "Miner có thể đổi pool; Stratum V2 tăng quyền lựa chọn transaction của miner",
        },
        {
          id: "d",
          text: "Pool phải công bố danh tính các miner thành viên",
        },
      ],
      correctOptionId: "c",
      explanation: "Khả năng đổi pool hạn chế quyền kiểm soát của một nhà vận hành. Cơ chế chọn công việc của Stratum V2 có thể trao thêm quyền chọn giao dịch cho miner.",
      source: "/references/session-4-slides.pdf#page=25",
    },
    {
      id: "bc-session4-q104",
      prompt: "Quy tắc chain selection của Nakamoto consensus là gì?",
      options: [
        {
          id: "a",
          text: "Chọn valid chain có greatest cumulative work",
        },
        {
          id: "b",
          text: "Chọn chain có timestamp mới nhất",
        },
        {
          id: "c",
          text: "Chọn chain có nhiều block nhất, bất kể độ khó",
        },
        {
          id: "d",
          text: "Chọn chain do pool lớn nhất công bố",
        },
      ],
      correctOptionId: "a",
      explanation: "Node chọn chuỗi hợp lệ có tổng công việc tích lũy lớn nhất. Nhiều công việc không giúp một chuỗi vi phạm quy tắc trở thành hợp lệ.",
      source: "/references/session-4-slides.pdf#page=26",
    },
    {
      id: "bc-session4-q107",
      prompt: "PoW giúp Bitcoin chống Sybil như thế nào?",
      options: [
        {
          id: "a",
          text: "Mỗi node phải đăng ký danh tính trước khi đào",
        },
        {
          id: "b",
          text: "Mỗi địa chỉ IP chỉ được chạy một full node",
        },
        {
          id: "c",
          text: "Identity rẻ nhưng computational work thì tốn chi phí",
        },
        {
          id: "d",
          text: "Yêu cầu KYC với mọi miner và pool",
        },
      ],
      correctOptionId: "c",
      explanation: "Tạo thêm danh tính không tự tạo thêm năng lực băm. Sybil là giả nhiều người tham gia; PoW buộc ảnh hưởng phải gắn với tài nguyên thực.",
      source: "/references/session-4-slides.pdf#page=26",
    },
    {
      id: "bc-session4-q109",
      prompt: "Natural fork có thể xảy ra khi nào?",
      options: [
        {
          id: "a",
          text: "Khi một miner đào chuỗi riêng và giữ kín",
        },
        {
          id: "b",
          text: "Khi hai giao dịch tiêu cùng một UTXO trong mempool",
        },
        {
          id: "c",
          text: "Khi difficulty retarget xảy ra giữa hai block",
        },
        {
          id: "d",
          text: "Hai miner tìm thấy valid block gần như cùng lúc",
        },
      ],
      correctOptionId: "d",
      explanation: "Hai miner có thể tìm block hợp lệ trước khi kịp nhận block của nhau. Độ trễ truyền tin tạo hai nhánh tạm thời mà không cần có tấn công. Fork được giải quyết khi một nhánh tích lũy nhiều work hơn và mạng hội tụ theo nhánh đó; giao dịch ở nhánh thua quay lại mempool nếu còn hợp lệ.",
      source: "/references/session-4-slides.pdf#page=27",
    },
    {
      id: "bc-session4-q112",
      prompt: "Bitcoin cung cấp loại finality nào?",
      options: [
        {
          id: "a",
          text: "Probabilistic finality",
        },
        {
          id: "b",
          text: "Deterministic finality ngay sau một block",
        },
        {
          id: "c",
          text: "Finality tuyệt đối sau đúng 6 xác nhận",
        },
        {
          id: "d",
          text: "Finality khi hơn $2/3$ miner ký xác nhận",
        },
      ],
      correctOptionId: "a",
      explanation: "Finality xác suất nghĩa là càng nhiều block nối sau, khả năng bị đảo càng nhỏ trong mô hình an ninh. Không có mốc chốt tuyệt đối chỉ do số xác nhận.",
      source: "/references/session-4-slides.pdf#page=28",
    },
    {
      id: "bc-session4-q114",
      prompt: "Trực giác trong slide cho attacker với $q < 50\\%$, honest fraction $p$, kém $z$ block là gì?",
      options: [
        {
          id: "a",
          text: "$\\left(\\frac{p}{q}\\right)^{z}$",
        },
        {
          id: "b",
          text: "$\\left(\\frac{q}{p}\\right)^{z}$",
        },
        {
          id: "c",
          text: "$q^{z}$",
        },
        {
          id: "d",
          text: "$1 - \\left(\\frac{q}{p}\\right)^{z}$",
        },
      ],
      correctOptionId: "b",
      explanation: "Với $q < p$ và đang kém đúng $z$ block, xác suất cuối cùng đuổi kịp trong mô hình là $\\left(\\frac{q}{p}\\right)^{z}$. Đây không phải toàn bộ công thức rủi ro sau $z$ xác nhận.",
      source: "/references/session-4-slides.pdf#page=28",
    },
    {
      id: "bc-session4-q117",
      prompt: "Khoản giá trị cao hoặc exchange deposit thường được slide minh họa bằng mức nào?",
      options: [
        {
          id: "a",
          text: "0 confirmation, chấp nhận rủi ro",
        },
        {
          id: "b",
          text: "1–3 confirmation, vài chục phút",
        },
        {
          id: "c",
          text: "100 confirmation, khoảng 16 giờ",
        },
        {
          id: "d",
          text: "6 confirmation, khoảng một giờ",
        },
      ],
      correctOptionId: "d",
      explanation: "Sáu xác nhận tương ứng khoảng một giờ nếu trung bình 10 phút/block. Mức chờ thực tế tùy rủi ro và chính sách bên nhận, không bảo đảm chốt tuyệt đối.",
      source: "/references/session-4-slides.pdf#page=28",
    },
    {
      id: "bc-session4-q119",
      prompt: "Một attacker có majority hashrate CÓ THỂ làm gì?",
      options: [
        {
          id: "a",
          text: "Giả signature của Satoshi",
        },
        {
          id: "b",
          text: "Tạo BTC vượt consensus rules",
        },
        {
          id: "c",
          text: "Double-spend coin của chính attacker",
        },
        {
          id: "d",
          text: "Thay private key của user",
        },
      ],
      correctOptionId: "c",
      explanation: "Kẻ tấn công có thể xây chuỗi thay thế để đảo giao dịch của chính mình rồi tiêu lại khoản đó. Quyền tạo chuỗi không cho phép giả chữ ký của người khác.",
      source: "/references/session-4-slides.pdf#page=29",
    },
    {
      id: "bc-session4-q122",
      prompt: "Vì sao 51% attacker không thể lấy BTC từ address bất kỳ?",
      options: [
        {
          id: "a",
          text: "Vì full node chỉ nhận block từ miner dưới 50% hashrate",
        },
        {
          id: "b",
          text: "Vì hashrate không cho khả năng giả chữ ký hợp lệ",
        },
        {
          id: "c",
          text: "Vì UTXO cũ được khóa bởi checkpoint của Bitcoin Core",
        },
        {
          id: "d",
          text: "Vì coin phải chờ 100 block maturity trước khi tiêu",
        },
      ],
      correctOptionId: "b",
      explanation: "Năng lực băm không thay thế khóa riêng cần để ký chi tiêu. Full node vẫn kiểm tra điều kiện mở khóa dù block do miner có hashrate rất lớn tạo ra.",
      source: "/references/session-4-slides.pdf#page=30",
    },
    {
      id: "bc-session4-q123",
      prompt: "Nếu majority miner tạo block có coinbase trả nhiều hơn subsidy cộng tổng fee của block, điều gì xảy ra?",
      options: [
        {
          id: "a",
          text: "Block được chấp nhận vì có nhiều PoW nhất",
        },
        {
          id: "b",
          text: "Phần dư trở thành luật mới sau 2,016 block",
        },
        {
          id: "c",
          text: "Full node reject block vì vi phạm consensus rules",
        },
        {
          id: "d",
          text: "Block được giữ nhưng phần dư bị đốt khi tiêu",
        },
      ],
      correctOptionId: "c",
      explanation: "Tổng coinbase không được vượt trợ cấp cộng phí. Slide 30: kẻ 51% không đổi được luật hay in thêm coin, vì full node từ chối block sai luật dù PoW lớn tới đâu. Nhận thêm phí ngoài trợ cấp thì vẫn hợp lệ.",
      source: "/references/session-4-slides.pdf#page=30",
    },
    {
      id: "bc-session4-q125",
      prompt: "Ý nghĩa của câu “Security = making attacks unprofitable, not impossible” là gì?",
      options: [
        {
          id: "a",
          text: "Bitcoin chứng minh attack bất khả thi về toán học",
        },
        {
          id: "b",
          text: "PoW loại bỏ mọi attacker vì hash không thể đảo ngược",
        },
        {
          id: "c",
          text: "Tấn công vẫn có lãi, nhưng bị pháp luật ngăn lại",
        },
        {
          id: "d",
          text: "Làm tấn công rất tốn kém, không đáng làm, chứ không chứng minh là không thể",
        },
      ],
      correctOptionId: "d",
      explanation: "An ninh kinh tế làm tấn công đắt và ít hấp dẫn so với lợi ích dự kiến. Nó không loại trừ kẻ chấp nhận lỗ hoặc có mục tiêu ngoài lợi nhuận.",
      source: "/references/session-4-slides.pdf#page=30",
    },
    {
      id: "bc-session4-q126",
      prompt: "Selfish mining hoạt động theo ý tưởng nào?",
      options: [
        {
          id: "a",
          text: "Publish mọi block ngay lập tức",
        },
        {
          id: "b",
          text: "Giữ block đã tìm được và tung ra chiến lược để làm lãng phí work của honest miners",
        },
        {
          id: "c",
          text: "Đào chuỗi riêng tới khi có 51% hashrate rồi tung ra để double-spend",
        },
        {
          id: "d",
          text: "Chỉ đưa giao dịch phí cao vào block để tối đa lợi nhuận",
        },
      ],
      correctOptionId: "b",
      explanation: "Đào ích kỷ giữ kín block rồi công bố vào thời điểm có lợi để làm công việc đối thủ bị bỏ. Chiến lược nhằm tăng phần thưởng tương đối.",
      source: "/references/session-4-slides.pdf#page=31",
    },
    {
      id: "bc-session4-q129",
      prompt: "Một phê phán môi trường đối với PoW được slide nêu là gì?",
      options: [
        {
          id: "a",
          text: "Chiếm phần lớn điện năng toàn cầu, nhiều hơn cả ngành thép",
        },
        {
          id: "b",
          text: "Mỗi giao dịch Bitcoin cần một máy ASIC riêng để xác nhận",
        },
        {
          id: "c",
          text: "Full node tiêu thụ điện ngang một máy đào ASIC",
        },
        {
          id: "d",
          text: "Mức tiêu thụ điện đáng kể và e-waste do vòng đời ASIC",
        },
      ],
      correctOptionId: "d",
      explanation: "PoW dùng điện để băm; thay máy ASIC còn tạo rác điện tử. Mức tác động thực tế tùy nguồn điện, thiết bị và vòng đời, không chỉ số giao dịch.",
      source: "/references/session-4-slides.pdf#page=32",
    },
    {
      id: "bc-session4-q133",
      prompt: "Điều kiện kinh điển cho Byzantine safety là gì?",
      options: [
        {
          id: "a",
          text: "$n = f$",
        },
        {
          id: "b",
          text: "$n \\ge 2f$",
        },
        {
          id: "c",
          text: "$n \\ge 3f + 1$",
        },
        {
          id: "d",
          text: "$n \\ge f^{2}$",
        },
      ],
      correctOptionId: "c",
      explanation: "Trong mô hình PBFT, cần ít nhất $3f + 1$ thành viên để chịu tối đa $f$ lỗi Byzantine. Lỗi Byzantine là thành viên có thể gửi thông tin sai hoặc mâu thuẫn.",
      source: "/references/session-4-slides.pdf#page=33",
    },
    {
      id: "bc-session4-q135",
      prompt: "Communication complexity trực giác của PBFT là gì?",
      options: [
        {
          id: "a",
          text: "$O(1)$",
        },
        {
          id: "b",
          text: "$O(\\log n)$",
        },
        {
          id: "c",
          text: "$O(n)$",
        },
        {
          id: "d",
          text: "$O(n^{2})$",
        },
      ],
      correctOptionId: "d",
      explanation: "Các vòng trao đổi giữa nhiều cặp thành viên làm lượng thông điệp tăng gần theo $n^{2}$. Vì thế tăng số người bỏ phiếu làm chi phí truyền tin tăng nhanh.",
      source: "/references/session-4-slides.pdf#page=33",
    },
    {
      id: "bc-session4-q136",
      prompt: "Sau khi PBFT block đã commit, finality có đặc điểm gì?",
      options: [
        {
          id: "a",
          text: "Xác suất: càng nhiều block nối sau càng chắc chắn",
        },
        {
          id: "b",
          text: "Deterministic, chốt ngay; không chờ confirmation như Bitcoin",
        },
        {
          id: "c",
          text: "Chốt sau 6 block như Bitcoin",
        },
        {
          id: "d",
          text: "Chốt khi đủ 51% stake ký, có thể bị đảo nếu fork",
        },
      ],
      correctOptionId: "b",
      explanation: "Đã chốt thì không có hai kết quả xung đột khi các giả định an toàn còn đúng. Tính chốt này không phải bảo đảm vô điều kiện nếu vượt ngưỡng lỗi.",
      source: "/references/session-4-slides.pdf#page=33",
    },
    {
      id: "bc-session4-q138",
      prompt: "Nếu hơn $1/3$ validator BFT không thể tham gia thì hệ thống thường làm gì để bảo vệ safety?",
      options: [
        {
          id: "a",
          text: "Halt, không tạo finality mới",
        },
        {
          id: "b",
          text: "Tiếp tục tạo block nhưng chưa chốt, giống finality xác suất",
        },
        {
          id: "c",
          text: "Hạ ngưỡng chốt xuống hơn $1/2$ để chạy tiếp",
        },
        {
          id: "d",
          text: "Tách thành hai chuỗi, mỗi nhóm validator một chuỗi",
        },
      ],
      correctOptionId: "a",
      explanation: "Khi hơn $1/3$ quyền biểu quyết vắng mặt, hệ thống không đủ phiếu để chốt mới. Đếm validator chỉ tương đương đếm phiếu khi các thành viên có trọng số như nhau.",
      source: "/references/session-4-slides.pdf#page=34",
    },
    {
      id: "bc-session4-q139",
      prompt: "Nếu hơn $1/3$ Bitcoin hashrate biến mất nhưng phần còn lại vẫn hoạt động thì điều gì thường xảy ra trước retarget?",
      options: [
        {
          id: "a",
          text: "Chain dừng tới khi đủ $2/3$ hashrate quay lại",
        },
        {
          id: "b",
          text: "Finality lập tức deterministic",
        },
        {
          id: "c",
          text: "Consensus dừng vĩnh viễn",
        },
        {
          id: "d",
          text: "Block chậm hơn nhưng chain vẫn có thể tiếp tục",
        },
      ],
      correctOptionId: "d",
      explanation: "Phần hashrate còn lại vẫn có thể tìm block nhưng mất nhiều thời gian trung bình hơn. Bitcoin không cần đủ số phiếu trực tuyến để tiếp tục đào.",
      source: "/references/session-4-slides.pdf#page=34",
    },
    {
      id: "bc-session4-q140",
      prompt: "Trade-off được slide mô tả giữa Nakamoto và BFT là gì?",
      options: [
        {
          id: "a",
          text: "Privacy vs encryption",
        },
        {
          id: "b",
          text: "Decentralization vs privacy",
        },
        {
          id: "c",
          text: "Throughput vs storage",
        },
        {
          id: "d",
          text: "Liveness vs safety",
        },
      ],
      correctOptionId: "d",
      explanation: "Liveness là tiếp tục tiến triển; safety là tránh chốt kết quả mâu thuẫn. Slide dùng cặp này để so sánh, còn mỗi hệ đều có giả định an ninh riêng.",
      source: "/references/session-4-slides.pdf#page=34",
    },
    {
      id: "bc-session4-q143",
      prompt: "Trình tự BFT-style của Tendermint trong slide gồm gì?",
      options: [
        {
          id: "a",
          text: "Prepare → commit → reveal",
        },
        {
          id: "b",
          text: "Propose → precommit → finalize",
        },
        {
          id: "c",
          text: "Prevote → propose → commit",
        },
        {
          id: "d",
          text: "Propose → prevote → precommit",
        },
      ],
      correctOptionId: "d",
      explanation: "Thành viên đề xuất block, bỏ phiếu sơ bộ rồi bỏ phiếu cam kết. Chỉ nhận được đề xuất chưa đủ để block được chốt.",
      source: "/references/session-4-slides.pdf#page=35",
    },
    {
      id: "bc-session4-q145",
      prompt: "Trong PoS, cơ chế nào đóng vai trò “cost of lying” thay cho hóa đơn điện của PoW?",
      options: [
        {
          id: "a",
          text: "Fee burning",
        },
        {
          id: "b",
          text: "Difficulty adjustment",
        },
        {
          id: "c",
          text: "Slashing",
        },
        {
          id: "d",
          text: "Taproot",
        },
      ],
      correctOptionId: "c",
      explanation: "Slashing là cắt một phần tiền đặt cọc khi có bằng chứng vi phạm cụ thể, như ký mâu thuẫn. Không phải mọi lần mất kết nối đều bị slashing.",
      source: "/references/session-4-slides.pdf#page=35",
    },
    {
      id: "bc-session4-q184",
      prompt: "Sau khi mở kênh, Lightning cập nhật các khoản thanh toán thường xuyên giữa hai bên bằng cách nào?",
      options: [
        {
          id: "a",
          text: "Mỗi khoản là một giao dịch on-chain nhỏ, gom lại trả phí theo lô",
        },
        {
          id: "b",
          text: "Watchtower ghi số dư mới của hai bên lên chain sau mỗi giờ",
        },
        {
          id: "c",
          text: "Hai bên mở lại kênh mới mỗi khi số dư trong kênh thay đổi",
        },
        {
          id: "d",
          text: "Hai bên ký các bản cập nhật trạng thái off-chain; chỉ mở và đóng kênh lên chain",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 36: payment channel: 2-of-2 multisig on-chain; unlimited signed updates off-chain; only open/close touch the chain. Watchtower chỉ trực để phát hiện ai công bố trạng thái cũ (penalty), không ghi số dư lên chain.",
      source: "/references/session-4-slides.pdf#page=36",
    },
    {
      id: "bc-session4-q150",
      prompt: "HTLC trong Lightning cho phép điều gì?",
      options: [
        {
          id: "a",
          text: "Route payment qua nhiều channel bằng hash-lock/time condition mà không cần tin các trung gian",
        },
        {
          id: "b",
          text: "Gộp nhiều channel thành một output on-chain duy nhất để giảm phí đóng kênh",
        },
        {
          id: "c",
          text: "Mã hóa số tiền thanh toán để các node trung gian không biết giá trị",
        },
        {
          id: "d",
          text: "Để node trung gian giữ tiền và chỉ trả tiếp sau 6 xác nhận on-chain",
        },
      ],
      correctOptionId: "a",
      explanation: "HTLC kết hợp điều kiện biết bí mật có hash phù hợp với hạn thời gian. Nó ràng buộc các chặng thanh toán và cho phép hoàn tiền khi không hoàn tất.",
      source: "/references/session-4-slides.pdf#page=36",
    },
    {
      id: "bc-session4-q151",
      prompt: "Cơ chế penalty đối với việc publish old channel state nhằm mục đích gì?",
      options: [
        {
          id: "a",
          text: "Cho phép mỗi bên đóng kênh bằng state nào có lợi nhất cho mình",
        },
        {
          id: "b",
          text: "Buộc hai bên đóng kênh và mở lại trên chain sau mỗi ngày",
        },
        {
          id: "c",
          text: "Phạt watchtower khi không trực kênh đủ thời gian quy định",
        },
        {
          id: "d",
          text: "Ngăn một bên dùng state cũ có lợi cho mình; bên kia cần trực kênh online",
        },
      ],
      correctOptionId: "d",
      explanation: "Trong cơ chế phạt trạng thái cũ, bên bị hại có thể dùng bí mật thu hồi để nhận khoản phạt. Cần tự theo dõi hoặc nhờ watchtower phản ứng đúng thời hạn.",
      source: "/references/session-4-slides.pdf#page=36",
    },
    {
      id: "bc-session4-q153",
      prompt: "Vì sao block #840,000 đặc biệt?",
      options: [
        {
          id: "a",
          text: "Là block đầu tiên có subsidy 6.25 BTC",
        },
        {
          id: "b",
          text: "Là block halving lần 4 và block đầu tiên có subsidy 3.125 BTC",
        },
        {
          id: "c",
          text: "Là block kích hoạt SegWit năm 2017",
        },
        {
          id: "d",
          text: "Là block kích hoạt Taproot tháng 11/2021",
        },
      ],
      correctOptionId: "b",
      explanation: "$840.000 = 4 \\times 210.000$, là mốc halving thứ tư. Trợ cấp từ block này là 3,125 BTC; coinbase có thể nhận thêm phí.",
      source: "/references/session-4-worksheet.pdf#page=1",
    },
    {
      id: "bc-session4-q185",
      prompt: "Ở Task 4.1, script kiểm chứng PoW của block 840,000 theo trình tự nào?",
      options: [
        {
          id: "a",
          text: "Double SHA-256 header thô 80 byte, đảo byte so với block id, giải bits ra target rồi kiểm $\\text{hash} < \\text{target}$",
        },
        {
          id: "b",
          text: "SHA-256 một lần cả block kèm giao dịch, so với Merkle root, rồi kiểm hash có đúng k số 0 dẫn đầu",
        },
        {
          id: "c",
          text: "Lấy nonce trong header so với bits, nếu $\\text{nonce} < \\text{target}$ thì block hợp lệ và in CHECK OK",
        },
        {
          id: "d",
          text: "Giải bits ra target, tính Keccak-256 của header 80 byte rồi kiểm $\\text{digest} > \\text{target}$",
        },
      ],
      correctOptionId: "a",
      explanation: "Worksheet Task 4.1: script băm lại header thô 80 byte bằng double SHA-256 (hiển thị đảo byte) và so với block id; $\\text{bits} = \\texttt{0xEEMMMMMM}$ giải thành $\\text{target} = \\text{MMMMMM} \\times 256^{\\text{EE} - 3}$; block hợp lệ khi $\\text{dSHA256}(\\text{header}) < \\text{target}$.",
      source: "/references/session-4-worksheet.pdf#page=1",
    },
    {
      id: "bc-session4-q156",
      prompt: "Nếu $\\text{bits} = \\texttt{0xEEMMMMMM}$, công thức giải mã target trong worksheet là gì?",
      options: [
        {
          id: "a",
          text: "$\\text{target} = \\text{EE} \\times \\text{MMMMMM}$",
        },
        {
          id: "b",
          text: "$\\text{target} = 2^{\\text{EE}} + \\text{MMMMMM}$",
        },
        {
          id: "c",
          text: "$\\text{target} = \\text{MMMMMM} / 256^{\\text{EE}}$",
        },
        {
          id: "d",
          text: "$\\text{target} = \\text{MMMMMM} \\times 256^{\\text{EE} - 3}$",
        },
      ],
      correctOptionId: "d",
      explanation: "EE là số mũ theo cơ số 256, MMMMMM là phần hệ số. Công thức đề dùng áp dụng cho giá trị dương trong ví dụ; giải mã tổng quát còn xét dấu và số mũ nhỏ.",
      source: "/references/session-4-worksheet.pdf#page=1",
    },
    {
      id: "bc-session4-q163",
      prompt: "Lab yêu cầu fee của transaction được tính thế nào?",
      options: [
        {
          id: "a",
          text: "$\\sum \\text{inputs} - \\sum \\text{outputs}$",
        },
        {
          id: "b",
          text: "$\\sum \\text{outputs} - \\sum \\text{inputs}$",
        },
        {
          id: "c",
          text: "$\\sum \\text{inputs} - \\sum \\text{outputs} - \\text{subsidy}$",
        },
        {
          id: "d",
          text: "$\\text{weight} \\times \\text{fee rate}$ của block trước",
        },
      ],
      correctOptionId: "a",
      explanation: "Cộng giá trị các output trước được input tham chiếu rồi trừ tổng output mới. Coinbase là trường hợp đặc biệt, không dùng công thức input thông thường này.",
      source: "/references/session-4-worksheet.pdf#page=2",
    },
    {
      id: "bc-session4-q168",
      prompt: "Coinbase outputs của block là 4,075,061,499 sat trong khi subsidy chỉ 312,500,000 sat. Phần chênh lệch chủ yếu là gì?",
      options: [
        {
          id: "a",
          text: "BTC miner tự mint thêm trái luật",
        },
        {
          id: "b",
          text: "Change của các giao dịch trong block",
        },
        {
          id: "c",
          text: "Phần thưởng share của mining pool",
        },
        {
          id: "d",
          text: "Tổng transaction fees của block",
        },
      ],
      correctOptionId: "d",
      explanation: "Chênh lệch là $4.075.061.499 - 312.500.000 = 3.762.561.499$ satoshi. Theo dữ liệu đề, đây là phí miner thu thêm ngoài trợ cấp.",
      source: "/references/session-4-worksheet.pdf#page=2",
    },
    {
      id: "bc-session4-q170",
      prompt: "Hai điểm đặc thù Bitcoin cần lưu ý khi dựng Merkle root trong lab là gì?",
      options: [
        {
          id: "a",
          text: "Single SHA-256 và sắp txid theo thứ tự tăng dần",
        },
        {
          id: "b",
          text: "Double SHA-256 và bỏ coinbase khỏi danh sách",
        },
        {
          id: "c",
          text: "Double SHA-256 và xử lý byte order đảo của txid hiển thị",
        },
        {
          id: "d",
          text: "Keccak-256 và đảo byte của root cuối cùng",
        },
      ],
      correctOptionId: "c",
      explanation: "Các cặp hash được băm SHA-256 hai lần; txid hiển thị phải đổi về thứ tự byte nội bộ. Sai một trong hai quy ước sẽ cho root khác.",
      source: "/references/session-4-worksheet.pdf#page=3",
    },
    {
      id: "bc-session4-q174",
      prompt: "Nếu computed Merkle root khớp chính xác root trong block header, điều đó chứng minh điều gì?",
      options: [
        {
          id: "a",
          text: "Mọi giao dịch trong block đều có chữ ký hợp lệ",
        },
        {
          id: "b",
          text: "Block có PoW hợp lệ theo target",
        },
        {
          id: "c",
          text: "Danh sách transaction khớp với cam kết Merkle root trong header",
        },
        {
          id: "d",
          text: "Miner đã thu đúng phí của từng giao dịch",
        },
      ],
      correctOptionId: "c",
      explanation: "Kết quả xác nhận root tính từ danh sách khớp cam kết header, với giả định hash an toàn. Vẫn cần kiểm số lượng, thứ tự, trùng lặp và tính hợp lệ giao dịch.",
      source: "/references/session-4-worksheet.pdf#page=3",
    },
  ],
};
