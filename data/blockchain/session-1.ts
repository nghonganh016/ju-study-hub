import type { Chapter } from "@/types/quiz";

// Câu hỏi bám slide Session01-slides.pdf của môn Blockchain Technology and Cryptocurrency (TS. Nguyễn Trung Thành); bổ sung ngày 09/12/2026 theo Bo50CauHoiOnTap_Buoi1 của giảng viên.
// Thay cho chapter "Chapter 1 + 2" cũ; `source` mở public/references/blockchain-session-1-slides.pdf đúng trang (số slide trùng số trang PDF).

export const session1: Chapter = {
  id: "session-1",
  title: "Session 1: Phổ cập Blockchain cho người mới bắt đầu",
  description: "46 câu ôn tập Session 1 và Lab 1: wallet và key, key → address, custodial vs self-custody, seed phrase BIP39/32/44, Chain ID và RPC, native coin, token, gas, NFT, cách có coin đầu tiên, DEX và token approval, TrustKeys L1 TestNet.",
  revision: 1,
  questions: [
    {
      id: "bc-s1-q01",
      prompt: "Theo slide, một wallet thực chất lưu trữ điều gì?",
      options: [
        {
          id: "a",
          text: "Số dư coin và lịch sử giao dịch của địa chỉ",
        },
        {
          id: "b",
          text: "Danh sách token mà người dùng đã approve cho dapp",
        },
        {
          id: "c",
          text: "Bản sao toàn bộ blockchain của mạng đang kết nối",
        },
        {
          id: "d",
          text: "Private key (và các address) dùng để ký giao dịch",
        },
      ],
      correctOptionId: "d",
      explanation: "Wallet chỉ giữ key và dùng key để ký transaction. Balance và lịch sử giao dịch nằm trên blockchain, nên mất wallet app không làm mất coin nếu còn key.",
      source: "/references/blockchain-session-1-slides.pdf#page=6",
    },
    {
      id: "bc-s1-q02",
      prompt: "Phát biểu nào mô tả đúng ý \"Having crypto\" theo slide buổi 1?",
      options: [
        {
          id: "a",
          text: "Giữ private key điều khiển một address",
        },
        {
          id: "b",
          text: "Có bản sao số dư lưu cục bộ trong wallet app",
        },
        {
          id: "c",
          text: "Có tài khoản đã KYC trên một CEX",
        },
        {
          id: "d",
          text: "Có address đã được blockchain đăng ký và cấp phép",
        },
      ],
      correctOptionId: "a",
      explanation: "Coin không nằm trong app; ai giữ private key điều khiển address thì người đó \"có\" số coin gắn với address đó.",
      source: "/references/blockchain-session-1-slides.pdf#page=6",
    },
    {
      id: "bc-s1-q03",
      prompt: "Chuỗi nào đúng thứ tự sinh ra address, với mỗi bước là một chiều?",
      options: [
        {
          id: "a",
          text: "private key → public key → address",
        },
        {
          id: "b",
          text: "private key → address → public key",
        },
        {
          id: "c",
          text: "seed → address → private key",
        },
        {
          id: "d",
          text: "public key → private key → address",
        },
      ],
      correctOptionId: "a",
      explanation: "Private key sinh ra public key, public key được hash để ra address. Mỗi bước đều một chiều, không suy ngược được.",
      source: "/references/blockchain-session-1-slides.pdf#page=8",
    },
    {
      id: "bc-s1-q04",
      prompt: "Private key trong slide được mô tả là gì?",
      options: [
        {
          id: "a",
          text: "Một số ngẫu nhiên 128-bit do sàn sinh và gửi qua email",
        },
        {
          id: "b",
          text: "Một chuỗi 160-bit do node RPC cấp khi tạo ví",
        },
        {
          id: "c",
          text: "Giá trị hash của public key theo SHA-256",
        },
        {
          id: "d",
          text: "Một số ngẫu nhiên 256-bit sinh ngay trên thiết bị người dùng",
        },
      ],
      correctOptionId: "d",
      explanation: "Private key là một số ngẫu nhiên 256-bit sinh ngay trên thiết bị. Không gian khóa cỡ $2^{256}$ nên không thể đoán được.",
      source: "/references/blockchain-session-1-slides.pdf#page=8",
    },
    {
      id: "bc-s1-q05",
      prompt: "Public key được tạo từ private key bằng cách nào theo slide?",
      options: [
        {
          id: "a",
          text: "Băm private key bằng SHA-256 hai lần rồi lấy 32 byte đầu",
        },
        {
          id: "b",
          text: "Chạy private key qua signature scheme như secp256k1 hoặc ed25519",
        },
        {
          id: "c",
          text: "Mã hóa private key bằng mật khẩu đăng nhập của wallet app",
        },
        {
          id: "d",
          text: "Lấy 20 byte cuối của private key rồi thêm tiền tố 0x",
        },
      ],
      correctOptionId: "b",
      explanation: "Public key là kết quả đưa private key qua signature scheme (secp256k1 hoặc ed25519). Bước hash chỉ xảy ra khi đi từ public key sang address.",
      source: "/references/blockchain-session-1-slides.pdf#page=8",
    },
    {
      id: "bc-s1-q06",
      prompt: "So với tài khoản ngân hàng, ai cấp một wallet address tự giữ khóa?",
      options: [
        {
          id: "a",
          text: "Node RPC đầu tiên mà wallet kết nối",
        },
        {
          id: "b",
          text: "Nhà phát triển wallet app khi người dùng đăng ký",
        },
        {
          id: "c",
          text: "Validator của mạng khi address nhận giao dịch đầu tiên",
        },
        {
          id: "d",
          text: "Không ai cấp, address được sinh ra bằng toán học từ key",
        },
      ],
      correctOptionId: "d",
      explanation: "Tài khoản ngân hàng do ngân hàng cấp và gắn với KYC; address tự giữ khóa không do ai cấp mà được tính từ key bằng toán học.",
      source: "/references/blockchain-session-1-slides.pdf#page=9",
    },
    {
      id: "bc-s1-q07",
      prompt: "Theo bảng so sánh ở slide, khả năng hoàn tác (reversible) của một khoản thanh toán on-chain là gì?",
      options: [
        {
          id: "a",
          text: "Hoàn tác được nếu người nhận đồng ý ký lại",
        },
        {
          id: "b",
          text: "Hoàn tác được trong 6 block đầu",
        },
        {
          id: "c",
          text: "Không bao giờ hoàn tác được",
        },
        {
          id: "d",
          text: "Đôi khi, tùy chính sách của mạng",
        },
      ],
      correctOptionId: "c",
      explanation: "Theo bảng so sánh, thanh toán ngân hàng đôi khi hoàn tác được, còn giao dịch từ wallet address thì không bao giờ.",
      source: "/references/blockchain-session-1-slides.pdf#page=9",
    },
    {
      id: "bc-s1-q08",
      prompt: "Vì sao slide nói self-custody address là permissionless?",
      options: [
        {
          id: "a",
          text: "Vì address nhận tiền được mà không cần private key tương ứng",
        },
        {
          id: "b",
          text: "Vì mọi giao dịch từ address tự giữ khóa đều được miễn phí gas",
        },
        {
          id: "c",
          text: "Vì address có thể tạo offline mà không cần đăng ký với ai",
        },
        {
          id: "d",
          text: "Vì address được sàn bảo lãnh nên chủ ví không cần làm KYC",
        },
      ],
      correctOptionId: "c",
      explanation: "Address tự giữ khóa có thể tạo hoàn toàn offline, không cần đăng ký hay xin phép ai, nên gọi là permissionless.",
      source: "/references/blockchain-session-1-slides.pdf#page=9",
    },
    {
      id: "bc-s1-q09",
      prompt: "Address nạp tiền mà một CEX hiển thị cho bạn thực chất là của ai?",
      options: [
        {
          id: "a",
          text: "Của bạn, vì nó gắn với email đăng nhập của bạn",
        },
        {
          id: "b",
          text: "Của blockchain, vì address không thuộc về ai",
        },
        {
          id: "c",
          text: "Của node RPC mà sàn đang dùng",
        },
        {
          id: "d",
          text: "Của sàn, vì sàn giữ key của address đó",
        },
      ],
      correctOptionId: "d",
      explanation: "Address nạp tiền trên CEX thuộc về sàn vì sàn giữ key của nó; bạn chỉ có số dư ghi trong sổ của sàn.",
      source: "/references/blockchain-session-1-slides.pdf#page=9",
    },
    {
      id: "bc-s1-q10",
      prompt: "Ghép đúng ví dụ với loại ví theo slide:",
      options: [
        {
          id: "a",
          text: "Binance account là custodial; TrustKeys, MetaMask là self-custody",
        },
        {
          id: "b",
          text: "Coinbase account và TrustKeys đều là custodial vì có đăng nhập",
        },
        {
          id: "c",
          text: "MetaMask và Binance account đều là self-custody vì có seed phrase",
        },
        {
          id: "d",
          text: "Binance account là self-custody; MetaMask và TrustKeys là custodial",
        },
      ],
      correctOptionId: "a",
      explanation: "Binance, Coinbase account là custodial (sàn giữ key). TrustKeys, MetaMask, app.dem.chat là self-custody (bạn giữ key).",
      source: "/references/blockchain-session-1-slides.pdf#page=10",
    },
    {
      id: "bc-s1-q11",
      prompt: "Rủi ro chính của ví self-custody theo bảng so sánh là gì?",
      options: [
        {
          id: "a",
          text: "Sàn bị hack hoặc đóng băng tài khoản",
        },
        {
          id: "b",
          text: "Bị node RPC từ chối giao dịch",
        },
        {
          id: "c",
          text: "Mất mã 2FA khi đổi điện thoại",
        },
        {
          id: "d",
          text: "Người dùng làm mất seed",
        },
      ],
      correctOptionId: "d",
      explanation: "Với custodial, rủi ro là sàn bị hack hoặc khóa tài khoản; với self-custody, rủi ro chính là bạn làm mất seed.",
      source: "/references/blockchain-session-1-slides.pdf#page=10",
    },
    {
      id: "bc-s1-q12",
      prompt: "Câu \"not your keys, not your coins\" nhấn mạnh điều gì?",
      options: [
        {
          id: "a",
          text: "Coin chỉ an toàn khi lưu trên nhiều sàn khác nhau",
        },
        {
          id: "b",
          text: "Nếu người khác giữ key, bạn không thực sự kiểm soát coin",
        },
        {
          id: "c",
          text: "Key phải được chia sẻ cho sàn để rút coin",
        },
        {
          id: "d",
          text: "Coin chỉ thuộc về bạn sau 6 confirmations",
        },
      ],
      correctOptionId: "b",
      explanation: "Câu motto nhắc rằng nếu người khác (như sàn) giữ key thì bạn không thực sự kiểm soát coin.",
      source: "/references/blockchain-session-1-slides.pdf#page=10",
    },
    {
      id: "bc-s1-q13",
      prompt: "Seed phrase (mnemonic) trong slide là gì?",
      options: [
        {
          id: "a",
          text: "Mật khẩu đăng nhập wallet app, có thể đổi bất kỳ lúc nào",
        },
        {
          id: "b",
          text: "Bản mã hóa của address để chia sẻ an toàn",
        },
        {
          id: "c",
          text: "Root key được mã hóa thành 12 hoặc 24 từ gợi nhớ",
        },
        {
          id: "d",
          text: "Danh sách 12 address đầu tiên mà wallet sinh ra",
        },
      ],
      correctOptionId: "c",
      explanation: "Seed phrase là root key được encode thành 12 hoặc 24 từ dễ chép; từ đó khôi phục mọi key và address.",
      source: "/references/blockchain-session-1-slides.pdf#page=11",
    },
    {
      id: "bc-s1-q14",
      prompt: "Thứ tự vai trò các chuẩn BIP trong backup ví được nêu ở slide là:",
      options: [
        {
          id: "a",
          text: "BIP39 (key tree) → BIP44 (words) → BIP32 (paths)",
        },
        {
          id: "b",
          text: "BIP32 (words) → BIP39 (paths) → BIP44 (key tree)",
        },
        {
          id: "c",
          text: "BIP44 (words) → BIP32 (paths) → BIP39 (key tree)",
        },
        {
          id: "d",
          text: "BIP39 (words) → BIP32 (key tree) → BIP44 (paths)",
        },
      ],
      correctOptionId: "d",
      explanation: "BIP39 chuyển root key thành các từ, BIP32 dựng cây key (HD wallet), BIP44 quy định derivation path.",
      source: "/references/blockchain-session-1-slides.pdf#page=11",
    },
    {
      id: "bc-s1-q15",
      prompt: "Bài về nhà yêu cầu khôi phục ví từ seed trên thiết bị khác. Kết quả mong đợi chứng minh điều gì?",
      options: [
        {
          id: "a",
          text: "Cùng seed khôi phục đúng các key và address cũ (BIP39 recovery)",
        },
        {
          id: "b",
          text: "Seed được lưu trên server nên đăng nhập ở đâu cũng được",
        },
        {
          id: "c",
          text: "Mỗi thiết bị sinh một address mới nhưng chung số dư",
        },
        {
          id: "d",
          text: "Wallet app đồng bộ lịch sử giao dịch qua cloud",
        },
      ],
      correctOptionId: "a",
      explanation: "Cùng seed trên ví tương thích sẽ dựng lại đúng các key và address cũ; seed không lưu trên server.",
      source: "/references/blockchain-session-1-slides.pdf#page=39",
    },
    {
      id: "bc-s1-q16",
      prompt: "Hành động nào đúng với golden safety rules của slide?",
      options: [
        {
          id: "a",
          text: "Chụp màn hình seed và lưu vào cloud có mật khẩu",
        },
        {
          id: "b",
          text: "Chép 12 từ ra giấy, offline, giữ 2 bản ở nơi an toàn",
        },
        {
          id: "c",
          text: "Gửi seed cho admin nhóm để được hỗ trợ khôi phục",
        },
        {
          id: "d",
          text: "Gõ seed vào web kiểm tra ví để xác nhận còn hợp lệ",
        },
      ],
      correctOptionId: "b",
      explanation: "Seed chỉ chép ra giấy, offline, giữ 2 bản ở nơi an toàn; không gõ, không chụp, và ai hỏi seed là lừa đảo.",
      source: "/references/blockchain-session-1-slides.pdf#page=12",
    },
    {
      id: "bc-s1-q17",
      prompt: "Thông tin nào trong ví có thể chia sẻ công khai mà không gây mất tiền?",
      options: [
        {
          id: "a",
          text: "Seed phrase",
        },
        {
          id: "b",
          text: "Address",
        },
        {
          id: "c",
          text: "Private key",
        },
        {
          id: "d",
          text: "Root key backup",
        },
      ],
      correctOptionId: "b",
      explanation: "Address công khai giống số tài khoản, chia sẻ thoải mái. Seed, private key và bản backup root key thì không bao giờ.",
      source: "/references/blockchain-session-1-slides.pdf#page=12",
    },
    {
      id: "bc-s1-q40",
      prompt: "Một website yêu cầu nhập 12 từ seed để \"xác minh\" rồi mới nhận airdrop. Theo golden safety rules, nên làm gì?",
      options: [
        {
          id: "a",
          text: "Nhập seed, vì airdrop chính thức cần xác minh quyền sở hữu ví",
        },
        {
          id: "b",
          text: "Chỉ nhập 6 từ đầu để website xác minh mà không lộ toàn bộ seed",
        },
        {
          id: "c",
          text: "Chụp ảnh seed gửi qua chat cho admin xác minh hộ thay vì gõ lên web",
        },
        {
          id: "d",
          text: "Không nhập; ai hỏi seed hay khóa bí mật đều là kẻ lừa đảo",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 12: never type or photograph your seed on any website, chat, or email; anyone who asks for your seed/private key is a scammer, no exceptions. Nhận airdrop chỉ cần address, vốn công khai.",
      source: "/references/blockchain-session-1-slides.pdf#page=12",
    },
    {
      id: "bc-s1-q18",
      prompt: "Để kết nối wallet vào một chain, slide nêu ba thông tin cần có là gì?",
      options: [
        {
          id: "a",
          text: "Chain ID, block height, gas limit",
        },
        {
          id: "b",
          text: "RPC endpoint, seed phrase, token contract",
        },
        {
          id: "c",
          text: "Chain ID, RPC endpoint, native coin",
        },
        {
          id: "d",
          text: "Native coin, consensus, block explorer",
        },
      ],
      correctOptionId: "c",
      explanation: "Wallet cần Chain ID (nhận dạng mạng), RPC endpoint (URL để kết nối) và biết native coin của chain.",
      source: "/references/blockchain-session-1-slides.pdf#page=13",
    },
    {
      id: "bc-s1-q19",
      prompt: "Vai trò của RPC node theo slide là gì?",
      options: [
        {
          id: "a",
          text: "Cấp address mới cho người dùng",
        },
        {
          id: "b",
          text: "Lưu private key dự phòng cho wallet",
        },
        {
          id: "c",
          text: "Đọc dữ liệu từ chain và gửi transaction vào chain",
        },
        {
          id: "d",
          text: "Phê duyệt giao dịch trước khi đưa vào block",
        },
      ],
      correctOptionId: "c",
      explanation: "RPC node là cổng để wallet đọc dữ liệu từ chain và gửi transaction lên chain; nó không cấp address hay giữ key.",
      source: "/references/blockchain-session-1-slides.pdf#page=13",
    },
    {
      id: "bc-s1-q20",
      prompt: "Slide cảnh báo điều gì xảy ra khi dùng sai Chain ID?",
      options: [
        {
          id: "a",
          text: "Giao dịch bị từ chối và tiền tự hoàn về",
        },
        {
          id: "b",
          text: "Wallet tự chuyển sang đúng mạng",
        },
        {
          id: "c",
          text: "Address bị đổi sang định dạng khác",
        },
        {
          id: "d",
          text: "Kết nối nhầm mạng và tiền có vẻ \"biến mất\"",
        },
      ],
      correctOptionId: "d",
      explanation: "Sai Chain ID nghĩa là đang ở mạng khác, nên số dư như \"biến mất\" dù tiền vẫn nằm trên mạng đúng.",
      source: "/references/blockchain-session-1-slides.pdf#page=13",
    },
    {
      id: "bc-s1-q21",
      prompt: "Định nghĩa nào đúng với token theo slide?",
      options: [
        {
          id: "a",
          text: "Đơn vị gốc của chain, dùng để trả gas",
        },
        {
          id: "b",
          text: "Lượng tính toán cần để chạy lệnh của contract",
        },
        {
          id: "c",
          text: "Tài sản do một smart contract tạo ra",
        },
        {
          id: "d",
          text: "Phần thưởng block trả cho validator",
        },
      ],
      correctOptionId: "c",
      explanation: "Token là tài sản do smart contract tạo ra (ERC-20 là loại fungible). Đơn vị gốc trả gas là native coin.",
      source: "/references/blockchain-session-1-slides.pdf#page=15",
    },
    {
      id: "bc-s1-q22",
      prompt: "Gas được định nghĩa thế nào trong slide?",
      options: [
        {
          id: "a",
          text: "Một loại token ERC-20 riêng của mỗi chain dùng để trả phí mạng",
        },
        {
          id: "b",
          text: "Phí cố định trả cho sàn mỗi lần rút coin về ví self-custody",
        },
        {
          id: "c",
          text: "Lượng công việc để chạy lệnh của contract, trả bằng native coin",
        },
        {
          id: "d",
          text: "Số block cần chờ để giao dịch được xác nhận trên mạng",
        },
      ],
      correctOptionId: "c",
      explanation: "Gas đo lượng công việc để chạy lệnh của contract và luôn được trả bằng native coin của chain.",
      source: "/references/blockchain-session-1-slides.pdf#page=15",
    },
    {
      id: "bc-s1-q41",
      prompt: "Theo slide, smart contract là gì?",
      options: [
        {
          id: "a",
          text: "Hợp đồng pháp lý ký bằng chữ ký số và lưu trên server của sàn",
        },
        {
          id: "b",
          text: "Chương trình (mã + dữ liệu) chạy trên blockchain",
        },
        {
          id: "c",
          text: "Tài sản do chain tạo ra, dùng để trả gas cho mỗi thao tác",
        },
        {
          id: "d",
          text: "Ví đặc biệt giữ khóa hộ người dùng theo mô hình custodial",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 15: smart contract = a program (code + data) running on the blockchain. Token là tài sản do smart contract tạo ra; native coin mới là đơn vị trả gas.",
      source: "/references/blockchain-session-1-slides.pdf#page=15",
    },
    {
      id: "bc-s1-q23",
      prompt: "Một người có USDT trong ví self-custody nhưng không gửi được. Theo slide, nguyên nhân phổ biến nhất là gì?",
      options: [
        {
          id: "a",
          text: "USDT chưa được approve cho chính ví đó",
        },
        {
          id: "b",
          text: "Ví chưa backup seed nên bị khóa chuyển",
        },
        {
          id: "c",
          text: "Ví thiếu native coin để trả gas",
        },
        {
          id: "d",
          text: "Address nhận chưa đăng ký với mạng",
        },
      ],
      correctOptionId: "c",
      explanation: "Chuyển token vẫn tốn gas, và gas trả bằng native coin. Có USDT mà không có native coin thì không gửi được.",
      source: "/references/blockchain-session-1-slides.pdf#page=16",
    },
    {
      id: "bc-s1-q24",
      prompt: "Trong ẩn dụ của slide, native coin, token và gas lần lượt tương ứng với:",
      options: [
        {
          id: "a",
          text: "Điện chạy máy, phiếu/tài sản bạn tạo, hóa đơn điện mỗi thao tác",
        },
        {
          id: "b",
          text: "Phiếu/tài sản bạn tạo, hóa đơn điện mỗi thao tác, điện chạy máy",
        },
        {
          id: "c",
          text: "Điện chạy máy, hóa đơn điện mỗi thao tác, phiếu/tài sản bạn tạo",
        },
        {
          id: "d",
          text: "Hóa đơn điện mỗi thao tác, điện chạy máy, phiếu/tài sản bạn tạo",
        },
      ],
      correctOptionId: "a",
      explanation: "Native coin như điện chạy máy, token như phiếu hay tài sản bạn tạo trên máy, gas như hóa đơn điện cho từng thao tác.",
      source: "/references/blockchain-session-1-slides.pdf#page=16",
    },
    {
      id: "bc-s1-q25",
      prompt: "Phát biểu nào về NFT đúng theo slide?",
      options: [
        {
          id: "a",
          text: "NFT theo chuẩn ERC-20 nên có thể chia nhỏ thành phần thập phân",
        },
        {
          id: "b",
          text: "NFT chứng minh sở hữu một token, chuẩn phổ biến là ERC-721 và ERC-1155",
        },
        {
          id: "c",
          text: "Sở hữu NFT đồng nghĩa với sở hữu bản quyền của tác phẩm gốc",
        },
        {
          id: "d",
          text: "NFT chỉ dùng cho tác phẩm nghệ thuật số, không dùng cho vé hay giấy tờ",
        },
      ],
      correctOptionId: "b",
      explanation: "NFT dùng chuẩn ERC-721 hoặc ERC-1155. Nó chứng minh sở hữu một token, không tự động là bản quyền tác phẩm.",
      source: "/references/blockchain-session-1-slides.pdf#page=17",
    },
    {
      id: "bc-s1-q42",
      prompt: "NFT (Non-Fungible Token) khác token ERC-20 ở điểm nào?",
      options: [
        {
          id: "a",
          text: "NFT luôn kèm bản quyền của tác phẩm gốc, còn token ERC-20 thì không có",
        },
        {
          id: "b",
          text: "NFT không cần smart contract nào, còn token ERC-20 thì do hợp đồng tạo ra",
        },
        {
          id: "c",
          text: "NFT chia nhỏ được tới 18 chữ số thập phân, còn ERC-20 thì không",
        },
        {
          id: "d",
          text: "ERC-20 đồng nhất (fungible); mỗi NFT là một món độc nhất, đếm theo số nguyên",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 15: ERC-20 = fungible. Slide 17: NFT = Non-Fungible Token, quantities are whole, unique items; NFT chứng minh sở hữu một token, không tự động là bản quyền tác phẩm. NFT cũng do smart contract tạo ra (ERC-721, ERC-1155).",
      source: "/references/blockchain-session-1-slides.pdf#page=17",
    },
    {
      id: "bc-s1-q43",
      prompt: "Slide nêu những ứng dụng nào của NFT?",
      options: [
        {
          id: "a",
          text: "Sưu tầm và nghệ thuật số, vé hoặc thẻ thành viên, số hóa giấy tờ và tài sản thật",
        },
        {
          id: "b",
          text: "Trả gas cho giao dịch, staking để làm validator và chia cổ tức tự động",
        },
        {
          id: "c",
          text: "Thay seed phrase để khôi phục ví và làm địa chỉ nhận tiền công khai",
        },
        {
          id: "d",
          text: "Stablecoin neo theo USD, dùng cho thanh toán nhỏ lẻ và chuyển tiền quốc tế giá rẻ",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 17: uses: digital collectibles & art; tickets/membership; tokenizing real-world documents & assets. Session 7 sẽ tự dựng NFT ClassBadge.",
      source: "/references/blockchain-session-1-slides.pdf#page=17",
    },
    {
      id: "bc-s1-q26",
      prompt: "Cách có coin đầu tiên nào được slide ghi chú là phổ biến ở Việt Nam?",
      options: [
        {
          id: "a",
          text: "Nạp bằng thẻ ngân hàng trên CEX",
        },
        {
          id: "b",
          text: "P2P, mua trực tiếp từ người khác",
        },
        {
          id: "c",
          text: "Airdrop từ giảng viên",
        },
        {
          id: "d",
          text: "Swap trên DEX",
        },
      ],
      correctOptionId: "b",
      explanation: "P2P (mua trực tiếp từ người khác) phổ biến ở Việt Nam; nạp bằng thẻ hoặc ngân hàng phổ biến ở Hàn, Thái, Mỹ, Indonesia.",
      source: "/references/blockchain-session-1-slides.pdf#page=24",
    },
    {
      id: "bc-s1-q27",
      prompt: "Khi rút coin từ CEX về ví self-custody, điều gì thực sự xảy ra?",
      options: [
        {
          id: "a",
          text: "Sàn gửi từ ví của sàn tới address của bạn",
        },
        {
          id: "b",
          text: "Sàn chuyển quyền sở hữu private key của sàn cho bạn",
        },
        {
          id: "c",
          text: "Blockchain đổi chủ sở hữu address nạp tiền",
        },
        {
          id: "d",
          text: "Sàn tạo address mới cho bạn và giữ key hộ",
        },
      ],
      correctOptionId: "a",
      explanation: "Rút từ CEX là sàn gửi coin từ ví của sàn tới address của bạn; sàn không chuyển key của họ cho bạn.",
      source: "/references/blockchain-session-1-slides.pdf#page=25",
    },
    {
      id: "bc-s1-q44",
      prompt: "Khi rút coin từ CEX về ví self-custody, vì sao phải chọn đúng mạng (network)?",
      options: [
        {
          id: "a",
          text: "Vì sàn tính phí rút theo số coin; chọn mạng khác thì phí bằng 0",
        },
        {
          id: "b",
          text: "Vì địa chỉ nhận chỉ đúng trên mạng ví đang dùng; sai mạng, tiền có thể \"biến mất\" khỏi ví",
        },
        {
          id: "c",
          text: "Vì chọn sai mạng thì sàn tự hoàn tiền sau 24 giờ, làm giao dịch chậm lại",
        },
        {
          id: "d",
          text: "Vì mỗi mạng dùng một seed phrase khác nên ví phải tạo thêm ví mới mới nhận được tiền",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 25: rút từ sàn = sàn gửi từ ví của sàn tới địa chỉ của bạn, một chuyển khoản on-chain. Slide 13: wrong chainId → wrong network → funds \"disappear\"; luôn kiểm tra. Slide 25 không nêu riêng bước chọn mạng khi rút; câu này nối hai ý đó.",
      source: "/references/blockchain-session-1-slides.pdf#page=25",
    },
    {
      id: "bc-s1-q28",
      prompt: "Theo rule of thumb ở slide, tiền giữ lâu dài nên để ở đâu?",
      options: [
        {
          id: "a",
          text: "Trên CEX spot wallet vì có 2FA",
        },
        {
          id: "b",
          text: "Trong P2P wallet để dễ bán",
        },
        {
          id: "c",
          text: "Trong ví self-custody",
        },
        {
          id: "d",
          text: "Chia đều giữa DEX và CEX",
        },
      ],
      correctOptionId: "c",
      explanation: "Tiền giữ lâu dài nên để ở ví self-custody, vì trên sàn bạn không giữ key.",
      source: "/references/blockchain-session-1-slides.pdf#page=25",
    },
    {
      id: "bc-s1-q29",
      prompt: "Đặc điểm nào đúng với DEX theo slide?",
      options: [
        {
          id: "a",
          text: "Cần tạo tài khoản và hoàn tất KYC trước khi được swap token",
        },
        {
          id: "b",
          text: "Sàn giữ key hộ người dùng trong lúc swap rồi trả lại sau đó",
        },
        {
          id: "c",
          text: "Swap không tốn gas vì không có trung gian đứng giữa hai bên",
        },
        {
          id: "d",
          text: "Swap từ ví self-custody qua smart contract, vẫn phải trả gas",
        },
      ],
      correctOptionId: "d",
      explanation: "DEX cho swap trực tiếp từ ví self-custody, không cần account; smart contract thực hiện swap và mỗi lần swap vẫn cần gas.",
      source: "/references/blockchain-session-1-slides.pdf#page=26",
    },
    {
      id: "bc-s1-q30",
      prompt: "Vì sao slide khuyên revoke các token approval cũ?",
      options: [
        {
          id: "a",
          text: "Approval là quyền đã cấp và có thể tồn tại sau khi swap xong",
        },
        {
          id: "b",
          text: "Approval làm tăng phí gas của mọi giao dịch sau đó của ví",
        },
        {
          id: "c",
          text: "Approval khóa toàn bộ token trong ví cho đến khi bị revoke",
        },
        {
          id: "d",
          text: "Approval hết hạn sau 30 ngày và làm mất số token đã approve",
        },
      ],
      correctOptionId: "a",
      explanation: "Approval là quyền bạn cấp cho contract được tiêu token và vẫn còn sau khi swap xong, nên cần thu hồi quyền cũ (ví dụ qua revoke.cash).",
      source: "/references/blockchain-session-1-slides.pdf#page=27",
    },
    {
      id: "bc-s1-q45",
      prompt: "Khi một DEX yêu cầu approve token, cách làm an toàn theo slide là gì?",
      options: [
        {
          id: "a",
          text: "Approve số lượng không giới hạn để khỏi phải ký lại ở các lần swap sau",
        },
        {
          id: "b",
          text: "Approve cho mọi hợp đồng token mới để kiểm tra xem có lừa đảo không",
        },
        {
          id: "c",
          text: "Chỉ approve đủ dùng, cho hợp đồng đã kiểm chứng, rồi revoke quyền cũ",
        },
        {
          id: "d",
          text: "Approve qua link trong token airdrop vì link đó do dự án xác thực sẵn",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 27: swap yêu cầu approve cho hợp đồng được chi tiêu một token; approve only what you need; revoke stale approvals (revoke.cash); only interact with verified contracts and official dapp URLs.",
      source: "/references/blockchain-session-1-slides.pdf#page=27",
    },
    {
      id: "bc-s1-q31",
      prompt: "Bạn thấy trong ví một token lạ được \"airdrop miễn phí\" kèm link nhận thưởng. Slide khuyên làm gì?",
      options: [
        {
          id: "a",
          text: "Không tương tác với token và link đó",
        },
        {
          id: "b",
          text: "Approve token đó để kiểm tra contract",
        },
        {
          id: "c",
          text: "Swap ngay trên DEX trước khi giá giảm",
        },
        {
          id: "d",
          text: "Gửi token sang ví khác để an toàn",
        },
      ],
      correctOptionId: "a",
      explanation: "Token lạ \"airdrop miễn phí\" thường dụ vào web lừa đảo; contract của token có thể được viết để bẫy hoặc rút tiền.",
      source: "/references/blockchain-session-1-slides.pdf#page=27",
    },
    {
      id: "bc-s1-q32",
      prompt: "Thông số nào đúng với TrustKeys L1 TestNet?",
      options: [
        {
          id: "a",
          text: "Chain ID 1 (hex $\\texttt{0x1}$), consensus Proof-of-Stake như Ethereum mainnet",
        },
        {
          id: "b",
          text: "Chain ID 11968 (hex $\\texttt{0x2ec0}$), consensus Proof-of-Authority (clique)",
        },
        {
          id: "c",
          text: "Chain ID 11968 (hex $\\texttt{0x2ec0}$), consensus Proof-of-Work như Bitcoin",
        },
        {
          id: "d",
          text: "Chain ID 0x11968 (hex $\\texttt{0x11968}$), consensus PBFT với validator mở",
        },
      ],
      correctOptionId: "b",
      explanation: "TrustKeys L1 TestNet: RPC l1testnet.trustkeys.network, Chain ID 11968 (hex 0x2ec0), EIP-1559, Proof-of-Authority (clique). Kiểm tra: $2\\cdot16^3 + 14\\cdot16^2 + 12\\cdot16 = 11968$.",
      source: "/references/blockchain-session-1-slides.pdf#page=28",
    },
    {
      id: "bc-s1-q33",
      prompt: "Vì sao import cùng một key vào MetaMask lại hiện đúng address đang dùng trên app.dem.chat?",
      options: [
        {
          id: "a",
          text: "Vì MetaMask đồng bộ dữ liệu với server app.dem.chat",
        },
        {
          id: "b",
          text: "Vì WalletConnect sao chép address giữa hai app",
        },
        {
          id: "c",
          text: "Vì Chain ID 11968 gán address cố định cho mỗi người",
        },
        {
          id: "d",
          text: "Vì address là hàm của key nên cùng key cho cùng address",
        },
      ],
      correctOptionId: "d",
      explanation: "Address là hàm của key, nên cùng key luôn cho cùng address ở mọi wallet như app.dem.chat, MetaMask hay WalletConnect.",
      source: "/references/blockchain-session-1-slides.pdf#page=29",
    },
    {
      id: "bc-s1-q34",
      prompt: "Trên app.dem.chat, danh tính (identity) của người dùng là gì?",
      options: [
        {
          id: "a",
          text: "Email đăng ký",
        },
        {
          id: "b",
          text: "Public key của người dùng",
        },
        {
          id: "c",
          text: "Tên hiển thị trong group chat",
        },
        {
          id: "d",
          text: "Số điện thoại đã xác minh",
        },
      ],
      correctOptionId: "b",
      explanation: "Trên app.dem.chat, public key chính là danh tính, và address được rút ra từ public key đó.",
      source: "/references/blockchain-session-1-slides.pdf#page=21",
    },
    {
      id: "bc-s1-q35",
      prompt: "Trong luồng group + airdrop của lớp, bước nào diễn ra ngay trước khi giảng viên airdrop coin?",
      options: [
        {
          id: "a",
          text: "Giảng viên duyệt từng yêu cầu vào nhóm",
        },
        {
          id: "b",
          text: "Sinh viên gửi coin cho nhau trong group",
        },
        {
          id: "c",
          text: "Sinh viên thử một dapp TrustKeys",
        },
        {
          id: "d",
          text: "Sinh viên import key vào MetaMask",
        },
      ],
      correctOptionId: "a",
      explanation: "Thứ tự: giảng viên tạo nhóm, sinh viên tạo ví và xin vào, giảng viên duyệt, giảng viên airdrop, rồi sinh viên gửi coin và thử dapp.",
      source: "/references/blockchain-session-1-slides.pdf#page=23",
    },
    {
      id: "bc-s1-q36",
      prompt: "Ngộ nhận nào được slide chỉnh lại đúng?",
      options: [
        {
          id: "a",
          text: "\"Seed nằm trên server\" → seed được sinh và giữ cục bộ trên thiết bị",
        },
        {
          id: "b",
          text: "\"CEX account là self-custody\" → đúng nếu bật 2FA",
        },
        {
          id: "c",
          text: "\"Testnet coin có giá trị\" → có giá trị nếu đổi sang mainnet",
        },
        {
          id: "d",
          text: "\"Coin nằm trong wallet app\" → coin nằm trên RPC node",
        },
      ],
      correctOptionId: "a",
      explanation: "Seed được sinh và giữ cục bộ. CEX account là custodial dù có 2FA, testnet coin không có giá trị, còn balance nằm trên chain chứ không nằm trên RPC node.",
      source: "/references/blockchain-session-1-slides.pdf#page=30",
    },
    {
      id: "bc-s1-q46",
      prompt: "Theo bảng ngộ nhận, coin TrustKeys testnet có giá trị không?",
      options: [
        {
          id: "a",
          text: "Có, đổi được sang mainnet theo tỉ lệ 1:1 khi mạng chính ra mắt",
        },
        {
          id: "b",
          text: "Có, bán được qua P2P như các coin khác trên thị trường",
        },
        {
          id: "c",
          text: "Có giá trị nếu giữ đủ lâu trong ví self-custody của mình",
        },
        {
          id: "d",
          text: "Không, coin testnet không có giá trị, chỉ dùng để thực hành",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 30: \"Testnet coin is worth money.\" → It has no value; it's for practice only.",
      source: "/references/blockchain-session-1-slides.pdf#page=30",
    },
    {
      id: "bc-s1-q37",
      prompt: "Trước khi gửi coin cho bạn cùng lớp, slide khuyên kiểm tra address thế nào?",
      options: [
        {
          id: "a",
          text: "Chỉ cần khớp 4 ký tự cuối là đủ an toàn",
        },
        {
          id: "b",
          text: "Soi ký tự đầu, giữa và cuối, rồi gửi thử lượng nhỏ trước",
        },
        {
          id: "c",
          text: "Kiểm tra address có đuôi trùng với Chain ID của mạng",
        },
        {
          id: "d",
          text: "Nhờ giảng viên xác nhận address trước mỗi lần gửi",
        },
      ],
      correctOptionId: "b",
      explanation: "Giao dịch on-chain không hoàn tác được, nên soi ký tự đầu, giữa, cuối và luôn gửi thử một lượng nhỏ trước.",
      source: "/references/blockchain-session-1-slides.pdf#page=36",
    },
    {
      id: "bc-s1-q38",
      prompt: "Khi thử dapp bằng MetaMask trên lớp, slide yêu cầu dùng loại key nào?",
      options: [
        {
          id: "a",
          text: "Key của ví chính để giữ cùng address",
        },
        {
          id: "b",
          text: "Chỉ một test key chuyên dụng, không dùng key thật",
        },
        {
          id: "c",
          text: "Key do giảng viên cung cấp chung cho cả lớp",
        },
        {
          id: "d",
          text: "Key của tài khoản CEX đã KYC",
        },
      ],
      correctOptionId: "b",
      explanation: "Trên lớp chỉ import test key chuyên dụng vào MetaMask, không dùng key thật.",
      source: "/references/blockchain-session-1-slides.pdf#page=37",
    },
    {
      id: "bc-s1-q39",
      prompt: "Vì sao trang iancoleman.io/bip39 chỉ nên dùng khi OFFLINE?",
      options: [
        {
          id: "a",
          text: "Vì trang chỉ chạy được khi máy không có kết nối mạng",
        },
        {
          id: "b",
          text: "Vì khi online trang sẽ tự tạo address trên mainnet thật",
        },
        {
          id: "c",
          text: "Vì nhập seed/key trên trang online có thể bị lộ cho bên thứ ba",
        },
        {
          id: "d",
          text: "Vì cần offline để thư viện tính đúng checksum của BIP39",
        },
      ],
      correctOptionId: "c",
      explanation: "Trang chạy được cả online, nhưng gõ seed hay key trên trang đang online có thể bị lộ. Vì vậy chỉ dùng offline và không bao giờ nhập seed thật.",
      source: "/references/blockchain-session-1-slides.pdf#page=39",
    },
  ],
};
