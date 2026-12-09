import type { Chapter } from "@/types/quiz";

// Câu hỏi bám Session12-slides.pdf và worksheet Lab 12 của môn Blockchain Technology and Cryptocurrency (TS. Nguyễn Trung Thành), tạo ngày 09/12/2026; đối chiếu và bổ sung theo TổngHợpLýThuyết_Slide12 (không có Bo50 cho Buổi 12).
// `source` mở public/references/blockchain-session-12-slides.pdf hoặc blockchain-session-12-worksheet.pdf đúng trang (số slide trùng số trang PDF).

export const session12: Chapter = {
  id: "session-12",
  title: "Session 12: Ứng dụng và kinh tế token",
  description: "72 câu ôn tập Session 12 và Lab 12: bản đồ ứng dụng, NFT tiện ích, soulbound token, danh tính on-chain, GameFi, RWA, DePIN, DAO và Governor, tấn công quản trị, cơ chế bỏ phiếu, AI × crypto và x402, tokenomics: lịch cung, phân bổ, vesting, sink và faucet, value accrual, FDV và market cap, ví dụ LEARN, danh mục cờ đỏ.",
  revision: 1,
  questions: [
    {
      id: "bc-s12-q01",
      prompt: "Theo bản đồ ứng dụng 2026, mảng nào được xem là \"đã chứng minh\"?",
      options: [
        {
          id: "a",
          text: "Money & DeFi: BTC, stablecoin, AMM, lending",
        },
        {
          id: "b",
          text: "NFT utility: vé, văn bằng, vật phẩm game",
        },
        {
          id: "c",
          text: "DePIN: mạng không dây, lưu trữ, tính toán GPU",
        },
        {
          id: "d",
          text: "AI × crypto: agent wallet, thanh toán máy",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 5: Money & DeFi (Buổi 4–10) là proven (đã chứng minh). Các mảng khác còn câu hỏi cốt lõi: NFT utility (vượt đầu cơ?), RWA (cầu nối pháp lý), DePIN (phần cứng được token khởi động), DAO (code có quản trị được?), AI × crypto (thật hay thổi phồng).",
      source: "/references/blockchain-session-12-slides.pdf#page=5",
    },
    {
      id: "bc-s12-q02",
      prompt: "Câu hỏi cốt lõi slide 5 đặt ra cho RWA là gì?",
      options: [
        {
          id: "a",
          text: "Code có thực sự quản trị được tổ chức không",
        },
        {
          id: "b",
          text: "Cầu nối pháp lý giữa token và tài sản thật",
        },
        {
          id: "c",
          text: "NFT có vượt ra khỏi mục đích đầu cơ không",
        },
        {
          id: "d",
          text: "Phần cứng có được token khởi động hay không",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 5: RWA (real-world assets, tài sản thực) có core question là legal bridge (cầu nối pháp lý). \"Can code govern?\" là của DAO, \"beyond speculation?\" là của NFT utility, \"token-bootstrapped hardware\" là của DePIN.",
      source: "/references/blockchain-session-12-slides.pdf#page=5",
    },
    {
      id: "bc-s12-q03",
      prompt: "Theo slide 6, mẫu chung của mọi NFT tiện ích là gì?",
      options: [
        {
          id: "a",
          text: "Một tác phẩm số độc nhất; giá trị phụ thuộc vào độ hiếm và số lượt giao dịch trên chợ thứ cấp",
        },
        {
          id: "b",
          text: "Một token không thể chuyển nhượng; giá trị phụ thuộc vào danh tiếng của ví đang nắm giữ nó",
        },
        {
          id: "c",
          text: "Một hợp đồng tự thực thi quyền; giá trị không phụ thuộc vào bất kỳ bên phát hành nào ngoài chain",
        },
        {
          id: "d",
          text: "Bản ghi chuyển nhượng được của một quyền; giá trị phụ thuộc bên phát hành có tôn trọng quyền đó",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 6: pattern: NFT = transferable record of a right (bản ghi chuyển nhượng được của một quyền), value depends on the issuer honoring it (bên phát hành có tôn trọng quyền đó không).",
      source: "/references/blockchain-session-12-slides.pdf#page=6",
    },
    {
      id: "bc-s12-q04",
      prompt: "Theo bảng slide 6, ghép đúng ứng dụng NFT với phần khó của nó:",
      options: [
        {
          id: "a",
          text: "Vé sự kiện: Sybil và mất khóa; văn bằng: nhà tổ chức có chịu dùng không",
        },
        {
          id: "b",
          text: "Vật phẩm game: quyền riêng tư của vé; danh tính: thiết kế kinh tế game",
        },
        {
          id: "c",
          text: "Vé sự kiện: nhà tổ chức có chịu dùng không; văn bằng: Sybil và mất khóa",
        },
        {
          id: "d",
          text: "Danh tính: không bán lại được; vật phẩm game: chữ ký của bên cấp bằng",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 6: ticketing (luật bán lại và royalty on-chain, chống vé giả; khó: venue adoption, privacy), credentials (bên cấp ký, ai cũng kiểm được, thu hồi được; khó: Sybil (một người tạo nhiều danh tính giả), key loss), identity (ENS: một tên cho nhiều địa chỉ), game assets (người chơi sở hữu, giao dịch ngoài game; khó: economy design).",
      source: "/references/blockchain-session-12-slides.pdf#page=6",
    },
    {
      id: "bc-s12-q05",
      prompt: "Soulbound token (SBT) theo EIP-5192 khác NFT thường ở điểm nào?",
      options: [
        {
          id: "a",
          text: "Không có tokenId: mọi SBT giống nhau như token ERC-20 nhưng có metadata",
        },
        {
          id: "b",
          text: "Không chuyển nhượng được: ví kiểm locked(), ẩn nút bán và transfer bị revert",
        },
        {
          id: "c",
          text: "Không cần hợp đồng: SBT là chữ ký off-chain mà bên cấp gửi cho người nhận",
        },
        {
          id: "d",
          text: "Không có chủ: SBT thuộc về hợp đồng cấp phát cho tới khi chính người nhận đốt nó",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 7: một số quyền không nên chuyển nhượng (văn bằng, huy hiệu KYC, uy tín). EIP-5192 (minimal soulbound NFT, mở rộng ERC-721) có event Locked/Unlocked và hàm locked(tokenId); wallets/marketplaces check locked(), hide \"sell\" button; transfer reverts.",
      source: "/references/blockchain-session-12-slides.pdf#page=7",
    },
    {
      id: "bc-s12-q06",
      prompt: "Slide 7 gợi ý chứng chỉ on-chain cho đồ án #6 nên dựng thế nào?",
      options: [
        {
          id: "a",
          text: "ERC-20 có decimals 0 kèm danh sách người nhận",
        },
        {
          id: "b",
          text: "ERC-721 soulbound kèm registry các bên phát hành",
        },
        {
          id: "c",
          text: "ERC-1155 bán lại được kèm royalty cho trường",
        },
        {
          id: "d",
          text: "Một file PDF trên IPFS kèm chữ ký số của sinh viên",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 7: Project #6 hook: on-chain certificates = soulbound ERC-721 + issuer registry (danh bạ bên phát hành để biết chữ ký nào đáng tin).",
      source: "/references/blockchain-session-12-slides.pdf#page=7",
    },
    {
      id: "bc-s12-q07",
      prompt: "ENS là gì theo slide 8?",
      options: [
        {
          id: "a",
          text: "Dịch vụ ánh xạ name.eth sang địa chỉ; bản thân tên là một NFT",
        },
        {
          id: "b",
          text: "Một chuẩn token không chuyển nhượng dùng làm huy hiệu KYC",
        },
        {
          id: "c",
          text: "Một dịch vụ chứng thực chuyên ký các phát biểu về một địa chỉ ví",
        },
        {
          id: "d",
          text: "Một tầng DA lưu hồ sơ danh tính người dùng off-chain",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 8: ENS: name.eth → address (+ avatar, records); the name itself is an NFT, \"DNS của Web3\". Chứng thực (attestation) là Ethereum Attestation Service.",
      source: "/references/blockchain-session-12-slides.pdf#page=8",
    },
    {
      id: "bc-s12-q08",
      prompt: "Theo slide 8, danh tính on-chain được hiểu đúng nhất là gì?",
      options: [
        {
          id: "a",
          text: "Địa chỉ cộng tên, chứng thực và lịch sử, không phải một token thần kỳ",
        },
        {
          id: "b",
          text: "Một SBT duy nhất do nhà nước cấp, gắn với căn cước của người dùng",
        },
        {
          id: "c",
          text: "Tên ENS của ví; ai đang sở hữu tên đó thì được coi là chủ của danh tính",
        },
        {
          id: "d",
          text: "Bộ khóa riêng của người dùng; ai có khóa thì có toàn bộ danh tính",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 8: identity = address + names + attestations + history, not one magic token. Attestations (chứng thực) là các phát biểu có chữ ký về một địa chỉ, ví dụ \"đã KYC\", \"tốt nghiệp 2026\".",
      source: "/references/blockchain-session-12-slides.pdf#page=8",
    },
    {
      id: "bc-s12-q09",
      prompt: "Slide 8 nêu xung đột nào của danh tính on-chain, và công cụ nào giúp?",
      options: [
        {
          id: "a",
          text: "Phí gas cao đụng độ việc cập nhật hồ sơ; rollup giúp ghi danh tính rẻ hơn",
        },
        {
          id: "b",
          text: "Tên ENS trùng nhau đụng độ địa chỉ; oracle giúp chọn tên hợp lệ cho mỗi ví",
        },
        {
          id: "c",
          text: "Khóa riêng dễ mất đụng độ khả năng thu hồi; multisig giúp khôi phục lại danh tính",
        },
        {
          id: "d",
          text: "Công khai mặc định đụng độ quyền riêng tư; ZK proof giúp chứng minh mà không lộ",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 8: public-by-default ↔ privacy tension; ZK proofs help (Buổi 11: prove without revealing).",
      source: "/references/blockchain-session-12-slides.pdf#page=8",
    },
    {
      id: "bc-s12-q10",
      prompt: "Trong nền kinh tế game, faucet và sink là gì?",
      options: [
        {
          id: "a",
          text: "Faucet: người chơi mua token bằng tiền thật; sink: người chơi rút token về sàn giao dịch tập trung",
        },
        {
          id: "b",
          text: "Faucet: phí giao dịch trên chợ NFT; sink: phần thưởng staking trả cho người giữ token",
        },
        {
          id: "c",
          text: "Faucet: token bị khóa trong vesting; sink: token được mở khóa khi hết thời gian cliff",
        },
        {
          id: "d",
          text: "Faucet: phần thưởng gameplay mint token; sink: crafting, breeding, phí đốt hoặc tiêu token",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 9: a game economy is a token economy. Faucets (vòi, nguồn cung vào): gameplay rewards mint tokens, chơi là in token. Sinks (bể thoát, nơi token ra khỏi lưu thông): crafting, breeding, fees burn/spend tokens.",
      source: "/references/blockchain-session-12-slides.pdf#page=9",
    },
    {
      id: "bc-s12-q11",
      prompt: "Theo slide 9, sink bền vững trong game cần được thúc đẩy bởi điều gì?",
      options: [
        {
          id: "a",
          text: "Phần thưởng staking cao hơn lạm phát token của game",
        },
        {
          id: "b",
          text: "Phí giao dịch NFT cao để người chơi ít bán vật phẩm",
        },
        {
          id: "c",
          text: "Niềm vui chơi game, không phải \"phải mua để kiếm thêm\"",
        },
        {
          id: "d",
          text: "Giới hạn số người chơi mới để faucet không bị pha loãng",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 9: sustainable sinks driven by fun, not by \"I must buy to earn more\".",
      source: "/references/blockchain-session-12-slides.pdf#page=9",
    },
    {
      id: "bc-s12-q12",
      prompt: "Vì sao token SLP của Axie Infinity sụp giá trong 2021–2022?",
      options: [
        {
          id: "a",
          text: "Faucet bị khóa quá chặt nên người chơi không kiếm được SLP, khiến cầu token giảm và giá sụp theo",
        },
        {
          id: "b",
          text: "Một vụ hack bridge Ronin xóa sạch toàn bộ cung SLP, nên giá rơi về 0 chỉ trong một ngày",
        },
        {
          id: "c",
          text: "Faucet không trần (kiếm bằng chơi) mạnh hơn sink yếu (phí breeding); người mới vào chậm nên SLP siêu lạm phát",
        },
        {
          id: "d",
          text: "Nhà phát hành tự đốt hết SLP để chuyển sang AXS, người chơi bán tháo trước khi bị đốt",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 10: SLP faucet uncapped (earn by playing) vs weak sink (breeding fees); new-player inflow slowed → faucet ≫ sink → SLP hyperinflated (siêu lạm phát), price collapsed, \"earnings\" evaporated.",
      source: "/references/blockchain-session-12-slides.pdf#page=10",
    },
    {
      id: "bc-s12-q13",
      prompt: "Bài học slide 10 rút ra từ Axie Infinity là gì?",
      options: [
        {
          id: "a",
          text: "Game phải có phí cao để giữ giá token ổn định trong mọi giai đoạn",
        },
        {
          id: "b",
          text: "Scholar thuê Axie là nguyên nhân chính khiến kinh tế game sụp đổ",
        },
        {
          id: "c",
          text: "Chỉ token có trần cung cố định mới dùng được trong game P2E",
        },
        {
          id: "d",
          text: "Token thưởng khởi động được, nhưng chỉ cầu thật mới duy trì được",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 10: lesson: token rewards can bootstrap, but only real demand sustains. Năm 2021 có lúc thu nhập SLP của \"scholar\" (người chơi thuê Axie) vượt lương địa phương.",
      source: "/references/blockchain-session-12-slides.pdf#page=10",
    },
    {
      id: "bc-s12-q14",
      prompt: "RWA tokenization là gì?",
      options: [
        {
          id: "a",
          text: "Biến tài sản crypto thành chứng chỉ giấy để lưu ký ở ngân hàng theo quy định của nhà nước",
        },
        {
          id: "b",
          text: "Đưa dữ liệu của các thiết bị IoT lên blockchain để trả thưởng token cho người vận hành trạm",
        },
        {
          id: "c",
          text: "Biểu diễn tài sản thế giới thực (trái phiếu, quỹ, tín dụng, bất động sản, vàng) bằng token on-chain",
        },
        {
          id: "d",
          text: "Tạo NFT nghệ thuật mô phỏng tài sản thật để bán trên chợ thứ cấp mà không cần giữ tài sản gốc nào",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 11: RWA = real-world assets represented as on-chain tokens: treasuries, funds, credit, real estate, gold, chủ đề lớn 2024–2026.",
      source: "/references/blockchain-session-12-slides.pdf#page=11",
    },
    {
      id: "bc-s12-q15",
      prompt: "Lợi ích nào của token hóa RWA được slide 11 nêu?",
      options: [
        {
          id: "a",
          text: "Không cần lưu ký, không cần KYC, không cần pháp luật, và giá luôn được thị trường bảo đảm",
        },
        {
          id: "b",
          text: "Lợi suất cao hơn trái phiếu gốc nhờ phần thưởng token quản trị mà giao thức phát hành thêm hằng tháng",
        },
        {
          id: "c",
          text: "Thanh toán T+0, 24/7, nguyên tử; chia nhỏ tài sản; sổ sở hữu minh bạch; dùng làm thế chấp DeFi",
        },
        {
          id: "d",
          text: "Thay hẳn tòa án khi tranh chấp, vì smart contract tự phân xử quyền sở hữu tài sản thật",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 11: settlement: T+0, 24/7, atomic vs T+2 banking hours; fractionalization (chia nhỏ: 10 USD một phần quỹ trái phiếu); transparency (sổ sở hữu và NAV trên sổ cái công khai); composability (dùng làm thế chấp DeFi, trong kho bạc DAO).",
      source: "/references/blockchain-session-12-slides.pdf#page=11",
    },
    {
      id: "bc-s12-q16",
      prompt: "BlackRock BUIDL (2024, cùng Securitize) là ví dụ của gì?",
      options: [
        {
          id: "a",
          text: "Stablecoin thuật toán neo USD bằng token anh em như UST",
        },
        {
          id: "b",
          text: "Mạng DePIN cho thuê GPU để chạy mô hình AI của BlackRock",
        },
        {
          id: "c",
          text: "Quỹ thị trường tiền tệ USD được token hóa trên chain công khai",
        },
        {
          id: "d",
          text: "DAO quản lý ngân khố bằng phiếu bầu của các cổ đông BlackRock",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 13: BlackRock BUIDL: tokenized USD money-market fund on public chains; vượt 1 tỷ USD AUM chưa đầy một năm; hàng tỷ USD tính đến 2025. Franklin Templeton BENJI (từ 2021): quỹ đăng ký tại Mỹ đầu tiên ghi sổ cổ phần trên blockchain công khai.",
      source: "/references/blockchain-session-12-slides.pdf#page=13",
    },
    {
      id: "bc-s12-q17",
      prompt: "Người nắm token trái phiếu kho bạc như BUIDL bị giới hạn thế nào?",
      options: [
        {
          id: "a",
          text: "Phải qua KYC; chuyển nhượng chỉ trong allowlist, không phải DeFi permissionless",
        },
        {
          id: "b",
          text: "Không ai bị giới hạn; token chuyển tự do như ETH sang mọi ví và mọi giao thức",
        },
        {
          id: "c",
          text: "Chỉ được giữ trên sàn tập trung; không rút token về ví cá nhân được bao giờ",
        },
        {
          id: "d",
          text: "Phải khóa token 4 năm như veCRV mới được nhận phần lãi của quỹ thị trường tiền tệ",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 13: holders are KYC-verified; transfers restricted to an allowlist (danh sách địa chỉ được phép), not permissionless DeFi. Số liệu trực tiếp: rwa.xyz.",
      source: "/references/blockchain-session-12-slides.pdf#page=13",
    },
    {
      id: "bc-s12-q18",
      prompt: "Theo phổ RWA ở slide 14, cặp tài sản và rủi ro thêm nào đúng?",
      options: [
        {
          id: "a",
          text: "Tín dụng tư nhân: người vay vỡ nợ, thế chấp mờ; bất động sản: luật quyền sở hữu, kém thanh khoản",
        },
        {
          id: "b",
          text: "Trái phiếu Mỹ: người vay vỡ nợ, thế chấp mờ; vàng: luật quyền sở hữu đất và định giá nhà",
        },
        {
          id: "c",
          text: "Bất động sản: kiểm toán kho vàng; tín dụng tư nhân: bên lưu ký và cấu trúc quỹ trái phiếu",
        },
        {
          id: "d",
          text: "Vàng: luật quyền sở hữu, kém thanh khoản; stablecoin: người vay vỡ nợ và thế chấp mờ",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 14: T-bills (fund token BUIDL, BENJI; rủi ro custodian, fund structure); private credit (loan pool tokens; borrower default, opaque collateral); real estate (fractional SPV shares; title law, illiquidity, valuation); gold (PAXG, XAUT; audit of vaults); stablecoins (USDC, USDT) là \"RWA gốc\".",
      source: "/references/blockchain-session-12-slides.pdf#page=14",
    },
    {
      id: "bc-s12-q19",
      prompt: "Slide 14 nhận xét gì về private credit (tín dụng tư nhân) trong RWA?",
      options: [
        {
          id: "a",
          text: "Là nhóm nhỏ nhất vì luật cấm token hóa khoản vay tư nhân ở hầu hết các nước",
        },
        {
          id: "b",
          text: "Là nhóm an toàn nhất vì mọi khoản vay đều có trái phiếu kho bạc Mỹ bảo chứng",
        },
        {
          id: "c",
          text: "Là nhóm đầu tiên được token hóa, trước cả stablecoin như USDC và USDT",
        },
        {
          id: "d",
          text: "Là một trong các nhóm RWA lớn nhất được theo dõi, và cũng kém minh bạch nhất",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 14: private credit is among the largest tracked RWA categories (rwa.xyz), least transparent, too.",
      source: "/references/blockchain-session-12-slides.pdf#page=14",
    },
    {
      id: "bc-s12-q20",
      prompt: "Bài toán khó nào của RWA liên quan tới việc SPV phá sản?",
      options: [
        {
          id: "a",
          text: "Custody: ai giữ tài sản thật, nên bên thứ ba tin cậy quay trở lại hệ thống",
        },
        {
          id: "b",
          text: "Oracle: chain không nhìn thấy kho vàng hay người vay, chứng thực có thể nói dối",
        },
        {
          id: "c",
          text: "Permissioning: allowlist phá vỡ tính ghép nối mở của các giao thức DeFi",
        },
        {
          id: "d",
          text: "Legal enforceability: tòa án có công nhận token là một quyền đòi tài sản không",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 15: 1. legal enforceability (khả năng thực thi pháp lý), 2. custody (lưu ký), 3. oracle of real-world state, 4. KYC & permissioning. SPV (special purpose vehicle, pháp nhân mục đích đặc biệt) là pháp nhân giữ tài sản.",
      source: "/references/blockchain-session-12-slides.pdf#page=15",
    },
    {
      id: "bc-s12-q21",
      prompt: "Câu kết của slide 15 về RWA là gì?",
      options: [
        {
          id: "a",
          text: "Blockchain thay luật, không thay được sổ cái",
        },
        {
          id: "b",
          text: "Oracle thay lưu ký, không thay được tòa án",
        },
        {
          id: "c",
          text: "Blockchain thay sổ cái, không thay được luật",
        },
        {
          id: "d",
          text: "Smart contract thay KYC, không thay được SPV",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 15: blockchain replaces the ledger, not the law → Buổi 13 (pháp lý).",
      source: "/references/blockchain-session-12-slides.pdf#page=15",
    },
    {
      id: "bc-s12-q22",
      prompt: "Vì sao custody (lưu ký) là bài toán khó của RWA?",
      options: [
        {
          id: "a",
          text: "Phải có người giữ tài sản thật, nên bên thứ ba tin cậy quay lại hệ thống",
        },
        {
          id: "b",
          text: "Token RWA không lưu được trong ví nên phải gửi ở sàn tập trung để giữ",
        },
        {
          id: "c",
          text: "Lưu ký làm phí gas tăng vì mỗi lần chuyển token phải ký thêm một lần",
        },
        {
          id: "d",
          text: "Lưu ký buộc token chỉ chạy trên một chain duy nhất, không bridge được sang L2",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 15: custody: someone must hold the real asset → re-introduced trusted party (bên thứ ba cần tin cậy).",
      source: "/references/blockchain-session-12-slides.pdf#page=15",
    },
    {
      id: "bc-s12-q23",
      prompt: "Mô hình chung của DePIN là gì?",
      options: [
        {
          id: "a",
          text: "Token thưởng trả cho người dùng mua dịch vụ trên mạng phần cứng",
        },
        {
          id: "b",
          text: "Doanh nghiệp tự xây hạ tầng rồi phát token cổ tức cho người dùng",
        },
        {
          id: "c",
          text: "Nhà nước cấp phép hạ tầng rồi ghi giấy phép lên blockchain công khai",
        },
        {
          id: "d",
          text: "Token thưởng kêu gọi cộng đồng góp phần cứng trước khi có cầu",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 16: DePIN (decentralized physical infrastructure, hạ tầng vật lý phi tập trung): token rewards bootstrap hardware supply before demand exists.",
      source: "/references/blockchain-session-12-slides.pdf#page=16",
    },
    {
      id: "bc-s12-q24",
      prompt: "Ghép đúng dự án DePIN với thứ được thưởng token:",
      options: [
        {
          id: "a",
          text: "Helium: chạy hotspot phủ sóng; Filecoin: chứng minh lưu trữ dữ liệu; Render, Akash: cho thuê GPU",
        },
        {
          id: "b",
          text: "Helium: cho thuê GPU; Filecoin: chạy hotspot phủ sóng; Render, Akash: chứng minh lưu trữ",
        },
        {
          id: "c",
          text: "Helium: chứng minh lưu trữ; Filecoin: cho thuê GPU; Render, Akash: chạy hotspot phủ sóng",
        },
        {
          id: "d",
          text: "Helium: bỏ phiếu DAO; Filecoin: khởi tạo RWA; Render, Akash: cấp danh tính ENS cho từng thiết bị",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 16: Helium (IoT/mobile coverage, chuyển sang Solana 2023; thưởng cho chạy hotspot), Filecoin (storage market; proving stored data), Render, Akash (GPU/compute; supplying GPU time).",
      source: "/references/blockchain-session-12-slides.pdf#page=16",
    },
    {
      id: "bc-s12-q25",
      prompt: "Phép thử slide 16 đặt ra cho một dự án DePIN là gì?",
      options: [
        {
          id: "a",
          text: "Token có niêm yết trên sàn lớn chưa, và có bao nhiêu ví đang nắm giữ nó",
        },
        {
          id: "b",
          text: "Phần cứng có rẻ hơn đám mây không, và có chạy được trực tiếp trên Ethereum L1 không",
        },
        {
          id: "c",
          text: "Không có token thì phía cung có xuất hiện không, và cầu thật có đến sau không",
        },
        {
          id: "d",
          text: "Dự án có hồ sơ pháp lý chưa, và đội ngũ có công khai danh tính không",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 16: test: would supply-side show up without the token? does real demand follow?",
      source: "/references/blockchain-session-12-slides.pdf#page=16",
    },
    {
      id: "bc-s12-q26",
      prompt: "Slide 17 cảnh báo gì khi đánh giá DePIN?",
      options: [
        {
          id: "a",
          text: "Mạng DePIN luôn thiếu cung, nên số trạm là thước đo tốt nhất cho cầu thật",
        },
        {
          id: "b",
          text: "Doanh thu bán phần cứng là doanh thu thật, nên dự án bán được nhiều trạm là bền vững",
        },
        {
          id: "c",
          text: "Chỉ cần TVL cao là đủ, vì TVL phản ánh trực tiếp mức sử dụng mạng lưới",
        },
        {
          id: "d",
          text: "Bán phần cứng và đầu cơ token có thể giả lập cầu; hãy so doanh thu phí với phát thải",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 17: hardware sales & token speculation can simulate demand, check fee revenue vs emissions (Token Terminal). Coverage ≠ usage: many networks are supply-rich, demand-poor (thừa cung, thiếu cầu).",
      source: "/references/blockchain-session-12-slides.pdf#page=17",
    },
    {
      id: "bc-s12-q27",
      prompt: "DeSci được slide 17 mô tả là gì?",
      options: [
        {
          id: "a",
          text: "Mạng GPU phi tập trung chuyên chạy mô phỏng khoa học, đã thay thế siêu máy tính quốc gia",
        },
        {
          id: "b",
          text: "DAO tài trợ nghiên cứu, IP-NFT cho sở hữu trí tuệ, khuyến khích phản biện mở; còn sơ khai",
        },
        {
          id: "c",
          text: "Chuẩn token hóa bằng sáng chế cho phép bán lại tự do, được mọi tạp chí khoa học công nhận",
        },
        {
          id: "d",
          text: "Hệ thống bình duyệt bằng AI on-chain, chấm điểm bài báo và trả thưởng bằng token quản trị",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 17: DeSci (decentralized science, khoa học phi tập trung): DAOs funding research (ví dụ VitaDAO, longevity), IP-NFTs for lab IP, open peer-review incentives; early-stage, small but real experiments.",
      source: "/references/blockchain-session-12-slides.pdf#page=17",
    },
    {
      id: "bc-s12-q28",
      prompt: "Câu hỏi gợi ý của hoạt động think-pair-share ở slide 18 là gì?",
      options: [
        {
          id: "a",
          text: "Ứng dụng nào có token tăng giá mạnh nhất năm nay?",
        },
        {
          id: "b",
          text: "Chain nào có phí rẻ nhất để deploy ứng dụng này?",
        },
        {
          id: "c",
          text: "Ứng dụng nào đang có nhiều người dùng nhất hiện nay?",
        },
        {
          id: "d",
          text: "Ai không được phép kiểm duyệt hoặc viết lại dữ liệu?",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 18: nếu thay bằng database thường + một bên vận hành đáng tin thì còn chạy không, điều gì gãy? Hint: who must NOT be able to censor/rewrite?",
      source: "/references/blockchain-session-12-slides.pdf#page=18",
    },
    {
      id: "bc-s12-q29",
      prompt: "DAO là gì theo slide 19?",
      options: [
        {
          id: "a",
          text: "Một công ty có cổ phiếu được niêm yết trên sàn crypto lớn",
        },
        {
          id: "b",
          text: "Một nhóm multisig giữ quỹ và quyết định không cần bỏ phiếu",
        },
        {
          id: "c",
          text: "Ngân khố chung cộng luật chi tiêu, được hợp đồng thực thi",
        },
        {
          id: "d",
          text: "Một chain riêng do các token holder vận hành làm validator",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 19: a DAO = shared treasury + rules for spending it, enforced by contracts. Governance token = voting power (thường 1 token = 1 phiếu). DAO quản trị tham số giao thức, nâng cấp, tài trợ, bầu cử; ngân khố có thể hàng trăm triệu USD.",
      source: "/references/blockchain-session-12-slides.pdf#page=19",
    },
    {
      id: "bc-s12-q30",
      prompt: "Vòng đời một đề xuất DAO theo thứ tự nào?",
      options: [
        {
          id: "a",
          text: "Vote → Propose → Execute → Queue (Timelock)",
        },
        {
          id: "b",
          text: "Propose → Vote → Queue (Timelock) → Execute",
        },
        {
          id: "c",
          text: "Propose → Queue (Timelock) → Vote → Execute",
        },
        {
          id: "d",
          text: "Queue (Timelock) → Propose → Vote → Execute",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 20 (sơ đồ) và tài liệu tổng hợp: propose (đề xuất), vote (bỏ phiếu), queue vào timelock (chờ), execute (thực thi).",
      source: "/references/blockchain-session-12-slides.pdf#page=20",
    },
    {
      id: "bc-s12-q31",
      prompt: "Ghép đúng tham số Governor với thứ nó chống lại:",
      options: [
        {
          id: "a",
          text: "proposalThreshold: quyết định vội; quorum: spam đề xuất vô ích",
        },
        {
          id: "b",
          text: "votingPeriod: spam đề xuất; votingDelay: thiểu số rất nhỏ quyết định",
        },
        {
          id: "c",
          text: "proposalThreshold: spam đề xuất; quorum: thiểu số rất nhỏ quyết định",
        },
        {
          id: "d",
          text: "Timelock: mua phiếu trước snapshot; quorum: thực thi độc hại tức thì",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 21: proposalThreshold (0.1–1% supply) chống proposal spam; votingDelay (~1 ngày) chống mua phiếu ngay trước snapshot; votingPeriod (~1 tuần) chống quyết định vội; quorum (~4% supply) chống thiểu số nhỏ quyết định; timelock (2–7 ngày) chống thực thi độc hại tức thì, người dùng kịp thoát.",
      source: "/references/blockchain-session-12-slides.pdf#page=21",
    },
    {
      id: "bc-s12-q32",
      prompt: "Timelock delay (2 đến 7 ngày) bảo vệ người dùng thế nào?",
      options: [
        {
          id: "a",
          text: "Chặn spam đề xuất; chỉ người giữ nhiều token mới được đề xuất",
        },
        {
          id: "b",
          text: "Chặn mua phiếu; số dư bị chốt tại block snapshot của đề xuất",
        },
        {
          id: "c",
          text: "Chặn quyết định vội; cuộc bỏ phiếu phải kéo dài ít nhất 1 tuần",
        },
        {
          id: "d",
          text: "Chặn thực thi độc hại tức thì; người dùng có thời gian rút lui",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 21: timelock delay chống instant malicious execution, users can EXIT. Đây là bước Queue trong vòng đời đề xuất.",
      source: "/references/blockchain-session-12-slides.pdf#page=21",
    },
    {
      id: "bc-s12-q33",
      prompt: "ERC20Votes checkpoint chống tấn công nào?",
      options: [
        {
          id: "a",
          text: "Gửi hàng loạt đề xuất rác làm nghẽn DAO",
        },
        {
          id: "b",
          text: "Mua hoặc vay token sau snapshot để có thêm phiếu",
        },
        {
          id: "c",
          text: "Thực thi đề xuất ngay khi vừa bỏ phiếu xong",
        },
        {
          id: "d",
          text: "Một số ít người quyết định vì quá ít ai đi bỏ phiếu",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 21: ERC20Votes checkpoints balances (chốt số dư theo block) → voting power fixed at proposal snapshot block → mua token sau snapshot không thêm phiếu.",
      source: "/references/blockchain-session-12-slides.pdf#page=21",
    },
    {
      id: "bc-s12-q34",
      prompt: "Snapshot bỏ phiếu off-chain thế nào, và đánh đổi là gì?",
      options: [
        {
          id: "a",
          text: "Bỏ phiếu on-chain qua L2 nên rẻ hơn; nhưng kết quả chỉ có hiệu lực sau challenge window 7 ngày",
        },
        {
          id: "b",
          text: "Ký message miễn phí, đếm off-chain, lưu IPFS; nhưng vẫn cần ai đó thực thi kết quả on-chain",
        },
        {
          id: "c",
          text: "Ghi phiếu vào blob EIP-4844 nên miễn phí; nhưng blob bị xóa sau 18 ngày nên mất kết quả",
        },
        {
          id: "d",
          text: "Dùng ZK proof để giấu phiếu; nhưng proof quá nặng nên chỉ cá voi mới đủ tiền bỏ phiếu",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 22: voting on-chain costs gas → most holders never vote. Snapshot: sign a message (free), tallied off-chain, stored on IPFS; voting power read from a chosen block. Người thực thi: multisig hoặc optimistic execution có cọc khiếu nại (kiểu oSnap). Trade-off: gasless participation ↔ execution trust (ai bấm nút cuối cùng?).",
      source: "/references/blockchain-session-12-slides.pdf#page=22",
    },
    {
      id: "bc-s12-q35",
      prompt: "Vụ Beanstalk (4/2022, khoảng 180 triệu USD) là kiểu tấn công nào?",
      options: [
        {
          id: "a",
          text: "Flash-loan governance: vay siêu đa số, thông qua đề xuất độc hại và rút quỹ trong một giao dịch",
        },
        {
          id: "b",
          text: "Vote buying: thuê phiếu của cá voi trong nhiều tuần rồi rút dần quỹ qua nhiều đề xuất nhỏ",
        },
        {
          id: "c",
          text: "Low turnout capture: chờ lúc ít người bỏ phiếu rồi tự mình đạt quorum trong voting period",
        },
        {
          id: "d",
          text: "Oracle manipulation: bẻ giá spot của pool để thanh lý các khoản vay trong ngân khố DAO",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 23: flash-loan governance, Beanstalk: borrow supermajority (siêu đa số) → pass malicious proposal → drain, in one transaction (no timelock, no checkpoint).",
      source: "/references/blockchain-session-12-slides.pdf#page=23",
    },
    {
      id: "bc-s12-q36",
      prompt: "Low turnout capture (chiếm quyền khi ít người bỏ phiếu) là gì?",
      options: [
        {
          id: "a",
          text: "Mua phiếu rẻ hơn giá trị ngân khố mà đề xuất mở khóa",
        },
        {
          id: "b",
          text: "Vay token bằng flash loan để vượt quorum trong một tx",
        },
        {
          id: "c",
          text: "Cá voi kết hợp sự thờ ơ: kẻ tấn công một mình đủ quorum",
        },
        {
          id: "d",
          text: "Spam đề xuất cho tới khi cử tri mệt mỏi và bỏ không bầu",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 23: low turnout capture: whale + apathy → quorum met by attacker alone. Phòng thủ: checkpointed votes, timelock, quorum, emergency guardian (cũng có chi phí tin cậy riêng).",
      source: "/references/blockchain-session-12-slides.pdf#page=23",
    },
    {
      id: "bc-s12-q37",
      prompt: "Nhóm phòng thủ nào được slide 23 nêu cho tấn công quản trị?",
      options: [
        {
          id: "a",
          text: "Tăng APY staking, airdrop, giảm phí gas khi bỏ phiếu",
        },
        {
          id: "b",
          text: "Phiếu có checkpoint, timelock, quorum, guardian khẩn cấp",
        },
        {
          id: "c",
          text: "Chuyển sang Snapshot, bỏ timelock, giảm quorum xuống 0",
        },
        {
          id: "d",
          text: "Bỏ token quản trị, để team tự quyết định bằng multisig 1/1",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 23: defenses: checkpointed votes, timelock, quorum, emergency guardian (with its own trust cost).",
      source: "/references/blockchain-session-12-slides.pdf#page=23",
    },
    {
      id: "bc-s12-q38",
      prompt: "Trong quadratic voting, mua $n$ phiếu tốn bao nhiêu, và đánh đổi là gì?",
      options: [
        {
          id: "a",
          text: "Chi phí $\\sqrt{n}$; cá voi được giảm giá khi mua nhiều phiếu",
        },
        {
          id: "b",
          text: "Chi phí $n^2$; số đông thắng sự giàu có nhưng cần chống Sybil",
        },
        {
          id: "c",
          text: "Chi phí $2n$; mọi người trả như nhau nên không cần chống Sybil",
        },
        {
          id: "d",
          text: "Chi phí $n$; giống token voting nhưng phiếu bị khóa theo thời gian",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 24: quadratic: cost of $n$ votes = $n^2$, breadth beats wealth (nhiều người ủng hộ thắng một người giàu); catch: needs Sybil resistance (chống một người giả làm nhiều người).",
      source: "/references/blockchain-session-12-slides.pdf#page=24",
    },
    {
      id: "bc-s12-q39",
      prompt: "Ghép đúng cơ chế bỏ phiếu với điểm vướng của nó:",
      options: [
        {
          id: "a",
          text: "Token voting: quyết định chậm; conviction: tài phiệt trị; delegation: cần chống Sybil",
        },
        {
          id: "b",
          text: "Token voting: tài phiệt trị; conviction: quyết định chậm; delegation: cartel đại biểu",
        },
        {
          id: "c",
          text: "Quadratic: cartel đại biểu; conviction: cần chống Sybil; delegation: tài phiệt trị",
        },
        {
          id: "d",
          text: "Delegation: quyết định chậm; quadratic: tài phiệt trị; token voting: cartel đại biểu",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 24: token voting (1 token = 1 vote; plutocracy, tài phiệt trị), quadratic (needs Sybil resistance), conviction (sức phiếu tăng theo thời gian stake; slower decisions), delegation (liquid democracy, chọn chuyên gia, rút lại bất cứ lúc nào; delegate cartels).",
      source: "/references/blockchain-session-12-slides.pdf#page=24",
    },
    {
      id: "bc-s12-q40",
      prompt: "Phê phán của Vitalik về coin voting là gì?",
      options: [
        {
          id: "a",
          text: "Bỏ phiếu bằng coin quá tốn gas nên cần chuyển hết sang Snapshot",
        },
        {
          id: "b",
          text: "Bỏ phiếu bằng coin quá chậm nên cần trao quyền cho một CEO",
        },
        {
          id: "c",
          text: "Bỏ phiếu bằng coin tối ưu tài sản, không tối ưu quyết định đúng",
        },
        {
          id: "d",
          text: "Bỏ phiếu bằng coin quá phi tập trung nên khó đạt được quorum",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 24: Vitalik's critique: coin voting maximizes wealth, not good decisions; nên kết hợp hội đồng, ủy quyền và tín hiệu không dựa trên token.",
      source: "/references/blockchain-session-12-slides.pdf#page=24",
    },
    {
      id: "bc-s12-q41",
      prompt: "Vì sao AI agent cần hạ tầng crypto theo slide 25?",
      options: [
        {
          id: "a",
          text: "Agent không mở được tài khoản ngân hàng; khóa và hợp đồng cho nó quyền giữ tiền có giới hạn lập trình được",
        },
        {
          id: "b",
          text: "Agent phải chứng minh nó là người thật, nên cần một SBT KYC do nhà nước cấp trên một blockchain công khai",
        },
        {
          id: "c",
          text: "Agent phải chứng minh nó là người thật, nên cần một SBT KYC do nhà nước cấp trên blockchain công khai",
        },
        {
          id: "d",
          text: "Agent bị luật cấm dùng thẻ tín dụng, nên chỉ được nhận thanh toán bằng token quản trị của DAO",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 25: agents can't open bank accounts; keys + contracts give them programmable custody with limits. Thêm: machine-to-machine micropayments (thanh toán vi mô máy với máy), chợ mở cho compute/inference, provenance cho nội dung AI, proof-of-humanity. Đây là góc nhiều thổi phồng nhất, mọi tuyên bố cần bằng chứng.",
      source: "/references/blockchain-session-12-slides.pdf#page=25",
    },
    {
      id: "bc-s12-q42",
      prompt: "Mẫu thanh toán x402 (Coinbase, 2025) hoạt động thế nào?",
      options: [
        {
          id: "a",
          text: "Server trả HTTP 402 kèm giá và địa chỉ; agent trả stablecoin trên L2 rồi gửi lại kèm bằng chứng thanh toán",
        },
        {
          id: "b",
          text: "Server trả HTTP 401 yêu cầu đăng nhập; agent tạo tài khoản bằng email rồi nhập thẻ tín dụng để trả",
        },
        {
          id: "c",
          text: "Server trả HTTP 403 cấm truy cập; agent gửi đơn xin quyền tới DAO và chờ đề xuất được thông qua",
        },
        {
          id: "d",
          text: "Server trả HTTP 200 kèm hóa đơn; agent thanh toán cuối tháng bằng chuyển khoản ngân hàng định kỳ",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 26: x402 revives HTTP status 402 Payment Required. 1. agent requests API → 402 + price + payment address; 2. agent pays in stablecoin (on an L2, vài cent hoặc ít hơn) → retries with payment proof; 3. server verifies on-chain → serves. Không tài khoản, không thẻ, không con người.",
      source: "/references/blockchain-session-12-slides.pdf#page=26",
    },
    {
      id: "bc-s12-q43",
      prompt: "x402 kết hợp với account abstraction (Buổi 9) để làm gì cho agent?",
      options: [
        {
          id: "a",
          text: "Session key và hợp đồng giới hạn chi tiêu",
        },
        {
          id: "b",
          text: "Seed phrase dùng chung cho mọi agent",
        },
        {
          id: "c",
          text: "Validator riêng cho từng agent trên L1",
        },
        {
          id: "d",
          text: "Bridge lock–mint riêng cho từng lệnh gọi API",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 26: pairs with account abstraction (Buổi 9): session keys + spending-limit contracts for agents; đồ án #12 (AI agent có ví).",
      source: "/references/blockchain-session-12-slides.pdf#page=26",
    },
    {
      id: "bc-s12-q44",
      prompt: "Theo bảng \"real vs speculative\" ở slide 27, tuyên bố nào còn là suy đoán?",
      options: [
        {
          id: "a",
          text: "\"AI DAO tự quản lý chính nó\"",
        },
        {
          id: "b",
          text: "Thanh toán vi mô stablecoin cho API",
        },
        {
          id: "c",
          text: "Agent wallet có giới hạn chi tiêu",
        },
        {
          id: "d",
          text: "Chợ GPU và inference phi tập trung",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 27: stablecoin micropayments (real, early, có chuẩn x402, khối lượng nhỏ); agent wallets (real, early); decentralized GPU markets (đang chạy, chi phí và hiệu năng so với cloud chưa chứng minh ở quy mô lớn); proof-of-humanity ở quy mô internet (chưa giải được); \"AI DAO managing itself\" (speculative).",
      source: "/references/blockchain-session-12-slides.pdf#page=27",
    },
    {
      id: "bc-s12-q45",
      prompt: "Slide 27 đề xuất phương pháp nào để đánh giá một tuyên bố AI × crypto?",
      options: [
        {
          id: "a",
          text: "Xem token của dự án tăng bao nhiêu trong năm",
        },
        {
          id: "b",
          text: "Đếm số lần dự án được nhắc trên mạng xã hội",
        },
        {
          id: "c",
          text: "Kiểm tra đội ngũ có dùng mô hình AI lớn nhất không",
        },
        {
          id: "d",
          text: "Hỏi xem nó có thu phí nhiều hơn phát thải không",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 27: method: ask \"does it clear fees > emissions?\", cùng phép thử tokenomics như mọi thứ khác.",
      source: "/references/blockchain-session-12-slides.pdf#page=27",
    },
    {
      id: "bc-s12-q46",
      prompt: "Theo slide 29, ghép đúng loại tiện ích của token với nguồn giá trị:",
      options: [
        {
          id: "a",
          text: "Fee/gas: quyền kiểm soát ngân khố (UNI); work: quyền đòi dòng tiền thật (RWA)",
        },
        {
          id: "b",
          text: "Fee/gas: phải trả để dùng chain (ETH); work: stake để bán công việc và nhận phí",
        },
        {
          id: "c",
          text: "Governance: phải trả để dùng chain (ETH); asset-backed: stake để vận hành node mạng",
        },
        {
          id: "d",
          text: "Asset-backed: quyền biểu quyết phí; governance: tài sản thật bảo chứng (USDC)",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 29: governance (kiểm soát phí/ngân khố; UNI), fee/gas (phải trả để dùng chain; ETH, coin L1), work (stake để bán công việc và nhận phí; validator, node DePIN), asset-backed (quyền đòi dòng tiền hoặc tài sản thật; token quỹ RWA, stablecoin).",
      source: "/references/blockchain-session-12-slides.pdf#page=29",
    },
    {
      id: "bc-s12-q47",
      prompt: "Một token không thuộc loại tiện ích nào (governance, fee, work, asset-backed) thì sao?",
      options: [
        {
          id: "a",
          text: "Vẫn có giá trị bền vững nếu đội ngũ có uy tín và cộng đồng lớn",
        },
        {
          id: "b",
          text: "Chỉ còn trông vào \"greater fool\", người mua sau trả giá cao hơn",
        },
        {
          id: "c",
          text: "Được xếp vào loại stablecoin vì giá không gắn với dòng tiền nào",
        },
        {
          id: "d",
          text: "Trở thành RWA vì giá trị đến từ niềm tin của thế giới thực",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 29: a token with none of these = pure \"greater fool\" (chỉ còn kỳ vọng có người mua sau với giá cao hơn).",
      source: "/references/blockchain-session-12-slides.pdf#page=29",
    },
    {
      id: "bc-s12-q48",
      prompt: "Lịch cung của Bitcoin có đặc điểm gì?",
      options: [
        {
          id: "a",
          text: "Không trần, phát hành 2% mỗi năm cho miner; từ 2024 là 6.25 BTC mỗi block mới",
        },
        {
          id: "b",
          text: "Trần 21 triệu, halving mỗi 21,000 block (khoảng 5 tháng); từ 2024 là 12.5 BTC/block",
        },
        {
          id: "c",
          text: "Trần 21 triệu, halving mỗi 210,000 block (khoảng 4 năm); từ 2024 là 3.125 BTC/block",
        },
        {
          id: "d",
          text: "Trần 100 triệu, đốt baseFee theo EIP-1559 nên cung ròng giảm khi mạng bận rộn",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 30: fixed cap: BTC 21M, halving (giảm một nửa phần thưởng) every 210,000 blocks (~4 yrs); 2024 → 3.125 BTC/block. Câu chuyện khan hiếm; dài hạn đặt câu hỏi về security budget (ngân sách trả cho an ninh).",
      source: "/references/blockchain-session-12-slides.pdf#page=30",
    },
    {
      id: "bc-s12-q49",
      prompt: "Vì sao cung ròng của ETH có lúc đi ngang hoặc âm?",
      options: [
        {
          id: "a",
          text: "ETH có trần cung cố định như BTC và halving mỗi 4 năm sau The Merge",
        },
        {
          id: "b",
          text: "Validator bị slash thường xuyên nên lượng ETH bị phạt lớn hơn phần phát hành mới",
        },
        {
          id: "c",
          text: "Ethereum Foundation mua lại ETH bằng doanh thu rồi đốt theo lịch hằng quý",
        },
        {
          id: "d",
          text: "Phát hành PoS nhỏ bị bù trừ bởi baseFee bị đốt theo EIP-1559, tùy hoạt động mạng",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 30: disinflationary + burn: ETH, small PoS issuance (<~1%/yr gross) minus EIP-1559 base-fee burn (Buổi 5) → net supply flat, sometimes negative, activity-dependent. Câu hỏi: ai nhận token mới, cho việc gì?",
      source: "/references/blockchain-session-12-slides.pdf#page=30",
    },
    {
      id: "bc-s12-q50",
      prompt: "Token lạm phát (phát thải liên tục) gây rủi ro gì cho người nắm giữ?",
      options: [
        {
          id: "a",
          text: "Bị pha loãng nếu cầu không tăng theo",
        },
        {
          id: "b",
          text: "Bị khóa token cho tới khi hết vesting",
        },
        {
          id: "c",
          text: "Mất quyền biểu quyết sau mỗi halving",
        },
        {
          id: "d",
          text: "Phải trả thêm phí gas khi chuyển token",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 30: inflationary: ongoing emissions pay validators/farmers, dilution (pha loãng) unless demand grows.",
      source: "/references/blockchain-session-12-slides.pdf#page=30",
    },
    {
      id: "bc-s12-q51",
      prompt: "Ghép đúng mô hình phân phối ban đầu với đánh đổi của nó:",
      options: [
        {
          id: "a",
          text: "Fair launch: insider có nhiều token chờ mở khóa; airdrop: khó gây quỹ phát triển",
        },
        {
          id: "b",
          text: "Fair launch: khó gây quỹ phát triển; airdrop: bị \"lính đánh thuê\" farm rồi bán tháo",
        },
        {
          id: "c",
          text: "VC và team: bị farm rồi bán tháo; fair launch: insider có nhiều token chờ mở khóa dần",
        },
        {
          id: "d",
          text: "Airdrop: khó gây quỹ phát triển; VC và team: không có ai bán trước khi niêm yết",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 31: fair launch (đào/kiếm từ block 0 như BTC; hard to fund development), VC + team allocation (bán 15–40% trước niêm yết; insiders' unlock overhang, lượng token nội bộ chờ mở khóa đè giá), airdrop (miễn phí cho người dùng sớm; farmed & dumped by mercenaries).",
      source: "/references/blockchain-session-12-slides.pdf#page=31",
    },
    {
      id: "bc-s12-q52",
      prompt: "Slide 31 khuyên kiểm tra phân bổ token thế nào?",
      options: [
        {
          id: "a",
          text: "Tin biểu đồ tròn nếu tỷ lệ dành cho cộng đồng trên 30%",
        },
        {
          id: "b",
          text: "Chỉ cần xem tổng cung tối đa ghi trên trang dự án",
        },
        {
          id: "c",
          text: "Chỉ cần xem giá token trong tuần đầu niêm yết",
        },
        {
          id: "d",
          text: "Không tin biểu đồ tròn nếu không có lịch vesting đi kèm",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 31: dự án điển hình: team 15–25%, investors 10–20%, community/emissions 30–50%, treasury 15–25%, liquidity ~5%. Kiểm tra docs \"Token allocation\" + unlock calendars, never trust a pie chart without a vesting schedule.",
      source: "/references/blockchain-session-12-slides.pdf#page=31",
    },
    {
      id: "bc-s12-q53",
      prompt: "Cliff và linear vesting là gì?",
      options: [
        {
          id: "a",
          text: "Cliff: mở khóa toàn bộ ngày niêm yết; linear: phần thưởng staking tăng dần theo thời gian",
        },
        {
          id: "b",
          text: "Cliff: mức giá sàn mà team cam kết giữ; linear: giá token tăng đều theo lịch đã công bố",
        },
        {
          id: "c",
          text: "Cliff: N tháng đầu không mở khóa gì; linear: phần còn lại mở dần mỗi tháng trong 2–4 năm",
        },
        {
          id: "d",
          text: "Cliff: ngày đốt token định kỳ; linear: lượng token bị đốt tăng đều mỗi tháng sau đó",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 32: cliff (\"vách đá\", thời gian chờ): nothing unlocks for N months (team thường 12); linear vesting (mở khóa dần đều): rest unlocks monthly over 2–4 years. Mục đích: giữ team và nhà đầu tư gắn bó, tránh bán tháo ngày đầu.",
      source: "/references/blockchain-session-12-slides.pdf#page=32",
    },
    {
      id: "bc-s12-q54",
      prompt: "Unlock shock (cú sốc mở khóa) là gì?",
      options: [
        {
          id: "a",
          text: "Ngày hết cliff lớn làm cung đổ ra theo lịch, và thị trường thường bán trước",
        },
        {
          id: "b",
          text: "Ngày token bị đốt hàng loạt làm giá tăng vọt, và thị trường đã mua vào trước đó",
        },
        {
          id: "c",
          text: "Ngày DAO bỏ phiếu đổi lịch vesting, làm mọi token khóa bị hủy bỏ",
        },
        {
          id: "d",
          text: "Ngày sàn hủy niêm yết token, làm người nắm giữ không bán được nữa",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 32: unlock shock: big cliff dates = scheduled supply floods, markets front-run them (bán trước sự kiện).",
      source: "/references/blockchain-session-12-slides.pdf#page=32",
    },
    {
      id: "bc-s12-q55",
      prompt: "Dấu hiệu nào slide 32 coi là cờ đỏ trong vesting?",
      options: [
        {
          id: "a",
          text: "Cliff 12 tháng; cộng đồng nhiều hơn team; lịch vesting được khóa trong hợp đồng",
        },
        {
          id: "b",
          text: "Vesting 4 năm; treasury 20%; lịch mở khóa công bố công khai trên docs",
        },
        {
          id: "c",
          text: "Có airdrop; có thanh khoản 5% ngày đầu; có đốt phí theo mức sử dụng",
        },
        {
          id: "d",
          text: "Cliff dưới 6 tháng; team nhiều hơn cộng đồng; team tự sửa được lịch vesting",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 32: red flags: cliff < 6 months, team% > community%, \"vesting\" revocable by the team itself.",
      source: "/references/blockchain-session-12-slides.pdf#page=32",
    },
    {
      id: "bc-s12-q56",
      prompt: "Theo sơ đồ sinks & faucets, cung lưu hành thay đổi thế nào?",
      options: [
        {
          id: "a",
          text: "Tăng theo sink (đốt phí, khóa, tiêu dùng) và giảm theo faucet (phát hành, mở khóa, airdrop)",
        },
        {
          id: "b",
          text: "Chỉ tăng khi giá token tăng, và chỉ giảm khi giá token giảm xuống dưới giá niêm yết",
        },
        {
          id: "c",
          text: "Tăng theo faucet (phát hành, mở khóa, airdrop) và giảm theo sink (đốt phí, khóa, tiêu dùng)",
        },
        {
          id: "d",
          text: "Không đổi sau ngày niêm yết, vì mọi token đã được mint đầy đủ vào lúc TGE",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 33 (sơ đồ) và tài liệu tổng hợp: faucet (phát hành, mở khóa vesting, airdrop) làm tăng lượng token lưu hành; sink (đốt phí, khóa/stake, tiêu token cho tiện ích) làm giảm. Ví dụ: phát hành 10 triệu, đốt 2 triệu thì tăng ròng 8 triệu. Đốt khác khóa: đốt làm giảm cung tồn tại, khóa chỉ hạn chế giao dịch tạm thời.",
      source: "/references/blockchain-session-12-slides.pdf#page=33",
    },
    {
      id: "bc-s12-q57",
      prompt: "Theo slide 34, đường nào đưa thành công của giao thức về giá trị token?",
      options: [
        {
          id: "a",
          text: "Tăng FDV, giảm cung lưu hành, niêm yết thêm trên nhiều sàn",
        },
        {
          id: "b",
          text: "Tăng FDV, giảm cung lưu hành, niêm yết thêm nhiều sàn",
        },
        {
          id: "c",
          text: "Đốt phí, chia phí cho người stake, veTokenomics, mua lại",
        },
        {
          id: "d",
          text: "Đổi tên token, tăng marketing, tặng NFT cho người giữ",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 34: value accrual (tích lũy giá trị về token): fee burn (cung co lại theo mức sử dụng), fee share/staking (chia phí thật), veTokenomics (Curve), buyback (mua lại) về treasury; mô hình giống cổ tức thường chạm vùng chứng khoán (Buổi 13). No value path + high emissions = decaying token.",
      source: "/references/blockchain-session-12-slides.pdf#page=34",
    },
    {
      id: "bc-s12-q58",
      prompt: "veTokenomics của Curve hoạt động thế nào?",
      options: [
        {
          id: "a",
          text: "Đốt CRV để mint veCRV theo tỷ lệ 1:1, rồi veCRV được chuyển nhượng tự do trên mọi sàn giao dịch phi tập trung",
        },
        {
          id: "b",
          text: "Stake CRV trong 7 ngày để nhận một phần phí swap, sau đó CRV tự mở khóa mà không có quyền biểu quyết nào",
        },
        {
          id: "c",
          text: "Gửi CRV vào vault ERC-4626 để nhận share sinh lợi, giá trị share tăng theo lãi vay của Aave và Compound",
        },
        {
          id: "d",
          text: "Khóa CRV tới 4 năm lấy veCRV: thưởng tăng thêm và quyền điều hướng phần thưởng (gauge), nên giao thức \"hối lộ\" phiếu",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 34: veTokenomics (Curve): lock CRV up to 4 years → veCRV = boosted rewards + control over reward routing (\"gauges\", nơi quyết định pool nào nhận thưởng) → protocols bribe veCRV voters.",
      source: "/references/blockchain-session-12-slides.pdf#page=34",
    },
    {
      id: "bc-s12-q59",
      prompt: "Mercenary liquidity (thanh khoản đánh thuê) là gì?",
      options: [
        {
          id: "a",
          text: "APY cao hút vốn, phát thải giảm thì vốn rút đi qua đêm; thanh khoản thuê, không sở hữu",
        },
        {
          id: "b",
          text: "Thanh khoản do team bơm vào ngày niêm yết, khóa vĩnh viễn để chống rug pull",
        },
        {
          id: "c",
          text: "Thanh khoản của cá voi dùng để bẻ giá pool, rồi rút đi ngay sau một giao dịch flash loan",
        },
        {
          id: "d",
          text: "Thanh khoản do bot MEV cung cấp, chỉ tồn tại trong một block rồi biến mất",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 35: mercenary liquidity: high APY attracts capital → emissions drop → capital leaves overnight, liquidity you rent, not own.",
      source: "/references/blockchain-session-12-slides.pdf#page=35",
    },
    {
      id: "bc-s12-q60",
      prompt: "Reflexivity (vòng phản xạ) trong token model là gì?",
      options: [
        {
          id: "a",
          text: "Giá token tăng làm phí gas tăng, dẫn tới người dùng rời mạng và TVL giảm theo",
        },
        {
          id: "b",
          text: "Giá token giảm làm APY tính bằng USD giảm, dẫn tới bán thêm và vòng xoáy tử thần",
        },
        {
          id: "c",
          text: "APY tăng làm cung token giảm, dẫn tới giá tăng và thu hút thêm nhiều người gửi tiền",
        },
        {
          id: "d",
          text: "Lạm phát tăng làm quorum tăng, dẫn tới DAO không thông qua được đề xuất nào",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 35: reflexivity: token price ↓ → APY (in USD) ↓ → more selling → death spiral (Axie SLP; Terra, Buổi 10). Các kiểu chết khác: ponzi loop (thưởng bằng chính token mà giá phụ thuộc người mua mới; nhiều thiết kế \"(3,3)\" năm 2021 sập trên 90%), governance capture.",
      source: "/references/blockchain-session-12-slides.pdf#page=35",
    },
    {
      id: "bc-s12-q61",
      prompt: "Market cap và FDV được tính thế nào?",
      options: [
        {
          id: "a",
          text: "$MC = \\text{giá} \\times \\text{cung tối đa}$; $FDV = \\text{giá} \\times \\text{cung lưu hành}$",
        },
        {
          id: "b",
          text: "$MC = \\text{TVL} \\times \\text{giá}$; $FDV = \\text{TVL} / \\text{cung tối đa}$",
        },
        {
          id: "c",
          text: "$MC = \\text{phí} \\times 12$; $FDV = \\text{phí} \\times \\text{cung tối đa}$",
        },
        {
          id: "d",
          text: "$MC = \\text{giá} \\times \\text{cung lưu hành}$; $FDV = \\text{giá} \\times \\text{cung tối đa}$",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 36: market cap = price × circulating supply (bẫy: \"low cap\" với float rất nhỏ); FDV (fully diluted valuation, định giá pha loãng hoàn toàn) = price × max supply (bẫy: bỏ qua thời điểm cung xuất hiện).",
      source: "/references/blockchain-session-12-slides.pdf#page=36",
    },
    {
      id: "bc-s12-q62",
      prompt: "Token giá 2 USD, cung lưu hành 10 triệu, cung tối đa 100 triệu. MC, FDV và FDV/MC là bao nhiêu?",
      options: [
        {
          id: "a",
          text: "$MC = 200$ triệu USD, $FDV = 20$ triệu USD, $FDV/MC = 0.1\\times$",
        },
        {
          id: "b",
          text: "$MC = 20$ triệu USD, $FDV = 200$ triệu USD, $FDV/MC = 10\\times$",
        },
        {
          id: "c",
          text: "$MC = 20$ triệu USD, $FDV = 200$ triệu USD, $FDV/MC = 0.1\\times$",
        },
        {
          id: "d",
          text: "$MC = 10$ triệu USD, $FDV = 100$ triệu USD, $FDV/MC = 2\\times$",
        },
      ],
      correctOptionId: "b",
      explanation: "$MC = 2 \\times 10\\text{M} = 20\\text{M}$; $FDV = 2 \\times 100\\text{M} = 200\\text{M}$; $FDV/MC = 10\\times$. Slide 36: FDV/MC trên 5–10× là áp lực pha loãng nặng phía trước (câu 40 trong tài liệu tổng hợp).",
      source: "/references/blockchain-session-12-slides.pdf#page=36",
    },
    {
      id: "bc-s12-q63",
      prompt: "Staking APY 40% nhưng lạm phát cung lưu hành 60%. Người stake đang thế nào?",
      options: [
        {
          id: "a",
          text: "Tăng tỷ trọng sở hữu, vì APY dương nên luôn có lời",
        },
        {
          id: "b",
          text: "Mất tỷ trọng sở hữu, vì cung tăng nhanh hơn phần thưởng",
        },
        {
          id: "c",
          text: "Giữ nguyên tỷ trọng, vì APY và lạm phát triệt tiêu nhau",
        },
        {
          id: "d",
          text: "Không bị ảnh hưởng, vì lạm phát chỉ tác động người không stake",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 36: if staking APY 40% but inflation 60%, you are LOSING share. Mô hình đơn giản: $1.4 / 1.6 = 0.875$, tỷ trọng giảm khoảng 12.5% (không tự động là lỗ 12.5% theo USD vì giá còn biến động).",
      source: "/references/blockchain-session-12-slides.pdf#page=36",
    },
    {
      id: "bc-s12-q64",
      prompt: "Chỉ số fees vs emissions âm nói lên điều gì?",
      options: [
        {
          id: "a",
          text: "Giao thức đang có lãi thật từ phí của người dùng",
        },
        {
          id: "b",
          text: "Giao thức đang trả tiền để giữ người dùng ở lại",
        },
        {
          id: "c",
          text: "Giao thức đang đốt nhiều token hơn số phát hành",
        },
        {
          id: "d",
          text: "Giao thức đang giảm FDV/MC nhanh hơn dự kiến",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 36: fees vs emissions (doanh thu thật so với phần thưởng in thêm); negative = paying users to stay. Ví dụ tài liệu tổng hợp: phí 20,000 USD/tháng, phát thải 100,000 USD/tháng, phát thải gấp 5 lần doanh thu. Nguồn số liệu: DefiLlama, Token Terminal, lịch unlock.",
      source: "/references/blockchain-session-12-slides.pdf#page=36",
    },
    {
      id: "bc-s12-q65",
      prompt: "Token LEARN: cung tối đa 1 tỷ, giá niêm yết 0.10 USD, lưu hành ngày TGE 70 triệu. FDV/MC lúc TGE là bao nhiêu?",
      options: [
        {
          id: "a",
          text: "$7\\text{M} / 100\\text{M} \\approx 0.07\\times$",
        },
        {
          id: "b",
          text: "$70\\text{M} / 1\\text{B} \\approx 7\\times$",
        },
        {
          id: "c",
          text: "$100\\text{M} / 70\\text{M} \\approx 1.4\\times$",
        },
        {
          id: "d",
          text: "$100\\text{M} / 7\\text{M} \\approx 14.3\\times$",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 37–38: lưu hành TGE (token generation event, ngày phát hành) = 50M (thanh khoản + airdrop) + 20M (treasury) = 70M; $MC = 0.10 \\times 70\\text{M} = 7\\text{M}$ USD; $FDV = 0.10 \\times 1\\text{B} = 100\\text{M}$ USD; $FDV/MC = 14.3\\times$: giá đứng yên thì holder bị pha loãng khoảng 14 lần trong 4 năm.",
      source: "/references/blockchain-session-12-slides.pdf#page=38",
    },
    {
      id: "bc-s12-q66",
      prompt: "Vì sao năm đầu của LEARN có lạm phát ròng khoảng +249%?",
      options: [
        {
          id: "a",
          text: "Đốt 250 triệu trong khi mở khóa chỉ 8 triệu, nên cung giảm nhưng giá vẫn sụp",
        },
        {
          id: "b",
          text: "Mở khóa 250 triệu trong khi đốt chỉ 8 triệu, nên đốt không đuổi kịp phát thải",
        },
        {
          id: "c",
          text: "Team mở khóa toàn bộ 200 triệu ngày đầu vì không có cliff trong lịch vesting",
        },
        {
          id: "d",
          text: "Giá token tăng 249% nên phần thưởng staking được mint thêm theo đúng tỷ lệ đó",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 38: tháng 7 hết cliff của investor (+6.25M/tháng), tháng 13 hết cliff của team (+5.6M/tháng); year-1 unlocks 250M vs burn 8M → burn cannot keep up (net inflation +249%).",
      source: "/references/blockchain-session-12-slides.pdf#page=38",
    },
    {
      id: "bc-s12-q67",
      prompt: "Worksheet Q1: vì sao FDV/MC của LEARN giảm từ 14.29× xuống khoảng 1.1× dù giá không đổi?",
      options: [
        {
          id: "a",
          text: "Cung lưu hành tăng dần về gần cung tối đa, nên MC tiến tới FDV",
        },
        {
          id: "b",
          text: "Cung tối đa bị đốt dần, nên FDV giảm xuống bằng với MC",
        },
        {
          id: "c",
          text: "Giá niêm yết được điều chỉnh mỗi tháng theo tỷ lệ mở khóa",
        },
        {
          id: "d",
          text: "Team mua lại token mỗi tháng nên MC tăng nhanh hơn hẳn FDV",
        },
      ],
      correctOptionId: "a",
      explanation: "Worksheet Q1: FDV/MC cao lúc niêm yết cho người mua biết phần lớn cung còn chưa ra thị trường (áp lực pha loãng). Khi vesting mở khóa, cung lưu hành tăng (70M lên khoảng 885M ở tháng 48) nên tỷ số giảm dù giá đứng yên.",
      source: "/references/blockchain-session-12-worksheet.pdf#page=3",
    },
    {
      id: "bc-s12-q68",
      prompt: "Kết quả simulator LEARN cho thấy gì về sink đốt 0.5% mỗi tháng?",
      options: [
        {
          id: "a",
          text: "Đủ bù phát thải ngay từ năm đầu, nên cung lưu hành gần như đi ngang suốt 4 năm",
        },
        {
          id: "b",
          text: "Đốt nhiều hơn mở khóa từ tháng 12, nên cung lưu hành giảm dần về 0 ở tháng 48",
        },
        {
          id: "c",
          text: "Chỉ có tác dụng khi cung đã lớn: 4 năm đốt khoảng 115 triệu so với 1 tỷ được mở khóa",
        },
        {
          id: "d",
          text: "Không ảnh hưởng gì, vì tỷ lệ đốt tính trên cung tối đa chứ không tính trên cung lưu hành",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 41: emissions dominate early (inflation +249% in year 1), the 0.5%/mo burn only bites once the base is large (115M burned over 4 yrs vs 1B unlocked). Năm 4 còn +23%/năm. Worksheet Q3 hỏi phí phải lớn thế nào thì buy-and-burn mới bù được phát thải.",
      source: "/references/blockchain-session-12-slides.pdf#page=41",
    },
    {
      id: "bc-s12-q69",
      prompt: "Danh mục cờ đỏ (red-flag checklist) cho token gồm những gì?",
      options: [
        {
          id: "a",
          text: "FDV/MC trên 10× với cliff dưới 12 tháng; nội bộ nhiều hơn cộng đồng; APY từ phát thải; quyền mint; \"lợi nhuận bảo đảm\"",
        },
        {
          id: "b",
          text: "Có whitepaper; có audit bảo mật; có thanh khoản trên DEX; có lịch vesting 4 năm; có DAO bỏ phiếu cho mọi thay đổi tham số",
        },
        {
          id: "c",
          text: "FDV/MC dưới 2×; cộng đồng nhiều hơn team; APY từ phí thật; cung có trần cố định; mã nguồn hợp đồng công khai",
        },
        {
          id: "d",
          text: "Token mới niêm yết; giá giảm trong tuần đầu; ít người theo dõi; chưa lên sàn lớn; chưa có mặt trên DefiLlama",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 39: 1. FDV/MC > 10× with < 12-mo cliffs; 2. team + investors > community; 3. APY paid from emissions, not fees; 4. mint authority / upgradable supply (Buổi 8: đọc hợp đồng); 5. \"guaranteed returns\" (câu 30 giữa kỳ: mẫu ponzi/rug).",
      source: "/references/blockchain-session-12-slides.pdf#page=39",
    },
    {
      id: "bc-s12-q70",
      prompt: "Worksheet Q4: vì sao cung lưu hành trên DefiLlama khác totalSupply() đọc on-chain?",
      options: [
        {
          id: "a",
          text: "Tracker cộng thêm token sẽ mint trong tương lai, vì totalSupply chỉ đếm token đã chuyển nhượng",
        },
        {
          id: "b",
          text: "Tracker dùng giá USD thay số lượng token, nên hai con số luôn lệch nhau theo biến động giá",
        },
        {
          id: "c",
          text: "Tracker chỉ đếm token trên L2, còn totalSupply đếm cả token trên L1 lẫn các sidechain",
        },
        {
          id: "d",
          text: "Tracker trừ token ở địa chỉ đốt và ví lưu ký hoặc bị khóa; tính chúng sẽ thổi phồng market cap",
        },
      ],
      correctOptionId: "d",
      explanation: "Worksheet Lab 12.2: đọc totalSupply() (selector 0x18160ddd) và balanceOf() (0x70a08231) của USDC, trừ địa chỉ burn và một ví lưu ký (ví nóng sàn) để ước lượng circulating. Token bị đốt hoặc nằm trong ví lưu ký, quỹ khóa không lưu thông thật nên đếm vào sẽ làm market cap cao giả.",
      source: "/references/blockchain-session-12-worksheet.pdf#page=4",
    },
    {
      id: "bc-s12-q71",
      prompt: "Worksheet Lab 12.3: dấu hiệu nào trong bảng MOONX khớp trực tiếp mẫu ponzi/rug của câu 30 giữa kỳ?",
      options: [
        {
          id: "a",
          text: "Thanh khoản 15% được mở khóa toàn bộ ngay tại thời điểm niêm yết TGE",
        },
        {
          id: "b",
          text: "Nhà đầu tư tư nhân nắm 27% cung, mở khóa tuyến tính trong 3 tháng đầu",
        },
        {
          id: "c",
          text: "Hàm mint() chỉ owner gọi được kèm lời hứa \"lợi nhuận 2%/ngày bảo đảm\"",
        },
        {
          id: "d",
          text: "Mục \"cộng đồng\" chỉ chiếm 20% cung và được phát qua thưởng staking",
        },
      ],
      correctOptionId: "c",
      explanation: "Worksheet Q5–Q6: MOONX có team 38% cliff 1 tháng, investor 27% không cliff, APY \"tới 900%\" trả bằng token mint mới, không có phí, owner-only mint() với cung không trần, \"guaranteed 2% daily returns\". Mẫu câu 30: lợi nhuận bảo đảm + quyền mint ẩn; kiểm tra on-chain: đọc hợp đồng xem ai có quyền mint (Buổi 8).",
      source: "/references/blockchain-session-12-worksheet.pdf#page=4",
    },
    {
      id: "bc-s12-q72",
      prompt: "Seminar ở Buổi 12 được chấm thế nào?",
      options: [
        {
          id: "a",
          text: "Phần B giữa kỳ, 40% điểm giữa kỳ; 15 phút trình bày + 5 phút hỏi đáp, quá 16 phút bị cắt",
        },
        {
          id: "b",
          text: "Phần A cuối kỳ, 60% điểm cuối kỳ; 30 phút trình bày tự do, không giới hạn thời gian hỏi đáp",
        },
        {
          id: "c",
          text: "Không tính điểm; mỗi nhóm có 10 phút, chỉ trưởng nhóm cần trình bày trước cả lớp",
        },
        {
          id: "d",
          text: "Phần B giữa kỳ, 10% điểm giữa kỳ; mỗi nhóm chỉ cần nộp slide, không cần trình bày demo",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 42: Part B of midterm, 40% of your midterm grade; 15' talk + 5' Q&A, hard cut at 16' (−0.5 for overtime). Rubric: depth 3.0, sources 2.0, demo 2.0, delivery 1.5, Q&A 1.5; mọi thành viên đều nói, trích 3 nguồn sơ cấp.",
      source: "/references/blockchain-session-12-slides.pdf#page=42",
    },
  ],
};
