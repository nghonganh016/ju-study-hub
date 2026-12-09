import type { Chapter } from "@/types/quiz";

// Câu hỏi bám Session13-slides.pdf và worksheet Lab 13 của môn Blockchain Technology and Cryptocurrency (TS. Nguyễn Trung Thành), tạo ngày 09/12/2026; không có tài liệu ôn tập riêng của giảng viên cho Buổi 13. Nội dung pháp lý ghi theo slide (đầu 2026), không phải tư vấn pháp lý.
// `source` mở public/references/blockchain-session-13-slides.pdf hoặc blockchain-session-13-worksheet.pdf đúng trang (số slide trùng số trang PDF).

export const session13: Chapter = {
  id: "session-13",
  title: "Session 13: Pháp lý, doanh nghiệp và đổi mới có trách nhiệm",
  description: "64 câu ôn tập Session 13 và Lab 13: vì sao người xây phải quan tâm pháp lý, ba tư thế quản lý, Mỹ (GENIUS Act, Howey test), MiCA của EU, châu Á và vùng Vịnh, khung pháp lý Việt Nam 2025–2026 (Luật 71/2025, Nghị quyết 05/2025), AML/KYC và Travel Rule, phân tích on-chain, Tornado Cash, thuế, CBDC và stablecoin, chain doanh nghiệp, khi nào không dùng blockchain, các mẫu lừa đảo, trách nhiệm người xây và công bố có trách nhiệm.",
  revision: 1,
  questions: [
    {
      id: "bc-s13-q01",
      prompt: "Theo slide 7, nhà quản lý lo ngại bốn nhóm vấn đề nào khi nhìn vào crypto?",
      options: [
        {
          id: "a",
          text: "Tốc độ block, phí gas, kích thước state, độ trễ mạng lưới",
        },
        {
          id: "b",
          text: "Bảo vệ người dùng, AML/CFT, toàn vẹn thị trường, thu thuế",
        },
        {
          id: "c",
          text: "Giá token, số ví mới, TVL của DeFi, số lượng NFT phát hành",
        },
        {
          id: "d",
          text: "Bản quyền mã nguồn, nhãn hiệu, tên miền, quyền riêng tư dev",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 7: consumer protection (ví dụ FTX sụp 2022, khoảng 8 tỷ USD tiền khách), AML/CFT (anti-money laundering / countering the financing of terrorism, chống rửa tiền và tài trợ khủng bố: mixer, địa chỉ bị cấm vận), market integrity (toàn vẹn thị trường: wash trading, pump & dump), tax collection (lãi không khai).",
      source: "/references/blockchain-session-13-slides.pdf#page=7",
    },
    {
      id: "bc-s13-q02",
      prompt: "Thông điệp chính slide 7 gửi tới người xây DApp là gì?",
      options: [
        {
          id: "a",
          text: "DApp chạy trên chain công khai nên nằm ngoài mọi luật lệ",
        },
        {
          id: "b",
          text: "Chỉ sàn tập trung mới chịu luật, người viết code thì không",
        },
        {
          id: "c",
          text: "Luật chỉ áp dụng khi DApp có trụ sở ở một quốc gia cụ thể",
        },
        {
          id: "d",
          text: "Trong mắt pháp luật, DApp của bạn là một dịch vụ tài chính",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 7: your DApp = a financial service in the eyes of the law.",
      source: "/references/blockchain-session-13-slides.pdf#page=7",
    },
    {
      id: "bc-s13-q03",
      prompt: "Căng thẳng cốt lõi giữa đổi mới và quản lý được slide 8 mô tả thế nào?",
      options: [
        {
          id: "a",
          text: "Đổi mới cần giấy phép đối lập với phí gas thấp; quá chặt thì phí tăng, quá lỏng thì mạng bị spam giao dịch rác",
        },
        {
          id: "b",
          text: "Đổi mới không cần xin phép đối lập với bảo vệ người dùng; quá chặt thì đổi mới bỏ đi, quá lỏng thì lừa đảo nở rộ",
        },
        {
          id: "c",
          text: "Chain công khai đối lập với chain riêng; quá chặt thì mất tính phi tập trung, quá lỏng thì validator bị tấn công 51%",
        },
        {
          id: "d",
          text: "Token quản trị đối lập với stablecoin; quá chặt thì DAO tê liệt, quá lỏng thì peg của stablecoin bị mất",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 8: permissionless innovation vs protection (quy định ra đời vì đã có người bị hại: Mt. Gox → Nhật cấp phép; FTX → quy tắc lưu ký). Too strict → innovation moves elsewhere; too loose → scams flourish. Mỗi nước chọn một điểm trên trục này.",
      source: "/references/blockchain-session-13-slides.pdf#page=8",
    },
    {
      id: "bc-s13-q04",
      prompt: "Ba câu hỏi mọi khu vực pháp lý phải trả lời theo slide 9 là gì?",
      options: [
        {
          id: "a",
          text: "Chain nào được dùng; token nào được niêm yết; ai được chạy node xác thực",
        },
        {
          id: "b",
          text: "Phí gas bao nhiêu; ai trả thưởng block; khi nào thì hard fork bắt buộc",
        },
        {
          id: "c",
          text: "Ai được kinh doanh (cấp phép); chống rửa tiền thế nào; bảo vệ người dùng ra sao",
        },
        {
          id: "d",
          text: "Ai viết code; code đã được audit chưa; mã nguồn có được công khai trên GitHub hay không",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 9: 1. who may operate? (licensing); 2. how to stop laundering? (AML/CFT, Travel Rule); 3. how to protect users? (disclosure, custody, marketing).",
      source: "/references/blockchain-session-13-slides.pdf#page=9",
    },
    {
      id: "bc-s13-q05",
      prompt: "Ghép đúng tư thế pháp lý với khu vực theo slide 9:",
      options: [
        {
          id: "a",
          text: "Đón nhận và quản lý: EU, SG, HK, JP, UAE; đang làm rõ: Mỹ; hạn chế: Trung Quốc đại lục",
        },
        {
          id: "b",
          text: "Đón nhận và quản lý: Mỹ; đang làm rõ: EU, Singapore, Hong Kong; hạn chế: Nhật Bản và UAE",
        },
        {
          id: "c",
          text: "Đón nhận và quản lý: Trung Quốc đại lục; đang làm rõ: EU; hạn chế: Mỹ và SG",
        },
        {
          id: "d",
          text: "Đón nhận và quản lý: Việt Nam; đang làm rõ: Trung Quốc; hạn chế: EU và HK",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 9: embrace & regulate (EU, SG, HK, JP, UAE), clarifying (US), restrict (China mainland). Việt Nam: newly recognized + pilot (mới công nhận và đang thí điểm). Slide 10 là bản đồ minh họa.",
      source: "/references/blockchain-session-13-slides.pdf#page=9",
    },
    {
      id: "bc-s13-q06",
      prompt: "Bước ngoặt 2024–2025 ở Mỹ gồm những sự kiện nào?",
      options: [
        {
          id: "a",
          text: "SEC cấm mọi ETF crypto (1/2024); GENIUS Act (2025) cấm ngân hàng phát hành stablecoin dùng để thanh toán",
        },
        {
          id: "b",
          text: "SEC duyệt ETF Bitcoin giao ngay (1/2024); GENIUS Act (2025) tạo khung liên bang cho stablecoin thanh toán",
        },
        {
          id: "c",
          text: "Mỹ phát hành CBDC bán lẻ (2024); GENIUS Act (2025) buộc mọi DeFi phải xin giấy phép CASP",
        },
        {
          id: "d",
          text: "CFTC quản lý mọi token (2024); GENIUS Act (2025) công nhận Bitcoin là tiền pháp định liên bang",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 11: Jan 2024 SEC approves spot Bitcoin ETFs; ETH ETFs follow; 2025 chuyển hướng sang quy tắc rõ ràng, thời \"quản lý bằng kiện tụng\" hạ nhiệt; GENIUS Act (2025): licensed issuers, 1:1 high-quality reserves, redemption rights (quyền quy đổi). Luật cấu trúc thị trường (SEC vs CFTC) vẫn đang xử lý.",
      source: "/references/blockchain-session-13-slides.pdf#page=11",
    },
    {
      id: "bc-s13-q07",
      prompt: "Theo slide 11, GENIUS Act yêu cầu gì với nhà phát hành stablecoin thanh toán?",
      options: [
        {
          id: "a",
          text: "Có giấy phép, dự trữ 1:1 chất lượng cao, người giữ có quyền quy đổi",
        },
        {
          id: "b",
          text: "Thế chấp crypto vượt mức 150% và để DAO quản lý toàn bộ dự trữ",
        },
        {
          id: "c",
          text: "Giữ peg bằng thuật toán mint và burn với một token quản trị riêng biệt",
        },
        {
          id: "d",
          text: "Đăng ký với CFTC như hàng hóa và trả lãi cố định cho người giữ",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 11: federal framework for payment stablecoins: licensed issuers, 1:1 high-quality reserves, redemption rights.",
      source: "/references/blockchain-session-13-slides.pdf#page=11",
    },
    {
      id: "bc-s13-q08",
      prompt: "Howey test (1946) xác định một \"investment contract\" (hợp đồng đầu tư) bằng bốn yếu tố nào?",
      options: [
        {
          id: "a",
          text: "Bỏ tiền; có giấy phép; được niêm yết; giá do thị trường tự do quyết định",
        },
        {
          id: "b",
          text: "Có whitepaper; có token; có DAO; có lợi nhuận từ phí giao dịch on-chain",
        },
        {
          id: "c",
          text: "Bỏ tiền; vào dự án chung; kỳ vọng lợi nhuận; từ nỗ lực của người khác",
        },
        {
          id: "d",
          text: "Có đội ngũ; có pháp nhân; có kiểm toán; có cam kết hoàn tiền khi thua lỗ",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 12: investment of money, in a common enterprise, expecting profit, from the efforts of others. Đủ 4 yếu tố → investment contract → thuộc SEC, phải công bố thông tin.",
      source: "/references/blockchain-session-13-slides.pdf#page=12",
    },
    {
      id: "bc-s13-q09",
      prompt: "Token đồ án được bán để gây vốn kèm hứa hẹn lợi nhuận thì bị coi là gì?",
      options: [
        {
          id: "a",
          text: "Hàng hóa như BTC, do CFTC quản lý thay vì SEC",
        },
        {
          id: "b",
          text: "Tiền pháp định số, vì được bán lấy tiền thật",
        },
        {
          id: "c",
          text: "Trông giống chứng khoán ở bất kỳ đâu, không chỉ ở Mỹ",
        },
        {
          id: "d",
          text: "Tài sản ảo không cần công bố thông tin vì chỉ là token utility",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 12: BTC thường được coi là commodity (hàng hóa, CFTC). Your project token sold to fund development with profit promises → looks like a security anywhere, not just the US.",
      source: "/references/blockchain-session-13-slides.pdf#page=12",
    },
    {
      id: "bc-s13-q10",
      prompt: "MiCA là gì?",
      options: [
        {
          id: "a",
          text: "Luật liên bang của Mỹ cho stablecoin thanh toán, có hiệu lực từ năm 2025 sau khi Quốc hội thông qua",
        },
        {
          id: "b",
          text: "Bộ 40 khuyến nghị toàn cầu về chống rửa tiền do FATF ban hành cho mọi quốc gia thành viên",
        },
        {
          id: "c",
          text: "Đạo luật về dịch vụ thanh toán của Singapore, cấp giấy phép DPT cho các sàn giao dịch crypto",
        },
        {
          id: "d",
          text: "Khung pháp lý toàn diện đầu tiên cho crypto của EU, Regulation 2023/1114, áp dụng dần 2024–2025",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 13: Markets in Crypto-Assets, Regulation (EU) 2023/1114, phased in 2024–2025, khung toàn diện đầu tiên.",
      source: "/references/blockchain-session-13-slides.pdf#page=13",
    },
    {
      id: "bc-s13-q11",
      prompt: "Trong MiCA, EMT và ART khác nhau thế nào?",
      options: [
        {
          id: "a",
          text: "EMT gắn rổ tài sản, quy định chặt hơn; ART gắn đúng một tiền pháp định (kiểu USDC, EURC)",
        },
        {
          id: "b",
          text: "EMT là token quản trị của DAO; ART là NFT nghệ thuật được miễn trừ khỏi MiCA",
        },
        {
          id: "c",
          text: "EMT gắn một tiền pháp định (kiểu USDC, EURC); ART gắn rổ tài sản, quy định chặt hơn",
        },
        {
          id: "d",
          text: "EMT là CBDC do ECB phát hành; ART là stablecoin thuật toán như UST đã sụp đổ",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 13: EMT (e-money token, token tiền điện tử) gắn 1 tiền pháp định; ART (asset-referenced token, token tham chiếu tài sản) gắn rổ tài sản, rules stricter.",
      source: "/references/blockchain-session-13-slides.pdf#page=13",
    },
    {
      id: "bc-s13-q12",
      prompt: "\"Passporting\" của giấy phép CASP trong MiCA nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Mỗi nước EU cấp một giấy phép riêng biệt",
        },
        {
          id: "b",
          text: "Người dùng cần hộ chiếu để mở tài khoản",
        },
        {
          id: "c",
          text: "Sàn được hoạt động ở Mỹ nhờ giấy phép EU",
        },
        {
          id: "d",
          text: "Một giấy phép dùng được ở cả 27 nước EU",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 13: CASP (crypto-asset service provider, nhà cung cấp dịch vụ tài sản mã hóa) licensing: one licence, all 27 states (\"passporting\"). Nhà phát hành còn có nghĩa vụ công bố white paper.",
      source: "/references/blockchain-session-13-slides.pdf#page=13",
    },
    {
      id: "bc-s13-q13",
      prompt: "Theo slide 14, phần nào hiện phần lớn nằm ngoài phạm vi MiCA?",
      options: [
        {
          id: "a",
          text: "DeFi phi tập trung thật sự và NFT",
        },
        {
          id: "b",
          text: "Sàn giao dịch và đơn vị lưu ký",
        },
        {
          id: "c",
          text: "Stablecoin gắn một tiền pháp định",
        },
        {
          id: "d",
          text: "Nhà môi giới crypto cho khách lẻ",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 14: exchanges, custodians, brokers = CASPs → licence + capital + governance rules. Truly decentralized DeFi & NFTs: largely out of MiCA scope (for now), under review.",
      source: "/references/blockchain-session-13-slides.pdf#page=14",
    },
    {
      id: "bc-s13-q14",
      prompt: "Ở EU, Travel Rule được áp dụng qua văn bản nào, và yêu cầu gì?",
      options: [
        {
          id: "a",
          text: "Transfer of Funds Regulation 2023/1113: thông tin người gửi và nhận đi kèm mọi chuyển khoản giữa các VASP",
        },
        {
          id: "b",
          text: "MiCA Article 1: mọi giao dịch on-chain phải được đăng ký với ngân hàng trung ương trước khi được xác nhận",
        },
        {
          id: "c",
          text: "GDPR: dữ liệu người gửi phải bị xóa khỏi blockchain sau 30 ngày kể từ khi chuyển khoản thành công",
        },
        {
          id: "d",
          text: "PSD2: ví tự quản phải xin giấy phép trước khi nhận bất kỳ khoản crypto nào từ sàn giao dịch",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 14: Travel Rule via Transfer of Funds Regulation (EU) 2023/1113, info follows every VASP transfer. VASP (virtual asset service provider) là bên cung cấp dịch vụ tài sản ảo, như sàn.",
      source: "/references/blockchain-session-13-slides.pdf#page=14",
    },
    {
      id: "bc-s13-q15",
      prompt: "MiCA đặt nghĩa vụ gì lên nhà phát hành stablecoin?",
      options: [
        {
          id: "a",
          text: "Phải mở mã nguồn và để DAO bỏ phiếu cho mọi lần mint token mới",
        },
        {
          id: "b",
          text: "Phải neo vào euro, không được phát hành stablecoin neo USD ở EU",
        },
        {
          id: "c",
          text: "Chỉ cần công bố white paper, không có nghĩa vụ dự trữ hay báo cáo định kỳ",
        },
        {
          id: "d",
          text: "Dự trữ, quy đổi và báo cáo; token \"trọng yếu\" bị giới hạn chặt hơn",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 14: stablecoin issuers: reserve, redemption & reporting duties; large \"significant\" tokens face stricter caps.",
      source: "/references/blockchain-session-13-slides.pdf#page=14",
    },
    {
      id: "bc-s13-q16",
      prompt: "Ghép đúng cơ quan quản lý châu Á và vùng Vịnh theo slide 15:",
      options: [
        {
          id: "a",
          text: "Singapore: SFC; Hong Kong: MAS; Nhật: VARA; Dubai: FSA",
        },
        {
          id: "b",
          text: "Singapore: FSA; Hong Kong: VARA; Nhật: MAS; Dubai: SFC",
        },
        {
          id: "c",
          text: "Singapore: VARA; Hong Kong: FSA; Nhật: SFC; Dubai: MAS",
        },
        {
          id: "d",
          text: "Singapore: MAS; Hong Kong: SFC; Nhật: FSA; Dubai: VARA",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 15: Singapore MAS (Payment Services Act, giấy phép DPT; khung stablecoin 2023; chặt về quảng bá cho khách lẻ); Hong Kong SFC (giấy phép VASP 2023; Stablecoins Ordinance 2025); Japan FSA (đăng ký sàn từ 2017 sau Mt. Gox); UAE VARA (2022, Dubai).",
      source: "/references/blockchain-session-13-slides.pdf#page=15",
    },
    {
      id: "bc-s13-q17",
      prompt: "Điểm chung trong cách quản lý của châu Á và vùng Vịnh là gì?",
      options: [
        {
          id: "a",
          text: "Cấp phép cho trung gian, không cấp phép cho giao thức",
        },
        {
          id: "b",
          text: "Cấp phép cho giao thức, không cấp phép cho trung gian",
        },
        {
          id: "c",
          text: "Cấm mọi sàn giao dịch, chỉ cho phép ví tự quản",
        },
        {
          id: "d",
          text: "Chỉ quản lý thuế, không quản lý sàn hay lưu ký",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 15: common thread: license the intermediaries, not the protocol.",
      source: "/references/blockchain-session-13-slides.pdf#page=15",
    },
    {
      id: "bc-s13-q18",
      prompt: "Trước 2025, vị thế pháp lý của crypto ở Việt Nam là gì?",
      options: [
        {
          id: "a",
          text: "Là phương tiện thanh toán hợp pháp ngang VND; các sàn nội địa đã được Ngân hàng Nhà nước cấp phép từ năm 2018",
        },
        {
          id: "b",
          text: "Bị cấm sở hữu hoàn toàn; người giữ crypto bị xử phạt hình sự như tội tàng trữ ngoại tệ",
        },
        {
          id: "c",
          text: "Được coi là chứng khoán; mọi giao dịch phải qua công ty chứng khoán có giấy phép của UBCK",
        },
        {
          id: "d",
          text: "Không phải phương tiện thanh toán hợp pháp; sở hữu và giao dịch ở vùng xám; chưa có sàn nội địa được cấp phép",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 16: crypto not a legal means of payment; owning/trading in a legal grey zone; no licensed domestic exchange. Dù vậy VN luôn thuộc nhóm dẫn đầu về mức độ phổ cập tự phát (Chainalysis Global Adoption Index).",
      source: "/references/blockchain-session-13-slides.pdf#page=16",
    },
    {
      id: "bc-s13-q19",
      prompt: "Luật Công nghiệp Công nghệ số 71/2025/QH15 có điểm gì mới về tài sản số?",
      options: [
        {
          id: "a",
          text: "Công nhận crypto là phương tiện thanh toán hợp pháp ngang VND; hiệu lực ngay từ tháng 6/2025",
        },
        {
          id: "b",
          text: "Cấm mọi tài sản mã hóa và yêu cầu người dân bán hết trước ngày 01/01/2026 để tránh bị phạt",
        },
        {
          id: "c",
          text: "Lần đầu công nhận pháp lý tài sản số, gồm tài sản ảo và tài sản mã hóa; hiệu lực 01/01/2026",
        },
        {
          id: "d",
          text: "Xếp mọi token vào loại chứng khoán và giao toàn bộ việc quản lý cho Ủy ban Chứng khoán",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 17: Law 71/2025/QH15, thông qua 6/2025, hiệu lực 01/01/2026: first law to legally recognize digital assets (tài sản số), including virtual assets (tài sản ảo) and crypto assets (tài sản mã hóa, dùng mật mã/DLT để xác thực và chuyển giao). Quyền sở hữu được bảo hộ theo dân luật; Chính phủ quy định chi tiết.",
      source: "/references/blockchain-session-13-slides.pdf#page=17",
    },
    {
      id: "bc-s13-q20",
      prompt: "Theo Luật 71/2025, nhóm nào KHÔNG thuộc phạm vi \"tài sản số\"?",
      options: [
        {
          id: "a",
          text: "Tài sản ảo trong game và các vật phẩm số trên nền tảng trực tuyến",
        },
        {
          id: "b",
          text: "Chứng khoán, tiền pháp định hoặc CBDC, và công cụ tài chính khác",
        },
        {
          id: "c",
          text: "Tài sản mã hóa dùng mật mã hoặc DLT để xác thực và chuyển giao",
        },
        {
          id: "d",
          text: "Token tiện ích do doanh nghiệp Việt Nam phát hành trên blockchain",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 17: excludes securities, fiat/CBDC, other financial instruments.",
      source: "/references/blockchain-session-13-slides.pdf#page=17",
    },
    {
      id: "bc-s13-q21",
      prompt: "Nghị quyết 05/2025/NQ-CP (9/2025) quy định gì?",
      options: [
        {
          id: "a",
          text: "Phát hành CBDC bán lẻ của Ngân hàng Nhà nước trong 5 năm, thay thế dần tiền mặt VND",
        },
        {
          id: "b",
          text: "Cấm quảng cáo crypto 5 năm và giao Bộ Công an giám sát mọi ví crypto của người dân",
        },
        {
          id: "c",
          text: "Thí điểm 5 năm thị trường tài sản mã hóa; nhà cung cấp do Bộ Tài chính cấp phép và giám sát",
        },
        {
          id: "d",
          text: "Cho phép thanh toán bằng crypto tại 5 thành phố, do Ngân hàng Nhà nước cấp phép từng cửa hàng",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 18: Resolution 05/2025/NQ-CP (Sept 2025): a 5-year pilot of a crypto-asset market, providers licensed & supervised by the Ministry of Finance.",
      source: "/references/blockchain-session-13-slides.pdf#page=18",
    },
    {
      id: "bc-s13-q22",
      prompt: "Định hướng thí điểm thị trường tài sản mã hóa ở Việt Nam (theo thông tin được nêu) là gì?",
      options: [
        {
          id: "a",
          text: "Pháp nhân nước ngoài, giao dịch bằng USDT, token không cần tài sản cơ sở",
        },
        {
          id: "b",
          text: "Cá nhân tự vận hành sàn, giao dịch bằng BTC, không cần KYC cho giao dịch dưới 100 triệu",
        },
        {
          id: "c",
          text: "DAO vận hành sàn, giao dịch bằng ETH, KYC chỉ áp dụng cho người nước ngoài",
        },
        {
          id: "d",
          text: "Pháp nhân Việt Nam, giao dịch bằng VND, tài sản cơ sở có thật, KYC/AML đầy đủ",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 18: Vietnam-incorporated operators (TNHH/CP), VND-denominated, real underlying assets (not securities/fiat), full KYC/AML. Đã chắc: công nhận + hướng thí điểm; đang hoàn thiện: chi tiết cấp phép, thuế, quy tắc phát hành. Luật đổi nhanh, cần kiểm chứng văn bản mới nhất.",
      source: "/references/blockchain-session-13-slides.pdf#page=18",
    },
    {
      id: "bc-s13-q23",
      prompt: "Theo bảng slide 19, loại đồ án nào có gánh nặng pháp lý nặng nhất?",
      options: [
        {
          id: "a",
          text: "Giữ tiền người dùng: nghĩa vụ lưu ký và giấy phép",
        },
        {
          id: "b",
          text: "Chỉ đọc dữ liệu chain: hiển thị thông tin công khai",
        },
        {
          id: "c",
          text: "Phát hành token: chỉ cần ghi rõ trong whitepaper",
        },
        {
          id: "d",
          text: "Cho đổi tài sản: chỉ cần hiển thị phí giao dịch",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 19: issues a token → phân loại tài sản, có bán như khoản đầu tư không; holds user funds → custody duty, licensing, hardest path; swaps/trades → quy tắc dịch vụ sàn, KYC; only reads chain data → lightest burden.",
      source: "/references/blockchain-session-13-slides.pdf#page=19",
    },
    {
      id: "bc-s13-q24",
      prompt: "Câu chốt của slide 19 về đồ án trên testnet là gì?",
      options: [
        {
          id: "a",
          text: "Bài tập testnet thì ổn; cùng mã đó với tiền thật là ngành kinh doanh có điều kiện",
        },
        {
          id: "b",
          text: "Bài tập testnet cũng phải xin giấy phép của Bộ Tài chính trước khi nộp cho giảng viên",
        },
        {
          id: "c",
          text: "Code đã chạy được trên testnet thì được phép đưa lên mainnet mà không cần thủ tục",
        },
        {
          id: "d",
          text: "Chỉ cần đồ án không có token thì mọi hoạt động trên mainnet đều nằm ngoài pháp luật",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 19: testnet coursework = fine. The same code with real money = a regulated business.",
      source: "/references/blockchain-session-13-slides.pdf#page=19",
    },
    {
      id: "bc-s13-q25",
      prompt: "Bộ công cụ AML/CFT gồm những gì theo slide 20?",
      options: [
        {
          id: "a",
          text: "Mixer khi rút tiền, ZK proof cho mọi giao dịch, xóa lịch sử giao dịch sau 30 ngày",
        },
        {
          id: "b",
          text: "Audit hợp đồng, bug bounty, timelock cho mọi hàm admin của giao thức",
        },
        {
          id: "c",
          text: "Đốt phí giao dịch, khóa thanh khoản, giới hạn APY ở mức một chữ số",
        },
        {
          id: "d",
          text: "KYC khi mở tài khoản, giám sát giao dịch, báo cáo giao dịch đáng ngờ (STR)",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 20: KYC (verify identity at onboarding: giấy tờ, selfie, danh sách cấm vận), transaction monitoring (gắn cờ mẫu bất thường), STR (suspicious-transaction report, báo cáo giao dịch đáng ngờ cho đơn vị tình báo tài chính).",
      source: "/references/blockchain-session-13-slides.pdf#page=20",
    },
    {
      id: "bc-s13-q26",
      prompt: "FATF là gì, và quốc gia không tuân thủ chịu rủi ro gì?",
      options: [
        {
          id: "a",
          text: "Cơ quan thuế quốc tế thu thuế crypto; nước không tuân thủ bị cấm dùng Bitcoin",
        },
        {
          id: "b",
          text: "Liên minh các sàn crypto lớn; nước không tuân thủ bị rút giấy phép CASP của EU",
        },
        {
          id: "c",
          text: "Quỹ bảo hiểm tiền gửi crypto quốc tế; nước không tuân thủ không được hoàn tiền khi sàn sập",
        },
        {
          id: "d",
          text: "Tổ chức đặt chuẩn AML toàn cầu (40 khuyến nghị); nước không tuân thủ dễ vào danh sách xám",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 20: set globally by FATF (Financial Action Task Force, Lực lượng đặc nhiệm tài chính), 40 Recommendations; non-compliant countries risk grey-listing (danh sách xám, tốn kém cho cả nền kinh tế).",
      source: "/references/blockchain-session-13-slides.pdf#page=20",
    },
    {
      id: "bc-s13-q27",
      prompt: "FATF Travel Rule (khuyến nghị 16) đòi hỏi gì khi chuyển tài sản ảo giữa các VASP?",
      options: [
        {
          id: "a",
          text: "Mọi chuyển khoản phải chờ 7 ngày để cơ quan quản lý kiểm tra",
        },
        {
          id: "b",
          text: "Chuyển khoản phải đi qua mixer để bảo vệ quyền riêng tư của người gửi",
        },
        {
          id: "c",
          text: "Chỉ chuyển được tới ví đã có ENS trùng với tên trên căn cước",
        },
        {
          id: "d",
          text: "Thông tin định danh người gửi và người nhận phải đi kèm chuyển khoản",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 21 (sơ đồ) và slide 14: Travel Rule: info follows every VASP transfer, giống chuyển khoản ngân hàng quốc tế phải kèm thông tin người gửi và người nhận. Worksheet A3 nhắc FATF Rec. 16.",
      source: "/references/blockchain-session-13-slides.pdf#page=21",
    },
    {
      id: "bc-s13-q28",
      prompt: "Vì sao sổ cái công khai được gọi là \"giấc mơ của điều tra viên\"?",
      options: [
        {
          id: "a",
          text: "Mọi ví đều gắn sẵn căn cước công dân, nên điều tra viên chỉ cần tra tên chủ ví trên blockchain",
        },
        {
          id: "b",
          text: "Mọi giao dịch đều bị mã hóa, nên chỉ điều tra viên có khóa chủ mới đọc được nội dung của các chuyển khoản",
        },
        {
          id: "c",
          text: "Mọi sàn đều phải gửi bản sao blockchain riêng cho cảnh sát, nên không giao dịch nào bị bỏ sót",
        },
        {
          id: "d",
          text: "Mọi giao dịch lưu mãi mãi và gom cụm được; công ty phân tích gắn nhãn địa chỉ, chấm rủi ro, truy vết",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 22: public ledger: every tx forever, clusterable (gom cụm). Chainalysis, TRM, Elliptic label addresses (sàn, mixer, ransomware...), score risk, trace stolen funds.",
      source: "/references/blockchain-session-13-slides.pdf#page=22",
    },
    {
      id: "bc-s13-q29",
      prompt: "Theo slide 22, tỷ trọng giao dịch bất hợp pháp trên chain và mặt trái của minh bạch là gì?",
      options: [
        {
          id: "a",
          text: "Khoảng 50% khối lượng; nên mọi nghiên cứu về quyền riêng tư on-chain đều chỉ phục vụ cho tội phạm",
        },
        {
          id: "b",
          text: "Dưới 1% khối lượng (vẫn hàng chục tỷ USD/năm); lịch sử tài chính của bạn cũng công khai",
        },
        {
          id: "c",
          text: "Bằng 0 nhờ KYC; nên không cần công cụ phân tích on-chain cho chain công khai",
        },
        {
          id: "d",
          text: "Trên 90% khối lượng; nên các nước buộc phải cấm hẳn mọi chain công khai",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 22: illicit share: well under 1% (Chainalysis Crypto Crime Report), nhưng tuyệt đối vẫn hàng chục tỷ USD/năm. Flip side: your financial history is public too → nghiên cứu riêng tư (mixer, ZK) cũng có lý do chính đáng.",
      source: "/references/blockchain-session-13-slides.pdf#page=22",
    },
    {
      id: "bc-s13-q30",
      prompt: "Tornado Cash hoạt động thế nào?",
      options: [
        {
          id: "a",
          text: "Đổi token qua nhiều DEX để giá trị cuối cùng khó truy vết",
        },
        {
          id: "b",
          text: "Gửi vào, chờ, rút ra địa chỉ mới; ZK proof cắt liên kết on-chain",
        },
        {
          id: "c",
          text: "Chuyển tiền qua bridge sang một chain riêng tư không có explorer",
        },
        {
          id: "d",
          text: "Gom nhiều ví vào một ví multisig rồi chia lại cho người dùng",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 23: Ethereum mixer (dịch vụ trộn tiền): deposit, wait, withdraw to a fresh address, breaks the on-chain link (ZK proof of deposit). Dùng bởi người cần riêng tư và cả nhóm Lazarus (Triều Tiên) để rửa tiền trộm.",
      source: "/references/blockchain-session-13-slides.pdf#page=23",
    },
    {
      id: "bc-s13-q31",
      prompt: "Điều gì đặc biệt trong lệnh cấm vận Tornado Cash của OFAC năm 2022, và kết cục ra sao?",
      options: [
        {
          id: "a",
          text: "Lần đầu một sàn tập trung bị cấm vận; tòa Mỹ giữ nguyên lệnh và buộc mọi ví phải chặn Tornado Cash vĩnh viễn",
        },
        {
          id: "b",
          text: "Lần đầu một DAO bị phạt tiền; DAO nộp phạt bằng token quản trị và tiếp tục hoạt động như bình thường",
        },
        {
          id: "c",
          text: "Lần đầu chính địa chỉ hợp đồng bị cấm vận; tòa Mỹ phán hợp đồng bất biến không phải \"tài sản\" và gỡ cấm vận 2025",
        },
        {
          id: "d",
          text: "Lần đầu Ethereum bị yêu cầu hard fork; mạng xóa các giao dịch của Tornado Cash khỏi lịch sử block",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 23: 2022 US OFAC sanctions the smart-contract addresses, first time code itself was sanctioned. 2024–25: US court rules immutable contracts aren't sanctionable \"property\"; sanctions lifted 2025. Các vụ truy tố lập trình viên ở Hà Lan và Mỹ vẫn tiếp diễn, kết quả trái chiều.",
      source: "/references/blockchain-session-13-slides.pdf#page=23",
    },
    {
      id: "bc-s13-q32",
      prompt: "Lập luận nào thuộc phía \"code has consequences\" (mã có hậu quả)?",
      options: [
        {
          id: "a",
          text: "Không có tùy chọn tuân thủ cũng là một lựa chọn thiết kế",
        },
        {
          id: "b",
          text: "Quyền riêng tư tài chính là nhu cầu chính đáng của mọi người",
        },
        {
          id: "c",
          text: "Lập trình viên công bố công cụ trung lập, không kiểm soát người dùng",
        },
        {
          id: "d",
          text: "Cấm vận mã nguồn làm nguội lạnh phong trào open-source",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 24: \"code is speech\": riêng tư tài chính chính đáng (lương, quyên góp, an toàn), dev công bố công cụ trung lập, cấm vận mã làm nguội open-source. \"Code has consequences\": nạn nhân thật (hàng tỷ USD bị rửa, gồm tiền cho chương trình vũ khí), design choices matter (no compliance option was a choice), vận hành và thu lợi ≠ chỉ công bố mã.",
      source: "/references/blockchain-session-13-slides.pdf#page=24",
    },
    {
      id: "bc-s13-q33",
      prompt: "Theo nguyên tắc thuế chung (slide 25), hành động nào thường là \"taxable event\" (sự kiện chịu thuế)?",
      options: [
        {
          id: "a",
          text: "Bán ra tiền pháp định, đổi token sang token, hoặc dùng crypto để chi tiêu",
        },
        {
          id: "b",
          text: "Chuyển token giữa hai ví của chính mình mà không đổi sang bất kỳ tài sản nào khác",
        },
        {
          id: "c",
          text: "Giữ token trong ví mà giá tăng gấp đôi nhưng chưa bán hay đổi gì",
        },
        {
          id: "d",
          text: "Tạo ví mới và sao lưu seed phrase lên một thiết bị lưu trữ ngoại tuyến",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 25: disposal (định đoạt tài sản) = taxable event: sell to fiat, swap token→token, spend, sometimes earn. Capital gains (lãi vốn) khác income (thu nhập: staking, đào, airdrop). Tự lưu hồ sơ: ngày, số lượng, cost basis (giá vốn) cho mỗi giao dịch.",
      source: "/references/blockchain-session-13-slides.pdf#page=25",
    },
    {
      id: "bc-s13-q34",
      prompt: "Slide 26 khuyên thói quen gì về thuế crypto ở Việt Nam trong lúc luật chưa chi tiết?",
      options: [
        {
          id: "a",
          text: "Lưu hồ sơ đầy đủ, khai trung thực khi có quy định, không thiết kế sản phẩm để né thuế",
        },
        {
          id: "b",
          text: "Chưa có luật thì không cần lưu hồ sơ, chỉ khai khi cơ quan thuế yêu cầu trực tiếp",
        },
        {
          id: "c",
          text: "Chuyển hết tài sản sang ví ẩn danh để khỏi phải khai báo khi luật thuế chính thức có hiệu lực",
        },
        {
          id: "d",
          text: "Chỉ giao dịch trên sàn nước ngoài vì thuế Việt Nam không áp dụng cho sàn ngoài",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 26: recognition of digital assets (2026) opens the door to taxation; các đề xuất (gồm thuế chuyển nhượng nhỏ như chứng khoán) chưa chốt. Safe habits: keep complete records; declare honestly when rules land; never design products around tax evasion.",
      source: "/references/blockchain-session-13-slides.pdf#page=26",
    },
    {
      id: "bc-s13-q35",
      prompt: "Theo bảng slide 28, ghép đúng bên phát hành và giá trị:",
      options: [
        {
          id: "a",
          text: "CBDC: công ty tư nhân, neo tiền pháp định; stablecoin: ngân hàng trung ương, chính là tiền pháp định",
        },
        {
          id: "b",
          text: "CBDC: ngân hàng trung ương, chính là tiền pháp định; stablecoin: công ty tư nhân, neo tiền pháp định",
        },
        {
          id: "c",
          text: "Crypto: ngân hàng trung ương, giá thả nổi; CBDC: giao thức, neo theo rổ tiền tệ quốc tế",
        },
        {
          id: "d",
          text: "Stablecoin: giao thức, giá thả nổi; crypto: công ty tư nhân, neo theo giá vàng thế giới",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 28: CBDC (central bank digital currency, tiền số ngân hàng trung ương): issuer central bank, = fiat; stablecoin: private company, pegged to fiat; crypto (BTC/ETH): protocol, floating.",
      source: "/references/blockchain-session-13-slides.pdf#page=28",
    },
    {
      id: "bc-s13-q36",
      prompt: "So sánh khả năng chống kiểm duyệt của CBDC, stablecoin và crypto theo slide 28:",
      options: [
        {
          id: "a",
          text: "CBDC: nhà nước kiểm soát toàn phần; stablecoin: issuer đóng băng được; crypto: chống kiểm duyệt",
        },
        {
          id: "b",
          text: "CBDC: chống kiểm duyệt; stablecoin: nhà nước kiểm soát toàn phần; crypto: issuer đóng băng được",
        },
        {
          id: "c",
          text: "CBDC: issuer đóng băng được; stablecoin: chống kiểm duyệt; crypto: nhà nước kiểm soát toàn phần",
        },
        {
          id: "d",
          text: "Cả ba đều chống kiểm duyệt như nhau vì đều chạy trên sổ cái phân tán công khai",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 28: ledger: CBDC permissioned, state-run; stablecoin public chains (mostly); crypto public, permissionless. Censorship: full control / issuer-level / resistant. Privacy: CBDC là lựa chọn chính sách của nhà nước; crypto pseudonymous (bút danh).",
      source: "/references/blockchain-session-13-slides.pdf#page=28",
    },
    {
      id: "bc-s13-q37",
      prompt: "Tình trạng CBDC đầu 2026 theo slide 29, cặp nào đúng?",
      options: [
        {
          id: "a",
          text: "Trung Quốc: cấm CBDC; Mỹ: phát hành đô la số bán lẻ từ năm 2025 cho mọi công dân",
        },
        {
          id: "b",
          text: "Trung Quốc: e-CNY thí điểm bán lẻ lớn nhất; Mỹ: chính sách 2025 cấm phát triển CBDC bán lẻ",
        },
        {
          id: "c",
          text: "EU: euro số đã phát hành năm 2024; Việt Nam: NHNN đã phát hành VND số bán lẻ",
        },
        {
          id: "d",
          text: "Mỹ: e-USD là thí điểm bán lẻ lớn nhất thế giới; EU: cấm hẳn euro số để ưu tiên stablecoin tư nhân",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 29: China e-CNY (largest retail pilot); EU digital euro (preparation phase, no launch date); US 2025 policy prohibits work on a retail CBDC, ưu tiên stablecoin; Vietnam: NHNN đang nghiên cứu, chưa phát hành.",
      source: "/references/blockchain-session-13-slides.pdf#page=29",
    },
    {
      id: "bc-s13-q38",
      prompt: "Cuộc tranh luận thiết kế CBDC là giữa những yếu tố nào?",
      options: [
        {
          id: "a",
          text: "Hiệu quả và phổ cập tài chính, so với giám sát và làm suy yếu ngân hàng thương mại",
        },
        {
          id: "b",
          text: "Phí gas thấp và tốc độ ra block, so với số lượng validator và mức độ phi tập trung của mạng",
        },
        {
          id: "c",
          text: "Lợi suất staking và lạm phát, so với khả năng tương thích EVM và Solidity",
        },
        {
          id: "d",
          text: "Giá token quản trị và TVL, so với số người dùng ví và số giao dịch mỗi ngày",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 29: design fight: efficiency & inclusion vs surveillance & bank disintermediation (làm ngân hàng thương mại mất vai trò trung gian).",
      source: "/references/blockchain-session-13-slides.pdf#page=29",
    },
    {
      id: "bc-s13-q39",
      prompt: "Permissioned (enterprise) blockchain khác chain công khai thế nào?",
      options: [
        {
          id: "a",
          text: "Ai cũng tham gia được, đồng thuận PoW, phí gas trả bằng token riêng do chính doanh nghiệp phát hành",
        },
        {
          id: "b",
          text: "Thành viên ẩn danh, đồng thuận PoS, dữ liệu công khai cho mọi người như Ethereum",
        },
        {
          id: "c",
          text: "Thành viên được mời, đồng thuận BFT như Raft hoặc QBFT, không cần token hay gas, có kênh riêng",
        },
        {
          id: "d",
          text: "Chỉ một công ty chạy node duy nhất, không có đồng thuận, dữ liệu lưu trong một file",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 30: public: anyone joins, PoW/PoS + token incentives, gas fees, public data. Permissioned (chuỗi cấp phép): invited members, BFT voting (Raft/QBFT), no token needed, no gas (tự vận hành node), private channels.",
      source: "/references/blockchain-session-13-slides.pdf#page=30",
    },
    {
      id: "bc-s13-q40",
      prompt: "Vì sao slide 30 nhắc rằng Hyperledger Besu giúp tận dụng kỹ năng của khóa học?",
      options: [
        {
          id: "a",
          text: "Besu là client EVM dùng QBFT, nên kỹ năng Solidity dùng lại được",
        },
        {
          id: "b",
          text: "Besu là ngôn ngữ mới thay Solidity, có cú pháp giống Python",
        },
        {
          id: "c",
          text: "Besu chạy ngôn ngữ Move nên tránh được reentrancy như Aptos và Sui",
        },
        {
          id: "d",
          text: "Besu là ví phần cứng của doanh nghiệp, dùng cho tiền thật",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 30: Hyperledger Fabric (channels, endorsement policies) và Besu (EVM client, QBFT, same Solidity skills!).",
      source: "/references/blockchain-session-13-slides.pdf#page=30",
    },
    {
      id: "bc-s13-q41",
      prompt: "Chuỗi liên minh (consortium chain) phù hợp khi nào?",
      options: [
        {
          id: "a",
          text: "Một tổ chức duy nhất cần ghi toàn bộ dữ liệu nội bộ của mình",
        },
        {
          id: "b",
          text: "Ứng dụng cần thông lượng rất cao và độ trễ còn thấp hơn cả database",
        },
        {
          id: "c",
          text: "Dữ liệu cá nhân lớn cần xóa được theo yêu cầu của người dùng",
        },
        {
          id: "d",
          text: "Nhiều tổ chức không tin nhau hoàn toàn nhưng chung một quy trình",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 31: fits when multiple organizations, mutual distrust, shared process (tài trợ thương mại, thanh toán liên ngân hàng, truy xuất nguồn gốc chuỗi cung ứng).",
      source: "/references/blockchain-session-13-slides.pdf#page=31",
    },
    {
      id: "bc-s13-q42",
      prompt: "TradeLens và we.trade thất bại vì đâu, và bài học là gì?",
      options: [
        {
          id: "a",
          text: "Bị hack do lỗi reentrancy; phần khó là bảo mật của hợp đồng thông minh, không phải quản trị hay động lực",
        },
        {
          id: "b",
          text: "Thiếu bên tham gia và mô hình kinh doanh; phần khó là quản trị và động lực, không phải công nghệ",
        },
        {
          id: "c",
          text: "Phí gas quá cao trên Ethereum; phần khó là mở rộng quy mô, không phải động lực tham gia",
        },
        {
          id: "d",
          text: "Bị cấm vận như Tornado Cash; phần khó là pháp lý quốc tế, không phải mô hình kinh doanh",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 31: TradeLens (Maersk + IBM, vận tải biển) đóng cửa 2023: not enough participants; we.trade (ngân hàng EU) giải thể 2022: no sustainable business model. Lesson: the hard part is governance & incentives, not technology.",
      source: "/references/blockchain-session-13-slides.pdf#page=31",
    },
    {
      id: "bc-s13-q43",
      prompt: "Theo checklist slide 33, dấu hiệu nào cho thấy KHÔNG nên dùng blockchain?",
      options: [
        {
          id: "a",
          text: "Nhiều tổ chức không tin nhau cùng ghi vào một sổ cái chung",
        },
        {
          id: "b",
          text: "Cần một bản ghi mà không ai sửa lén được mà không bị phát hiện",
        },
        {
          id: "c",
          text: "Một tổ chức ghi toàn bộ dữ liệu và đã có bên vận hành đáng tin",
        },
        {
          id: "d",
          text: "Không có bên trung gian nào được tất cả các bên chấp nhận",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 33 (và sơ đồ quyết định slide 32): one organization writes all the data; a trusted operator already exists & everyone accepts it; data is large, private, or must be deletable (GDPR/PDPA); you need high throughput & low latency; \"blockchain\" is mainly for the pitch deck.",
      source: "/references/blockchain-session-13-slides.pdf#page=33",
    },
    {
      id: "bc-s13-q44",
      prompt: "Vì sao dữ liệu phải xóa được theo GDPR hoặc PDPA là lý do cân nhắc không dùng blockchain?",
      options: [
        {
          id: "a",
          text: "Blockchain không lưu được dữ liệu dạng văn bản",
        },
        {
          id: "b",
          text: "Dữ liệu ghi lên chain gần như không xóa được",
        },
        {
          id: "c",
          text: "GDPR cấm mọi công ty châu Âu dùng blockchain",
        },
        {
          id: "d",
          text: "Dữ liệu trên chain bị xóa tự động sau 18 ngày",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 33: data is large, private, or must be deletable (GDPR/PDPA, luật bảo vệ dữ liệu cá nhân EU và các nước). Worksheet C4 hỏi đồ án có ghi gì on-chain không xóa được (vấn đề riêng tư). Lưu ý blob EIP-4844 bị xóa sau ~18 ngày nhưng calldata và state thì không.",
      source: "/references/blockchain-session-13-slides.pdf#page=33",
    },
    {
      id: "bc-s13-q45",
      prompt: "Câu kết của slide 33 là gì?",
      options: [
        {
          id: "a",
          text: "Mọi dự án nên bắt đầu bằng blockchain rồi mới cân nhắc dùng database",
        },
        {
          id: "b",
          text: "Chỉ chain công khai mới bảo đảm dữ liệu không bị ai sửa lén về sau",
        },
        {
          id: "c",
          text: "Một Postgres \"nhàm chán\" kèm audit log có chữ ký là sản phẩm tuyệt vời",
        },
        {
          id: "d",
          text: "Database có chữ ký cũng là một blockchain nên luôn có thể gọi như vậy",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 33: a boring Postgres with signed audit logs is a great product.",
      source: "/references/blockchain-session-13-slides.pdf#page=33",
    },
    {
      id: "bc-s13-q46",
      prompt: "Rug pull là gì, và dấu hiệu on-chain của nó?",
      options: [
        {
          id: "a",
          text: "Team giữ quyền mint hoặc khóa LP rồi rút cạn thanh khoản; dấu hiệu: mint ẩn, LP không khóa, owner dừng được chuyển nhượng",
        },
        {
          id: "b",
          text: "Người lạ làm quen nhiều tuần rồi dụ nạp tiền vào sàn giả; dấu hiệu: rút thử được, sau đó bị đòi \"phí và thuế\"",
        },
        {
          id: "c",
          text: "Trang airdrop giả xin chữ ký approve không giới hạn; dấu hiệu: đồng hồ đếm ngược và tên miền lạ trong tin nhắn",
        },
        {
          id: "d",
          text: "Trả lãi người cũ bằng tiền người mới; dấu hiệu: lợi nhuận cố định mỗi ngày và hoa hồng mỗi khi giới thiệu được bạn bè",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 34: rug pull: team keeps mint authority / LP keys → drains liquidity, token → 0; on-chain red flags: hidden mint, unlocked LP, owner can pause transfers. Ở Việt Nam nhiều vụ \"sàn ảo, đa cấp coin\" đã bị xử lý.",
      source: "/references/blockchain-session-13-slides.pdf#page=34",
    },
    {
      id: "bc-s13-q47",
      prompt: "Vì sao mô hình Ponzi/HYIP \"cam kết X%/ngày\" chắc chắn sụp đổ?",
      options: [
        {
          id: "a",
          text: "Lấy tiền người sau trả người trước; sụp là tất yếu toán học",
        },
        {
          id: "b",
          text: "Phí gas tăng dần cho tới khi không ai trả nổi giao dịch",
        },
        {
          id: "c",
          text: "Cơ quan quản lý luôn phát hiện trong vòng một năm đầu",
        },
        {
          id: "d",
          text: "Giá token tăng quá nhanh nên sàn tự động ngừng mọi giao dịch",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 34: Ponzi/HYIP (high-yield investment program): \"guaranteed X%/day\", old investors paid with new investors' money; collapse is mathematical. Câu 30 giữa kỳ: 3%/ngày + hidden mint = mẫu này.",
      source: "/references/blockchain-session-13-slides.pdf#page=34",
    },
    {
      id: "bc-s13-q48",
      prompt: "\"Pig butchering\" (nuôi lợn làm thịt) diễn ra theo trình tự nào?",
      options: [
        {
          id: "a",
          text: "Gửi DM airdrop → xin chữ ký approve → quét sạch token → xóa trang web ngay trong ngày",
        },
        {
          id: "b",
          text: "Phát hành token → bơm giá trên Telegram → rút thanh khoản LP → token về 0 trong một giờ",
        },
        {
          id: "c",
          text: "Hứa lãi 3%/ngày → trả lãi bằng tiền người mới → tuyển thêm người → sụp đổ khi hết người mới",
        },
        {
          id: "d",
          text: "Làm quen nhiều tuần → giới thiệu sàn giả → cho rút thử nhỏ → đòi \"phí và thuế\" rồi biến mất",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 35: 1. stranger builds a relationship over weeks; 2. introduces a fake \"profitable exchange\"; 3. small withdrawals succeed → victim invests big; 4. withdrawal \"fees & taxes\" demanded, then silence. Quy mô công nghiệp, thường do lao động bị buôn bán ở các khu Đông Nam Á vận hành. No real trading ever happens.",
      source: "/references/blockchain-session-13-slides.pdf#page=35",
    },
    {
      id: "bc-s13-q49",
      prompt: "Approval drainer lừa người dùng thế nào?",
      options: [
        {
          id: "a",
          text: "Gửi token rác vào ví để người dùng tò mò đem bán chúng trên một DEX giả mạo",
        },
        {
          id: "b",
          text: "Đổi địa chỉ hợp đồng gốc trên explorer để mọi giao dịch đi sai chỗ",
        },
        {
          id: "c",
          text: "Trang airdrop hoặc mint giả xin ký approve không giới hạn rồi quét token",
        },
        {
          id: "d",
          text: "Tạo bản sao ví MetaMask trên kho ứng dụng để lấy cắp seed phrase",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 36: fake airdrop/mint site asks wallet to sign → grants unlimited approve → drainer sweeps tokens (đã gặp ở Buổi 1 và Buổi 7, giờ thấy mặt tội phạm). Còn có address poisoning (đầu độc địa chỉ, Buổi 3), DM \"hỗ trợ\" giả, eth_sign blind signing (ký mù).",
      source: "/references/blockchain-session-13-slides.pdf#page=36",
    },
    {
      id: "bc-s13-q50",
      prompt: "Biện pháp phòng thủ nào slide 36 nêu trước phishing và approval drainer?",
      options: [
        {
          id: "a",
          text: "Ký nhanh trước khi hết giờ, giữ approve không giới hạn cho tiện, dùng ví nóng",
        },
        {
          id: "b",
          text: "Đọc kỹ mọi chữ ký, thu hồi approve cũ (revoke.cash), dùng ví cứng cho tiền thật",
        },
        {
          id: "c",
          text: "Chỉ ký giao dịch có đồng hồ đếm ngược, vì đó là dấu hiệu dự án chính thức",
        },
        {
          id: "d",
          text: "Gửi seed phrase cho bộ phận hỗ trợ để họ kiểm tra giúp các approve có rủi ro",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 36: defense: read every signature; revoke stale approvals (revoke.cash); hardware wallet for real funds.",
      source: "/references/blockchain-session-13-slides.pdf#page=36",
    },
    {
      id: "bc-s13-q51",
      prompt: "Danh sách cờ đỏ \"cứu người thân\" ở slide 37 gồm những dấu hiệu nào?",
      options: [
        {
          id: "a",
          text: "Có audit công khai, đội ngũ lộ danh tính, lãi một chữ số từ phí, có bug bounty trên Immunefi",
        },
        {
          id: "b",
          text: "Cam kết lợi nhuận, thúc ép thời hạn, hoa hồng khi tuyển người, phải nộp thêm mới rút được",
        },
        {
          id: "c",
          text: "Có timelock 48 giờ, multisig 3/5, tài liệu đầy đủ, mã hợp đồng đã verify trên explorer",
        },
        {
          id: "d",
          text: "Có lịch vesting 4 năm, cộng đồng nhiều hơn team, cung có trần, thanh khoản LP đã khóa",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 37: 1. guaranteed returns; 2. pressure & deadlines; 3. recruiting others earns you % (pyramid, kim tự tháp); 4. can't withdraw without paying more; 5. anonymous team, no verifiable contract code; 6. only testimonial screenshots as \"proof\".",
      source: "/references/blockchain-session-13-slides.pdf#page=37",
    },
    {
      id: "bc-s13-q52",
      prompt: "Theo slide 38, \"chỉ code thuê\" token cho một HYIP thì sao?",
      options: [
        {
          id: "a",
          text: "Bạn không chịu trách nhiệm vì chỉ nhận tiền công viết mã nguồn",
        },
        {
          id: "b",
          text: "Bạn trở thành một phần của nó; luật Việt Nam xử cả người giúp sức",
        },
        {
          id: "c",
          text: "Bạn chỉ phải trả lại tiền công nếu dự án bị cơ quan chức năng điều tra",
        },
        {
          id: "d",
          text: "Bạn được miễn trách nhiệm nếu mã nguồn được công bố công khai",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 38: don't build the trap: \"just coding\" the token for a HYIP makes you part of it, VN law reaches accomplices too (đồng phạm).",
      source: "/references/blockchain-session-13-slides.pdf#page=38",
    },
    {
      id: "bc-s13-q53",
      prompt: "Slide 38 nêu thiết kế an toàn nào là trách nhiệm của người xây dựng?",
      options: [
        {
          id: "a",
          text: "Hàm mint ẩn để cứu dự án, owner tạm dừng được mọi chuyển nhượng khi giá giảm mạnh",
        },
        {
          id: "b",
          text: "APY cao để hút thanh khoản, cam kết lợi nhuận để giữ chân người dùng mới",
        },
        {
          id: "c",
          text: "Timelock, admin multisig hoặc từ bỏ quyền, tài liệu trung thực, audit trước mainnet",
        },
        {
          id: "d",
          text: "Đội ngũ ẩn danh để an toàn, mã hợp đồng không verify để tránh bị sao chép",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 38: design for safety: timelocks, renounced/multisig admin, honest docs, audits before mainnet. Tell the truth in marketing: \"high APY\" needs a mechanism you can explain.",
      source: "/references/blockchain-session-13-slides.pdf#page=38",
    },
    {
      id: "bc-s13-q54",
      prompt: "Phát hiện lỗ hổng trong một giao thức đang chạy, quy trình responsible disclosure (công bố có trách nhiệm) là gì?",
      options: [
        {
          id: "a",
          text: "Đăng lên mạng xã hội ngay để cảnh báo người dùng, rồi gửi bản sao cho đội ngũ phát triển",
        },
        {
          id: "b",
          text: "Tự khai thác để chứng minh lỗi, rồi trả lại phần lớn số tiền và giữ một phần làm phí",
        },
        {
          id: "c",
          text: "Không khai thác, không đăng; báo kín cho đầu mối bảo mật hoặc bug bounty; công bố sau khi vá",
        },
        {
          id: "d",
          text: "Bán thông tin lỗ hổng cho bên trả giá cao nhất, vì giao thức không có chương trình thưởng nào",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 39: 1. don't exploit, don't tweet; 2. report privately: security contact, security.txt, audit firm, or bug bounty (Immunefi, thưởng tới hàng triệu USD); 3. agree on a disclosure timeline; publish after the fix.",
      source: "/references/blockchain-session-13-slides.pdf#page=39",
    },
    {
      id: "bc-s13-q55",
      prompt: "Slide 39 nhận xét gì về \"whitehat rescue\" tự ý di chuyển tiền người dùng?",
      options: [
        {
          id: "a",
          text: "Luôn hợp pháp vì mục đích tốt, nên làm ngay không cần hỏi ai",
        },
        {
          id: "b",
          text: "Nằm trong vùng xám pháp lý và đạo đức; nên phối hợp, đừng tự biên",
        },
        {
          id: "c",
          text: "Luôn là tội phạm, kể cả khi có sự đồng ý của giao thức trước",
        },
        {
          id: "d",
          text: "Chỉ hợp pháp khi người làm giữ lại ít nhất 10% số tiền làm phí cứu hộ",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 39: \"whitehat rescues\" that move user funds without consent sit in a legal & ethical grey zone, coordinate, don't improvise.",
      source: "/references/blockchain-session-13-slides.pdf#page=39",
    },
    {
      id: "bc-s13-q56",
      prompt: "Bài tập tình huống Part A yêu cầu đi qua những mục nào trước khi ra mắt token thật?",
      options: [
        {
          id: "a",
          text: "Chọn chain, viết hợp đồng, deploy lên mainnet, niêm yết trên sàn, chạy airdrop, khóa thanh khoản",
        },
        {
          id: "b",
          text: "Thuê KOL, mở nhóm Telegram, chạy quảng cáo, cam kết APY, đếm ngược ngày mở bán",
        },
        {
          id: "c",
          text: "Tính FDV, chọn giá niêm yết, đặt cliff, tính lạm phát, mở bán riêng, chia hoa hồng",
        },
        {
          id: "d",
          text: "Phân loại tài sản, hoạt động cần giấy phép, KYC/AML, lưu ký, công bố và quảng bá, hồ sơ thuế",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 40 và worksheet Part A: A1 asset classification (theo Luật 71/2025), A2 activities needing a licence, A3 KYC/AML, A4 custody, A5 disclosures & marketing, A6 tax records, A7 verdict (khả thi, chờ quy tắc rõ hơn, hay chỉ là demo testnet).",
      source: "/references/blockchain-session-13-slides.pdf#page=40",
    },
    {
      id: "bc-s13-q57",
      prompt: "Worksheet A4: nếu đồ án giữ khóa hoặc tiền của người dùng, lời khuyên là gì?",
      options: [
        {
          id: "a",
          text: "Đây là nhánh nặng nhất; nên thiết kế lại thành non-custodial (phi lưu ký)",
        },
        {
          id: "b",
          text: "Đây là nhánh nhẹ nhất; chỉ cần ghi rõ việc giữ tiền trong điều khoản sử dụng",
        },
        {
          id: "c",
          text: "Không cần thay đổi gì nếu khóa được lưu trong ví cứng của team",
        },
        {
          id: "d",
          text: "Chỉ cần mua bảo hiểm cho ví nóng là đủ đáp ứng mọi nghĩa vụ",
        },
      ],
      correctOptionId: "a",
      explanation: "Worksheet A4: holding users' keys or funds is the hardest, most-regulated path; can you redesign to be non-custodial (người dùng tự giữ khóa) and avoid the burden?",
      source: "/references/blockchain-session-13-worksheet.pdf#page=2",
    },
    {
      id: "bc-s13-q58",
      prompt: "Worksheet A5: tuyên bố nào bị cấm khi quảng bá token?",
      options: [
        {
          id: "a",
          text: "\"Token dùng để trả phí trong ứng dụng\" kèm mô tả rủi ro",
        },
        {
          id: "b",
          text: "\"Lợi suất đến từ lãi người vay\" kèm cơ chế giải thích",
        },
        {
          id: "c",
          text: "\"Cam kết lợi nhuận\", \"không rủi ro\", \"sẽ tăng 100 lần\"",
        },
        {
          id: "d",
          text: "\"Mã hợp đồng đã verify\" kèm đường link tới báo cáo audit",
        },
      ],
      correctOptionId: "c",
      explanation: "Worksheet A5: phải công bố token là gì, rủi ro, cơ chế đằng sau lợi suất; forbidden claims: \"guaranteed returns\", \"risk-free\", \"will 100×\".",
      source: "/references/blockchain-session-13-worksheet.pdf#page=2",
    },
    {
      id: "bc-s13-q59",
      prompt: "Worksheet B4 \"PandaSwap\": hợp đồng cho owner mint không trần, tạm dừng chuyển nhượng, LP nằm trong ví deployer. Đây là mẫu gì?",
      options: [
        {
          id: "a",
          text: "Pig butchering",
        },
        {
          id: "b",
          text: "Approval drainer",
        },
        {
          id: "c",
          text: "Dự án hợp pháp",
        },
        {
          id: "d",
          text: "Rug pull",
        },
      ],
      correctOptionId: "d",
      explanation: "Worksheet B4: dù quảng cáo \"no presale, no VC, 100% fair\", hợp đồng đã verify cho thấy đủ dấu hiệu on-chain của rug pull ở slide 34: hidden/uncapped mint, owner can pause transfers, unlocked LP. Telegram phấn khích, giá +40% trong một giờ, docs một đoạn.",
      source: "/references/blockchain-session-13-worksheet.pdf#page=4",
    },
    {
      id: "bc-s13-q60",
      prompt: "Worksheet B3: người lạ \"Linh\" nhắn tin ba tuần, cho rút thử thành công, rồi đòi nộp trước \"thuế lãi vốn 20%\". Đây là mẫu gì?",
      options: [
        {
          id: "a",
          text: "Rug pull",
        },
        {
          id: "b",
          text: "Pig butchering",
        },
        {
          id: "c",
          text: "Approval drainer",
        },
        {
          id: "d",
          text: "Ponzi qua giới thiệu",
        },
      ],
      correctOptionId: "b",
      explanation: "Worksheet B3 khớp từng bước của slide 35: làm quen sau tin nhắn nhầm số, giới thiệu sàn có \"tín hiệu nội bộ\", cho rút thử nhỏ, đòi \"phí và thuế\" trước khi rút lớn.",
      source: "/references/blockchain-session-13-worksheet.pdf#page=4",
    },
    {
      id: "bc-s13-q61",
      prompt: "Worksheet B5 \"OpenLend v2\" (audit công khai, multisig 3/5 + timelock 48 giờ, bug bounty, lãi một chữ số từ người vay, chưa cấp phép tại VN) nên được xếp loại gì?",
      options: [
        {
          id: "a",
          text: "SCAM: mọi giao thức cho vay chưa được cấp phép tại Việt Nam đều bị coi là lừa đảo",
        },
        {
          id: "b",
          text: "LEGIT không rủi ro: đã audit hai lần nên không thể có lỗi hợp đồng nào",
        },
        {
          id: "c",
          text: "RISKY: không có mẫu lừa đảo, nhưng vẫn có rủi ro hợp đồng, thị trường và pháp lý",
        },
        {
          id: "d",
          text: "SCAM: lãi suất một chữ số quá thấp, cho thấy đội ngũ đang che giấu điều gì",
        },
      ],
      correctOptionId: "c",
      explanation: "Worksheet B5: có đủ dấu hiệu tốt (verify + audit, multisig + timelock, Immunefi, team doxxed, yield từ borrower interest chứ không phải token emissions) nên không phải mẫu lừa đảo; nhưng worksheet nhấn mạnh vẫn còn smart-contract và market risk và chưa được cấp phép ở VN.",
      source: "/references/blockchain-session-13-worksheet.pdf#page=4",
    },
    {
      id: "bc-s13-q62",
      prompt: "Part C của bài tập (tự rà soát tuân thủ) dùng để làm gì?",
      options: [
        {
          id: "a",
          text: "Nộp cho Bộ Tài chính để xin giấy phép thí điểm cho token của đồ án nhóm mình",
        },
        {
          id: "b",
          text: "Thay cho bài thuyết trình seminar của nhóm nếu nhóm chưa kịp trình bày trong Buổi 13",
        },
        {
          id: "c",
          text: "Dùng làm whitepaper công khai khi phát hành token đồ án lên mainnet ở Buổi 15",
        },
        {
          id: "d",
          text: "Mang tới workshop Buổi 14, thành nửa trang \"pháp lý và đạo đức\" của báo cáo cuối kỳ",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 41: Part C: compliance self-check for your own project, submit with your S14 workshop materials; it becomes the \"legal & ethics\" half-page of your final report. Part B: 5 mô tả dự án, xếp legit/risky/scam và gọi tên mẫu.",
      source: "/references/blockchain-session-13-slides.pdf#page=41",
    },
    {
      id: "bc-s13-q63",
      prompt: "Câu hỏi C1 \"Do we even need a blockchain?\" trong Part C yêu cầu gì?",
      options: [
        {
          id: "a",
          text: "Chứng minh blockchain luôn tốt hơn database bằng cách đo phí gas và thông lượng thực tế trên testnet của nhóm mình",
        },
        {
          id: "b",
          text: "Chọn chain có phí rẻ nhất trong bảng phí Lab 11 và giải thích vì sao nó rẻ hơn Ethereum L1",
        },
        {
          id: "c",
          text: "Chạy đồ án qua sơ đồ quyết định; nếu database tin cậy tốt hơn thì nói thẳng, và giải thích phần chain gánh việc gì",
        },
        {
          id: "d",
          text: "Liệt kê mọi tính năng của đồ án và ghi tất cả lên chain để bảo đảm tính minh bạch tối đa",
        },
      ],
      correctOptionId: "c",
      explanation: "Worksheet C1: run your project through the decision flowchart (diagrams/s13-02); if a trusted database + signed audit log would serve users better, say so and justify why the chain part is genuinely load-bearing (thực sự gánh việc).",
      source: "/references/blockchain-session-13-worksheet.pdf#page=5",
    },
    {
      id: "bc-s13-q64",
      prompt: "Hai buổi tiếp theo (14 và 15) của môn học là gì?",
      options: [
        {
          id: "a",
          text: "Buổi 14: thi cuối kỳ trắc nghiệm; Buổi 15: nộp thiết kế đồ án 2 trang",
        },
        {
          id: "b",
          text: "Buổi 14: workshop đồ án với bản chạy được; Buổi 15: demo trực tiếp",
        },
        {
          id: "c",
          text: "Buổi 14: seminar phần ba; Buổi 15: lab Layer-2 và ZK nâng cao",
        },
        {
          id: "d",
          text: "Buổi 14: nghỉ ôn thi; Buổi 15: thi vấn đáp từng thành viên nhóm",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 42: Session 14 = project workshop: bring a working build (hợp đồng deploy testnet, frontend chạy, test xanh); architecture review + security checklist + peer review. Session 15 = live demo day (10' + Q&A mỗi nhóm).",
      source: "/references/blockchain-session-13-slides.pdf#page=42",
    },
  ],
};
