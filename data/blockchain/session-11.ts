import type { Chapter } from "@/types/quiz";

// Câu hỏi bám Session11-slides.pdf và worksheet Lab 11 của môn Blockchain Technology and Cryptocurrency (TS. Nguyễn Trung Thành), tạo ngày 09/12/2026; đối chiếu và bổ sung theo TongHopLyThuyet_Slide11_Kem60CauOnTap (không có Bo50 cho Buổi 11).
// `source` mở public/references/blockchain-session-11-slides.pdf hoặc blockchain-session-11-worksheet.pdf đúng trang (số slide trùng số trang PDF).

export const session11: Chapter = {
  id: "session-11",
  title: "Session 11: Mở rộng, Layer-2 và Zero-Knowledge",
  description: "70 câu ôn tập Session 11 và Lab 11: scalability trilemma, sidechain, payment channel, rollup optimistic và ZK, data availability và blob EIP-4844, modular blockchain, stage của L2, ZK proof và sigma protocol, Fiat–Shamir, SNARK và STARK, zkEVM, bridge, Solana, Move, TON, Cosmos, so sánh phí L1 và L2, Schnorr proof.",
  revision: 1,
  questions: [
    {
      id: "bc-s11-q01",
      prompt: "Scalability trilemma nói blockchain khó đạt cùng lúc ba thuộc tính nào?",
      options: [
        {
          id: "a",
          text: "Decentralization, privacy, interoperability",
        },
        {
          id: "b",
          text: "Security, finality, censorship resistance",
        },
        {
          id: "c",
          text: "Scalability, composability, upgradeability",
        },
        {
          id: "d",
          text: "Decentralization, security, scalability",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 6: decentralization (ai cũng chạy được node trên phần cứng vừa phải), security (tấn công tốn kém), scalability (thông lượng cao, phí thấp). Thường chỉ dễ đạt hai trong ba. Cách đặt vấn đề của Vitalik Buterin.",
      source: "/references/blockchain-session-11-slides.pdf#page=6",
    },
    {
      id: "bc-s11-q02",
      prompt: "Vì sao tăng thông lượng bằng cách đòi hỏi node mạnh hơn làm giảm decentralization?",
      options: [
        {
          id: "a",
          text: "Node mạnh hơn tạo block nhanh hơn nên fork nhiều hơn và chain kém an toàn hơn",
        },
        {
          id: "b",
          text: "Node mạnh hơn được ưu tiên đề xuất block, nên validator nhỏ không nhận phần thưởng",
        },
        {
          id: "c",
          text: "Node đắt hơn thì ít người chạy được node xác thực, quyền kiểm chứng dồn về số ít",
        },
        {
          id: "d",
          text: "Node mạnh hơn phải dùng phần mềm đóng của nhà cung cấp phần cứng để đạt tốc độ",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 6: push throughput by demanding beefier nodes, fewer people can run them, decentralization falls.",
      source: "/references/blockchain-session-11-slides.pdf#page=6",
    },
    {
      id: "bc-s11-q03",
      prompt: "Slide 6 nhấn mạnh trilemma nên được hiểu thế nào?",
      options: [
        {
          id: "a",
          text: "Là một cách nhìn, không phải định luật; rollup và kỹ thuật DA có thể \"bẻ cong\" nó",
        },
        {
          id: "b",
          text: "Là định lý đã chứng minh: không hệ thống nào vượt qua được, kể cả khi dùng rollup",
        },
        {
          id: "c",
          text: "Là giới hạn riêng của Bitcoin; Ethereum đã giải quyết bằng cách chuyển sang PoS",
        },
        {
          id: "d",
          text: "Là quy định của Ethereum Foundation buộc mọi L2 chỉ chọn hai trong ba thuộc tính",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 6: the trilemma is a framing, not a law; rollups + data-availability tricks bend it.",
      source: "/references/blockchain-session-11-slides.pdf#page=6",
    },
    {
      id: "bc-s11-q04",
      prompt: "Vì sao thông lượng Ethereum L1 bị giới hạn ở khoảng 15 đến 30 giao dịch mỗi giây?",
      options: [
        {
          id: "a",
          text: "Thời gian block là 12 giây và mỗi block chỉ được chứa đúng một giao dịch của mỗi tài khoản gửi lên",
        },
        {
          id: "b",
          text: "Validator phải ký từng giao dịch bằng tay nên số giao dịch mỗi giây phụ thuộc vào số validator đang online lúc đó",
        },
        {
          id: "c",
          text: "Mạng Ethereum chỉ cho phép 30 kết nối peer mỗi node, nên mỗi giây chỉ lan truyền được ngần ấy giao dịch",
        },
        {
          id: "d",
          text: "Mọi full node thực thi lại mọi giao dịch và lưu toàn bộ state, nên gas limit bị giới hạn để node ở nhà theo kịp",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 7: every full node re-executes every transaction and stores the whole state; block size / gas limit is deliberately capped so a home node can keep up. Ethereum L1 ~15–30 tx/s; cầu tăng thì đấu giá phí, gas đắt (Buổi 5).",
      source: "/references/blockchain-session-11-slides.pdf#page=7",
    },
    {
      id: "bc-s11-q05",
      prompt: "Theo slide 7, vì sao không thể đơn giản \"nâng gas limit\", và lời giải là gì?",
      options: [
        {
          id: "a",
          text: "Gas limit do giao thức cố định, không ai đổi được; lời giải là giảm phí bằng cách burn baseFee",
        },
        {
          id: "b",
          text: "Block lớn hơn làm hash yếu đi; lời giải là chuyển sang hàm băm nhanh hơn như BLAKE3",
        },
        {
          id: "c",
          text: "Block lớn hơn làm node nặng hơn, dẫn tới tập trung hóa; lời giải là đưa execution ra khỏi L1",
        },
        {
          id: "d",
          text: "Gas limit tăng làm giá ETH giảm; lời giải là giới hạn số ví được gửi giao dịch mỗi block",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 7: bigger blocks, heavier nodes, centralization (the trilemma). Answer: don't make everyone re-execute everything. Move execution off L1.",
      source: "/references/blockchain-session-11-slides.pdf#page=7",
    },
    {
      id: "bc-s11-q06",
      prompt: "Trục then chốt để phân loại các cách mở rộng blockchain theo slide 8 là gì?",
      options: [
        {
          id: "a",
          text: "An ninh đến từ đâu: sidechain dùng an ninh riêng, rollup thuê an ninh của L1",
        },
        {
          id: "b",
          text: "Tốc độ block bao nhiêu: sidechain chậm hơn L1, rollup luôn nhanh hơn sidechain",
        },
        {
          id: "c",
          text: "Ngôn ngữ hợp đồng nào: sidechain dùng Solidity, còn rollup chỉ dùng được Rust",
        },
        {
          id: "d",
          text: "Phí bao nhiêu: giải pháp rẻ nhất luôn là giải pháp an toàn nhất cho người dùng",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 8: L1 improvements, sidechains, state/payment channels, rollups. The key axis: where does security come from? Sidechain = its own; rollup = rented from L1.",
      source: "/references/blockchain-session-11-slides.pdf#page=8",
    },
    {
      id: "bc-s11-q07",
      prompt: "Sidechain là gì, và điều gì phân biệt nó với rollup?",
      options: [
        {
          id: "a",
          text: "Chain đăng dữ liệu và proof lên L1, nên dù validator của nó hỏng thì người dùng vẫn rút về L1 an toàn như rollup",
        },
        {
          id: "b",
          text: "Chain độc lập có validator và đồng thuận riêng, nối bằng bridge; validator của nó hỏng thì L1 không cứu được",
        },
        {
          id: "c",
          text: "Một kênh giữa hai bên khóa tiền on-chain, chỉ mở và đóng kênh mới cần chạm vào L1",
        },
        {
          id: "d",
          text: "Một shard của Ethereum do chính validator L1 xác thực, nên có cùng mức an ninh với L1",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 9: a fully independent blockchain with its own validators & consensus, linked by a bridge; fast and cheap, but you trust its security, not Ethereum's. If the sidechain's validators fail, L1 cannot save you, this is the line vs a rollup. Ví dụ lịch sử: Polygon PoS.",
      source: "/references/blockchain-session-11-slides.pdf#page=9",
    },
    {
      id: "bc-s11-q08",
      prompt: "State/payment channel hoạt động thế nào?",
      options: [
        {
          id: "a",
          text: "Hai bên khóa tiền on-chain, trao đổi cập nhật đã ký off-chain; chỉ mở và đóng kênh chạm L1",
        },
        {
          id: "b",
          text: "Mọi cập nhật được gửi lên L1 theo batch mỗi giờ, kèm một fraud proof cho từng cập nhật",
        },
        {
          id: "c",
          text: "Một sequencer nhận giao dịch của mọi người dùng và đăng state root lên L1 mỗi block",
        },
        {
          id: "d",
          text: "Hai bên dùng chung một sidechain có validator riêng để xác nhận và ghi lại từng khoản thanh toán",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 10: two parties lock funds on-chain, then exchange signed off-chain updates freely; only open and close touch L1, hàng nghìn cập nhật tức thì, không phí ở giữa.",
      source: "/references/blockchain-session-11-slides.pdf#page=10",
    },
    {
      id: "bc-s11-q09",
      prompt: "Lightning Network (Buổi 4) phù hợp và không phù hợp với việc gì?",
      options: [
        {
          id: "a",
          text: "Hợp với chạy smart contract tùy ý giữa nhiều bên lạ; không hợp với thanh toán nhỏ lẻ lặp lại",
        },
        {
          id: "b",
          text: "Hợp với lưu trữ NFT off-chain giá rẻ; không hợp với chuyển BTC giữa hai người",
        },
        {
          id: "c",
          text: "Hợp với đấu giá on-chain công khai; không hợp với các bên đã biết nhau từ trước",
        },
        {
          id: "d",
          text: "Hợp với thanh toán tần suất cao giữa các bên cố định; không phải \"world computer\" đa dụng",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 10: Bitcoin Lightning Network: payment channels for fast, cheap BTC payments; great for high-frequency payments between fixed parties; not a general world computer.",
      source: "/references/blockchain-session-11-slides.pdf#page=10",
    },
    {
      id: "bc-s11-q10",
      prompt: "Ý tưởng cốt lõi của rollup là gì?",
      options: [
        {
          id: "a",
          text: "Thực thi giao dịch trên L1 như cũ, nhưng nén chữ ký để mỗi block chứa được nhiều giao dịch hơn",
        },
        {
          id: "b",
          text: "Thực thi giao dịch ngoài L1 cho nhanh và rẻ, nhưng đăng đủ dữ liệu lên L1 để an ninh của L1 vẫn giữ",
        },
        {
          id: "c",
          text: "Chuyển toàn bộ dữ liệu ra một chain khác có validator riêng, còn L1 chỉ lưu tên và logo của rollup",
        },
        {
          id: "d",
          text: "Chia L1 thành nhiều shard, mỗi shard thực thi một phần giao dịch rồi gộp kết quả lại",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 11: execute transactions off L1 (fast, cheap), but publish enough to L1 that its security still holds. The L2 rents L1's security & DA, it has no security of its own.",
      source: "/references/blockchain-session-11-slides.pdf#page=11",
    },
    {
      id: "bc-s11-q11",
      prompt: "Sequencer trong rollup làm gì?",
      options: [
        {
          id: "a",
          text: "Sắp thứ tự và chạy hàng nghìn tx L2, nén thành batch rồi đăng lên hợp đồng rollup trên L1",
        },
        {
          id: "b",
          text: "Kiểm tra validity proof trên L1 và trả thưởng cho prover khi proof hợp lệ",
        },
        {
          id: "c",
          text: "Giữ tài sản của người dùng trên L2 và ký thay họ mỗi khi họ rút tiền từ L2 về L1",
        },
        {
          id: "d",
          text: "Bỏ phiếu chọn state root đúng cùng với các validator của sidechain trong mỗi epoch",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 11: a sequencer orders & runs thousands of L2 txs, compresses them into a batch; it posts the batch data + the new state root + a proof to a rollup contract on L1.",
      source: "/references/blockchain-session-11-slides.pdf#page=11",
    },
    {
      id: "bc-s11-q12",
      prompt: "Ba việc một rollup phải làm trên L1 là gì?",
      options: [
        {
          id: "a",
          text: "Đăng chữ ký của sequencer, đăng danh sách validator của L2, khóa tài sản của mọi người dùng trong bridge chuẩn",
        },
        {
          id: "b",
          text: "Đăng mã nguồn hợp đồng, đăng giá gas của L2, bỏ phiếu chọn sequencer mới mỗi epoch",
        },
        {
          id: "c",
          text: "Đăng dữ liệu giao dịch (DA), đăng state root mới, chứng minh root đúng bằng fraud proof hoặc validity proof",
        },
        {
          id: "d",
          text: "Đăng block header của L2, đăng TVL hằng ngày, gửi phí cho validator của Ethereum",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 13: (1) post the transaction DATA (data availability); (2) post the new STATE ROOT, a 32-byte commitment to the L2 state; (3) PROVE the root is correct by a fraud proof (optimistic) or a validity proof (ZK).",
      source: "/references/blockchain-session-11-slides.pdf#page=13",
    },
    {
      id: "bc-s11-q13",
      prompt: "Vì sao rollup phải đăng dữ liệu giao dịch lên L1, chứ không chỉ state root?",
      options: [
        {
          id: "a",
          text: "Để validator L1 thực thi lại mọi giao dịch L2 trong mỗi block như giao dịch thường",
        },
        {
          id: "b",
          text: "Để bất kỳ ai cũng dựng lại được state L2 và rút tiền, kể cả khi sequencer biến mất",
        },
        {
          id: "c",
          text: "Để L1 tính phí gas chính xác cho từng giao dịch L2 trước khi chấp nhận batch",
        },
        {
          id: "d",
          text: "Để sequencer chứng minh nó đã nhận đúng phí từ mọi người dùng trong batch",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 13: post the transaction DATA so anyone can rebuild the L2 state and exit, even if the sequencer vanishes.",
      source: "/references/blockchain-session-11-slides.pdf#page=13",
    },
    {
      id: "bc-s11-q14",
      prompt: "State root mà rollup đăng lên L1 là gì?",
      options: [
        {
          id: "a",
          text: "Danh sách đầy đủ số dư của mọi tài khoản L2 dưới dạng văn bản",
        },
        {
          id: "b",
          text: "Địa chỉ ví của sequencer đã tạo batch, dùng để phạt khi gian lận",
        },
        {
          id: "c",
          text: "Tổng phí gas của batch, dùng để trả cho validator của Ethereum",
        },
        {
          id: "d",
          text: "Một cam kết 32 byte đại diện cho toàn bộ trạng thái L2 sau batch",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 13: post the new STATE ROOT, a 32-byte commitment to the L2 state (như Merkle root ở Buổi 2–3).",
      source: "/references/blockchain-session-11-slides.pdf#page=13",
    },
    {
      id: "bc-s11-q15",
      prompt: "Một sequencer tập trung có thể làm gì và không thể làm gì, khi DA và proof còn hiệu lực?",
      options: [
        {
          id: "a",
          text: "Có thể lấy tiền của người dùng, nhưng không kiểm duyệt hay đổi thứ tự giao dịch được",
        },
        {
          id: "b",
          text: "Không thể làm gì cả, vì mọi giao dịch L2 đều được các validator L1 thực thi lại trước khi chốt",
        },
        {
          id: "c",
          text: "Có thể kiểm duyệt hoặc đổi thứ tự giao dịch, nhưng không lấy được tiền của người dùng",
        },
        {
          id: "d",
          text: "Có thể sửa state root tùy ý, nhưng chỉ trong 7 ngày đầu sau khi rollup ra mắt",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 13: a centralized sequencer can censor/reorder, but cannot steal while DA + proofs hold.",
      source: "/references/blockchain-session-11-slides.pdf#page=13",
    },
    {
      id: "bc-s11-q16",
      prompt: "Optimistic rollup hoạt động theo nguyên tắc nào?",
      options: [
        {
          id: "a",
          text: "\"Tin trước, kiểm sau\": đăng batch và root không kèm proof, mặc định hợp lệ",
        },
        {
          id: "b",
          text: "\"Chứng minh trước, rồi mới tin\": mỗi batch kèm một validity proof",
        },
        {
          id: "c",
          text: "\"Bỏ phiếu trước\": validator của L2 ký root bằng multisig rồi L1 chấp nhận ngay",
        },
        {
          id: "d",
          text: "\"Thực thi lại hết\": L1 chạy lại mọi tx của batch trước khi nhận",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 14: \"Trust first, verify later.\" Post the batch + root with no proof attached, assume it's valid.",
      source: "/references/blockchain-session-11-slides.pdf#page=14",
    },
    {
      id: "bc-s11-q17",
      prompt: "Challenge window (khoảng 7 ngày) của optimistic rollup dùng để làm gì?",
      options: [
        {
          id: "a",
          text: "Sequencer dùng thời gian này để tạo validity proof cho batch, rồi hợp đồng L1 kiểm proof đó ngay khi cửa sổ đóng lại",
        },
        {
          id: "b",
          text: "Validator L1 bỏ phiếu chấp nhận batch; nếu đủ 2/3 phiếu thì root được chốt trước hạn",
        },
        {
          id: "c",
          text: "Bất kỳ ai cũng có thể nộp fraud proof để L1 chạy lại bước bị tranh chấp; root sai bị hủy, kẻ gian bị phạt",
        },
        {
          id: "d",
          text: "Người dùng được hoàn phí gas nếu batch của họ bị trễ quá thời hạn của cửa sổ",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 14: a challenge window (~7 days): anyone can submit a fraud proof to re-execute a disputed step on L1. Wrong root reverted, cheater slashed.",
      source: "/references/blockchain-session-11-slides.pdf#page=14",
    },
    {
      id: "bc-s11-q18",
      prompt: "Giả định an ninh của optimistic rollup là gì?",
      options: [
        {
          id: "a",
          text: "Cần đa số 2/3 validator của L2 trung thực",
        },
        {
          id: "b",
          text: "Chỉ cần 1 trong N người canh trung thực",
        },
        {
          id: "c",
          text: "Cần sequencer luôn trung thực và online",
        },
        {
          id: "d",
          text: "Không cần ai, vì toán học bảo đảm root",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 14: security assumption: 1-of-N honest watchers. Cheap when nobody cheats.",
      source: "/references/blockchain-session-11-slides.pdf#page=14",
    },
    {
      id: "bc-s11-q19",
      prompt: "Vì sao rút tiền từ optimistic rollup về L1 thường mất khoảng 7 ngày?",
      options: [
        {
          id: "a",
          text: "Rút về L1 phải chờ hết challenge window, để còn thời gian nộp fraud proof",
        },
        {
          id: "b",
          text: "Validity proof cho mỗi batch cần khoảng 7 ngày để prover tạo xong",
        },
        {
          id: "c",
          text: "L1 chỉ xử lý lệnh rút một lần mỗi tuần để tiết kiệm gas cho blob",
        },
        {
          id: "d",
          text: "Sequencer giữ tiền 7 ngày để kiểm tra người rút đã làm KYC hay chưa",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 14: withdrawals to L1 wait out the window. Homework 3 hỏi loại rollup nào rút nhanh hơn và vì sao.",
      source: "/references/blockchain-session-11-slides.pdf#page=14",
    },
    {
      id: "bc-s11-q20",
      prompt: "Nhóm nào toàn là optimistic rollup?",
      options: [
        {
          id: "a",
          text: "zkSync Era, Starknet, Scroll",
        },
        {
          id: "b",
          text: "Linea, Polygon zkEVM, Base",
        },
        {
          id: "c",
          text: "Arbitrum One, OP Mainnet, Base",
        },
        {
          id: "d",
          text: "Celestia, EigenDA, Arbitrum One",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 14: examples: Arbitrum One, OP Mainnet, Base (Base is built on the OP Stack). zkSync Era, Starknet, Scroll, Linea, Polygon zkEVM là ZK rollup (slide 15); Celestia, EigenDA là tầng DA.",
      source: "/references/blockchain-session-11-slides.pdf#page=14",
    },
    {
      id: "bc-s11-q21",
      prompt: "ZK (validity) rollup thuyết phục L1 rằng state root mới là đúng bằng cách nào?",
      options: [
        {
          id: "a",
          text: "Prover tạo validity proof (SNARK/STARK); hợp đồng L1 kiểm proof, không thực thi lại",
        },
        {
          id: "b",
          text: "Sequencer đăng root rồi chờ 7 ngày; ai thấy sai thì nộp fraud proof lên L1",
        },
        {
          id: "c",
          text: "Hội đồng bảo an của rollup ký root bằng multisig rồi L1 chấp nhận ngay",
        },
        {
          id: "d",
          text: "Validator L1 thực thi lại toàn bộ batch rồi so state root với kết quả của mình",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 15: \"Prove first, then trust.\" A prover produces a validity proof that the new root is correct for every tx; an L1 contract verifies it in a few hundred k gas, no re-execution, no watchers.",
      source: "/references/blockchain-session-11-slides.pdf#page=15",
    },
    {
      id: "bc-s11-q22",
      prompt: "Ưu và nhược điểm chính của ZK rollup theo slide 15 là gì?",
      options: [
        {
          id: "a",
          text: "Tạo proof rất rẻ, nhưng rút tiền về L1 phải chờ challenge window 7 ngày",
        },
        {
          id: "b",
          text: "Không cần đăng dữ liệu lên L1, nhưng phải tin hội đồng bảo an của rollup đó",
        },
        {
          id: "c",
          text: "Tương thích EVM tuyệt đối, nhưng phí gas cao hơn chính Ethereum L1",
        },
        {
          id: "d",
          text: "Chốt và rút nhanh (giờ thay vì ngày), nhưng việc tạo proof nặng và tốn kém",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 15: fast finality & withdrawals (hours, not days), but proving is heavy (specialised, costly). Ví dụ: zkSync Era, Starknet, Scroll, Linea, Polygon zkEVM.",
      source: "/references/blockchain-session-11-slides.pdf#page=15",
    },
    {
      id: "bc-s11-q23",
      prompt: "Theo bảng so sánh, optimistic rollup và ZK rollup giống nhau ở điểm nào?",
      options: [
        {
          id: "a",
          text: "Cả hai đều đăng validity proof cho mỗi batch; chỉ khác loại hàm băm dùng trong proof",
        },
        {
          id: "b",
          text: "Cả hai đều đăng cùng dữ liệu batch lên L1; chỉ khác cách thuyết phục L1 rằng root đúng",
        },
        {
          id: "c",
          text: "Cả hai đều có challenge window 7 ngày; chỉ khác người được phép nộp fraud proof",
        },
        {
          id: "d",
          text: "Cả hai đều không đăng dữ liệu lên L1; chỉ khác tầng DA ngoài mà chúng thuê để lưu batch",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 17: both post the same batch data to L1, they differ in how L1 is convinced the root is right.",
      source: "/references/blockchain-session-11-slides.pdf#page=17",
    },
    {
      id: "bc-s11-q24",
      prompt: "Theo bảng so sánh, ghép đúng mô hình tin cậy và hồ sơ chi phí:",
      options: [
        {
          id: "a",
          text: "Optimistic: độ đúng của proof, proving nặng mỗi batch; ZK: 1-of-N người canh, rẻ khi bình thường",
        },
        {
          id: "b",
          text: "Optimistic: đa số validator của L2, phí cố định mỗi batch; ZK: hội đồng bảo an, phí tăng theo số người canh",
        },
        {
          id: "c",
          text: "Optimistic: tin sequencer, không có chi phí tranh chấp; ZK: tin oracle, phí trả theo blob",
        },
        {
          id: "d",
          text: "Optimistic: 1-of-N người canh, rẻ khi bình thường, tranh chấp tốn; ZK: độ đúng của proof, proving nặng",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 17: trust model: 1-of-N honest watcher vs maths (proof soundness); cost profile: cheap normally, costly disputes vs heavy proving every batch.",
      source: "/references/blockchain-session-11-slides.pdf#page=17",
    },
    {
      id: "bc-s11-q25",
      prompt: "Về EVM-equivalence, bảng so sánh nhận xét gì?",
      options: [
        {
          id: "a",
          text: "ZK cao và trưởng thành; optimistic chưa chạy được hợp đồng Solidity",
        },
        {
          id: "b",
          text: "Cả hai đều tương đương EVM tuyệt đối từ ngày đầu ra mắt",
        },
        {
          id: "c",
          text: "Cả hai đều không chạy được EVM, phải viết lại bằng Move",
        },
        {
          id: "d",
          text: "Optimistic cao và trưởng thành; ZK đang cải thiện nhanh nhờ zkEVM",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 17: EVM-equivalence: high (mature) cho optimistic; improving fast (zkEVMs) cho ZK.",
      source: "/references/blockchain-session-11-slides.pdf#page=17",
    },
    {
      id: "bc-s11-q26",
      prompt: "Data availability (DA) bảo đảm điều gì cho người dùng L2?",
      options: [
        {
          id: "a",
          text: "Dữ liệu batch được mã hóa nên chỉ sequencer và người gửi giao dịch đọc được nó",
        },
        {
          id: "b",
          text: "Dữ liệu batch được lưu vĩnh viễn trên L1 để làm bằng chứng pháp lý cho mọi người dùng",
        },
        {
          id: "c",
          text: "Dữ liệu batch được nén tới mức L1 không cần tính phí cho phần dữ liệu này",
        },
        {
          id: "d",
          text: "Dữ liệu batch tải được bởi bất kỳ ai, nên người dùng rời L2 được mà không cần sequencer",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 18: DA: the batch data must be retrievable by anyone, the guarantee that lets users exit an L2 without the sequencer.",
      source: "/references/blockchain-session-11-slides.pdf#page=18",
    },
    {
      id: "bc-s11-q27",
      prompt: "EIP-4844 (proto-danksharding, Dencun 3/2024) thêm gì để L2 rẻ hơn?",
      options: [
        {
          id: "a",
          text: "Blob: không gian dữ liệu riêng, rẻ, có thị trường phí riêng, bị xóa sau khoảng 18 ngày",
        },
        {
          id: "b",
          text: "Calldata miễn phí cho L2, trả bằng phần baseFee bị burn của các giao dịch thường",
        },
        {
          id: "c",
          text: "Sharding thực thi: mỗi L2 có một shard riêng chạy giao dịch song song với chính Ethereum L1",
        },
        {
          id: "d",
          text: "Validity proof gốc trong EVM, để L1 tự kiểm proof mà không tốn gas cho L2",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 18: before 2024, L2s paid for calldata, expensive, since it competes with all L1 gas. EIP-4844 adds blobs, a cheap, separate data space, priced on its own market, pruned after ~18 days. Worksheet Q3 hỏi đúng ý này.",
      source: "/references/blockchain-session-11-slides.pdf#page=18",
    },
    {
      id: "bc-s11-q28",
      prompt: "Vì sao blob bị xóa sau khoảng 18 ngày mà rollup vẫn an toàn?",
      options: [
        {
          id: "a",
          text: "Dữ liệu được sequencer lưu vĩnh viễn, nên người dùng luôn tải lại được từ đó",
        },
        {
          id: "b",
          text: "State root đã chứa toàn bộ dữ liệu giao dịch, nên blob chỉ là một bản sao dự phòng tạm",
        },
        {
          id: "c",
          text: "L2 chỉ cần dữ liệu tồn tại đủ lâu để thách thức hoặc kiểm chứng, không cần mãi mãi",
        },
        {
          id: "d",
          text: "Sau 18 ngày mọi giao dịch L2 được thực thi lại trên L1 nên không cần blob nữa",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 18: blobs slashed L2 fees, L2 only needs the data available long enough to challenge/verify, not forever.",
      source: "/references/blockchain-session-11-slides.pdf#page=18",
    },
    {
      id: "bc-s11-q29",
      prompt: "Blockchain monolithic khác modular thế nào?",
      options: [
        {
          id: "a",
          text: "Monolithic: mỗi chain chỉ chạy một hợp đồng duy nhất do validator chọn; modular: cho phép deploy nhiều hợp đồng tách biệt",
        },
        {
          id: "b",
          text: "Monolithic: dùng PoW; modular: dùng PoS và chia validator theo từng mô-đun hợp đồng",
        },
        {
          id: "c",
          text: "Monolithic: một tập validator làm cả execution, settlement, consensus, DA; modular: tách bốn việc ra nhiều tầng",
        },
        {
          id: "d",
          text: "Monolithic: không có bridge; modular: mỗi mô-đun là một sidechain với validator riêng",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 20: monolithic: one validator set does execution + settlement + consensus + DA (Ethereum L1 solo, Bitcoin, Solana). Modular: split the four functions across specialised layers, the rollup stack.",
      source: "/references/blockchain-session-11-slides.pdf#page=20",
    },
    {
      id: "bc-s11-q30",
      prompt: "Celestia và EigenDA đóng vai trò gì, và đánh đổi là gì?",
      options: [
        {
          id: "a",
          text: "Tầng thực thi song song, nhanh hơn EVM nhưng không tương thích Solidity nên mọi hợp đồng phải viết lại từ đầu",
        },
        {
          id: "b",
          text: "Bridge chuẩn của Ethereum, an toàn như L1 nhưng chỉ chuyển được ETH, không chuyển được token",
        },
        {
          id: "c",
          text: "Tầng DA chuyên biệt, dữ liệu rẻ hơn blob nhưng thêm giả định tin cậy (rollup dùng DA ngoài là validium)",
        },
        {
          id: "d",
          text: "Prover ZK thuê ngoài, tạo proof rẻ hơn nhưng proof lớn hơn và không chống được máy tính lượng tử",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 20: dedicated DA layers: Celestia, EigenDA, cheaper data than Ethereum blobs, but add a trust assumption (a rollup using off-chain DA is a validium).",
      source: "/references/blockchain-session-11-slides.pdf#page=20",
    },
    {
      id: "bc-s11-q31",
      prompt: "L2Beat phân loại L2 theo \"stage\". Ý nào đúng?",
      options: [
        {
          id: "a",
          text: "Stage 0 hoàn toàn theo proof; Stage 2 do hội đồng bảo an toàn quyền quyết định mọi bản nâng cấp hợp đồng",
        },
        {
          id: "b",
          text: "Stage là số năm L2 đã hoạt động; Stage 2 nghĩa là L2 đã chạy ít nhất hai năm không sự cố",
        },
        {
          id: "c",
          text: "Stage 0 còn \"bánh phụ\": hội đồng can thiệp được; Stage 2 hoàn toàn theo proof, tin cậy tối thiểu",
        },
        {
          id: "d",
          text: "Stage là thứ hạng TVL; Stage 0 là nhóm L2 có TVL lớn nhất theo dữ liệu của L2Beat",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 21: Stage 0, training wheels on: security council can override; sequencer/proofs still centralised. Stage 1, proofs live, limited council powers; Stage 2, fully proof-governed, minimal trust. Slide 20: L2Beat là nguồn tham chiếu TVL, stage và phân tích rủi ro.",
      source: "/references/blockchain-session-11-slides.pdf#page=21",
    },
    {
      id: "bc-s11-q32",
      prompt: "Slide 21 khuyên nên hỏi gì khi đánh giá một L2?",
      options: [
        {
          id: "a",
          text: "Sequencer đã phi tập trung chưa, proof đã chạy chưa, khóa admin có chuyển được tiền không",
        },
        {
          id: "b",
          text: "Token của L2 có tăng giá không, TVL có vượt Ethereum không, phí có rẻ hơn Solana không",
        },
        {
          id: "c",
          text: "L2 có dùng Solidity không, có hỗ trợ MetaMask không, có app di động chính thức không",
        },
        {
          id: "d",
          text: "L2 đã niêm yết trên sàn lớn chưa, có quỹ đầu tư nào rót vốn, có airdrop cho người dùng không",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 21: ask: is the sequencer decentralised? are proofs live? can an admin key move funds? Most L2s are Stage 0–1 as of early 2026, \"L2\" is a spectrum of trust, not a badge.",
      source: "/references/blockchain-session-11-slides.pdf#page=21",
    },
    {
      id: "bc-s11-q33",
      prompt: "Zero-knowledge proof cho phép làm gì?",
      options: [
        {
          id: "a",
          text: "Mã hóa dữ liệu để chỉ người có private key mới đọc được nội dung",
        },
        {
          id: "b",
          text: "Chứng minh một mệnh đề đúng mà không lộ witness (bí mật đằng sau nó)",
        },
        {
          id: "c",
          text: "Ký giao dịch mà không cần private key, nhờ một bên thứ ba đứng ra bảo lãnh",
        },
        {
          id: "d",
          text: "Nén dữ liệu giao dịch để giảm kích thước block xuống mức tối thiểu",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 24: prove a statement is true without revealing the witness. Trực giác: chứng minh biết mật khẩu mà không gõ nó, chứng minh đủ 18 tuổi mà không lộ ngày sinh.",
      source: "/references/blockchain-session-11-slides.pdf#page=24",
    },
    {
      id: "bc-s11-q34",
      prompt: "Ghép đúng ba tính chất bắt buộc của ZK proof:",
      options: [
        {
          id: "a",
          text: "Completeness: kẻ gian bị bắt với xác suất áp đảo; soundness: verifier không biết thêm gì ngoài mệnh đề",
        },
        {
          id: "b",
          text: "Completeness: prover trung thực luôn thuyết phục được; soundness: kẻ gian bị bắt với xác suất áp đảo",
        },
        {
          id: "c",
          text: "Soundness: prover trung thực luôn thuyết phục được; zero-knowledge: proof rất nhỏ",
        },
        {
          id: "d",
          text: "Zero-knowledge: kẻ gian bị bắt; completeness: proof kiểm được không cần trusted setup",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 24: completeness (an honest prover always convinces the verifier), soundness (a cheater is caught with overwhelming probability), zero-knowledge (the verifier learns nothing beyond \"the statement is true\").",
      source: "/references/blockchain-session-11-slides.pdf#page=24",
    },
    {
      id: "bc-s11-q35",
      prompt: "Tính chất zero-knowledge của một proof nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Prover không cần biết witness vẫn tạo được proof hợp lệ",
        },
        {
          id: "b",
          text: "Proof có kích thước bằng 0 byte nên không tốn gas",
        },
        {
          id: "c",
          text: "Không ai, kể cả verifier, kiểm được proof đúng hay sai",
        },
        {
          id: "d",
          text: "Verifier không biết thêm gì ngoài việc mệnh đề là đúng",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 24: zero-knowledge, the verifier learns nothing beyond \"the statement is true\". Lab Part B mục 4 minh họa bằng simulator.",
      source: "/references/blockchain-session-11-slides.pdf#page=24",
    },
    {
      id: "bc-s11-q36",
      prompt: "Sigma protocol gồm ba thông điệp theo thứ tự nào?",
      options: [
        {
          id: "a",
          text: "Commit → challenge → response",
        },
        {
          id: "b",
          text: "Challenge → commit → response",
        },
        {
          id: "c",
          text: "Response → challenge → commit",
        },
        {
          id: "d",
          text: "Commit → response → challenge",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 25: the base primitive is a sigma protocol: commit, challenge, response (3 messages).",
      source: "/references/blockchain-session-11-slides.pdf#page=25",
    },
    {
      id: "bc-s11-q37",
      prompt: "Vì sao challenge của verifier phải ngẫu nhiên?",
      options: [
        {
          id: "a",
          text: "Để proof nhỏ hơn và kiểm được nhanh hơn trên L1",
        },
        {
          id: "b",
          text: "Để prover không tính trước được một transcript giả",
        },
        {
          id: "c",
          text: "Để verifier giấu được witness khỏi prover",
        },
        {
          id: "d",
          text: "Để mỗi lần chạy giao thức cho ra một witness mới",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 25: the verifier's random challenge stops the prover from pre-computing a fake transcript. Worksheet B2: nếu prover bỏ qua challenge thì bị REJECT với c ngẫu nhiên.",
      source: "/references/blockchain-session-11-slides.pdf#page=25",
    },
    {
      id: "bc-s11-q38",
      prompt: "Fiat–Shamir transform làm gì?",
      options: [
        {
          id: "a",
          text: "Thay commitment bằng chữ ký ECDSA của prover, để verifier không cần gửi challenge nữa",
        },
        {
          id: "b",
          text: "Thay witness bằng hash của nó, để prover không phải giữ bí mật nào trong lúc chứng minh",
        },
        {
          id: "c",
          text: "Thay response bằng một số ngẫu nhiên do prover chọn, để verifier không học được gì về witness",
        },
        {
          id: "d",
          text: "Thay challenge ngẫu nhiên bằng hash của dữ liệu công khai và commitment, tạo proof không tương tác",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 25: Fiat–Shamir transform: replace the challenge with a hash; result: a non-interactive proof, one self-contained object anyone can verify. This is what a rollup posts on-chain.",
      source: "/references/blockchain-session-11-slides.pdf#page=25",
    },
    {
      id: "bc-s11-q39",
      prompt: "Worksheet Q5: vì sao Fiat–Shamir phải băm cả commitment $t$ (không chỉ $y$)?",
      options: [
        {
          id: "a",
          text: "Nếu $c$ không phụ thuộc $t$, kẻ gian biết trước $c$ rồi chọn $s$ và dựng $t$ khớp mà không cần $x$",
        },
        {
          id: "b",
          text: "Nếu không băm $t$, hash sẽ quá ngắn nên hai proof khác nhau có thể trùng challenge với nhau",
        },
        {
          id: "c",
          text: "Nếu không băm $t$, verifier phải lưu $t$ trên chain nên proof tốn nhiều gas hơn đáng kể",
        },
        {
          id: "d",
          text: "Nếu không băm $t$, prover trung thực sẽ bị REJECT vì $g^s$ không còn khớp với $y^c$",
        },
      ],
      correctOptionId: "a",
      explanation: "Worksheet Q5 và mục 4 của lab: simulator chọn $c, s$ trước rồi đặt $t = g^s y^{-c}$ (không dùng $x$). Nếu $c$ không ràng buộc vào $t$, kẻ gian làm đúng như simulator và giả được proof; băm $t$ buộc $t$ phải chốt trước $c$.",
      source: "/references/blockchain-session-11-worksheet.pdf#page=5",
    },
    {
      id: "bc-s11-q40",
      prompt: "So sánh SNARK và STARK, ý nào đúng?",
      options: [
        {
          id: "a",
          text: "SNARK: proof lớn hơn, không cần setup; STARK: proof rất nhỏ nhưng cần trusted setup như Groth16",
        },
        {
          id: "b",
          text: "SNARK: proof rất nhỏ, thường cần trusted setup; STARK: proof lớn hơn, không cần setup, chống lượng tử",
        },
        {
          id: "c",
          text: "SNARK: chỉ dùng hàm băm, chống lượng tử; STARK: dùng pairing đường cong elliptic",
        },
        {
          id: "d",
          text: "SNARK và STARK có kích thước proof như nhau; chỉ khác ngôn ngữ viết mạch",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 27: SNARK: tiny (~hundreds of bytes), very cheap verify, trusted setup often yes (Groth16; PLONK = universal), elliptic-curve pairings, generally not post-quantum. STARK: larger (~tens–100s KB), no setup (transparent), hashes only, post-quantum.",
      source: "/references/blockchain-session-11-slides.pdf#page=27",
    },
    {
      id: "bc-s11-q41",
      prompt: "Trusted setup và \"toxic waste\" là gì?",
      options: [
        {
          id: "a",
          text: "Nghi lễ chạy một lần sinh tham số bí mật; phần bí mật đó phải bị hủy",
        },
        {
          id: "b",
          text: "Khóa admin của rollup; phải giữ trong multisig để nâng cấp hợp đồng",
        },
        {
          id: "c",
          text: "Bộ test của prover; các proof lỗi phải bị xóa khỏi chain sau 18 ngày",
        },
        {
          id: "d",
          text: "Quá trình đăng ký validator; tiền cọc bị slash được gọi là toxic waste",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 27: trusted setup = a one-time ceremony producing secret parameters that must be discarded (\"toxic waste\"). Ai giữ được phần bí mật có thể giả proof.",
      source: "/references/blockchain-session-11-slides.pdf#page=27",
    },
    {
      id: "bc-s11-q42",
      prompt: "STARK chống được máy tính lượng tử vì lý do gì?",
      options: [
        {
          id: "a",
          text: "Chỉ dựa trên hàm băm, không dùng pairing đường cong elliptic",
        },
        {
          id: "b",
          text: "Proof của nó nhỏ hơn SNARK nhiều nên máy lượng tử khó phân tích",
        },
        {
          id: "c",
          text: "Dùng trusted setup nhiều vòng nên tham số bí mật dài hơn",
        },
        {
          id: "d",
          text: "Proof được mã hóa AES-256 trước khi đăng lên blockchain",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 27: cryptography: SNARK elliptic-curve pairings, STARK hashes only; post-quantum: generally no vs yes (hash-based). Đánh đổi: STARK proof lớn hơn.",
      source: "/references/blockchain-session-11-slides.pdf#page=27",
    },
    {
      id: "bc-s11-q43",
      prompt: "Muốn chứng minh một phép tính bằng ZK, bước \"arithmetization\" làm gì?",
      options: [
        {
          id: "a",
          text: "Đổi mọi số thực trong chương trình sang số nguyên 256 bit để EVM chạy được",
        },
        {
          id: "b",
          text: "Biên dịch chương trình sang bytecode EVM rồi chạy lại trên mọi validator",
        },
        {
          id: "c",
          text: "Biểu diễn phép tính thành mạch số học hoặc tập ràng buộc đa thức mà witness phải thỏa",
        },
        {
          id: "d",
          text: "Mã hóa witness bằng hàm băm trước khi gửi, để verifier không đọc được giá trị thật của nó",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 28: to prove a computation, you first express it as an arithmetic circuit / set of polynomial constraints (\"arithmetization\"); the prover shows it knows a witness satisfying every constraint, that's the \"program ran correctly\" statement.",
      source: "/references/blockchain-session-11-slides.pdf#page=28",
    },
    {
      id: "bc-s11-q44",
      prompt: "zkEVM là gì, và \"Type 1 đến Type 4\" nói lên điều gì?",
      options: [
        {
          id: "a",
          text: "Một EVM chạy trong trình duyệt của người dùng; type là số phiên bản Solidity mà máy ảo đó hỗ trợ, Type 4 là bản mới nhất có mặt",
        },
        {
          id: "b",
          text: "Arithmetize chính EVM để chứng minh một block tx chạy đúng; type là phổ từ tương đương Ethereum hoàn toàn tới dễ chứng minh",
        },
        {
          id: "c",
          text: "Một EVM có mã hóa toàn bộ state; type là mức độ riêng tư, Type 4 giấu được cả địa chỉ người gửi",
        },
        {
          id: "d",
          text: "Một EVM chạy song song trên nhiều lõi; type là số lõi tối thiểu mà node cần để theo kịp mạng",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 28: a zkEVM arithmetizes the EVM itself, prove that a block of Ethereum txs executed correctly. Equivalence is a spectrum (Type 1 → Type 4): fully Ethereum-equivalent (slow to prove) → EVM-like but prover-friendly.",
      source: "/references/blockchain-session-11-slides.pdf#page=28",
    },
    {
      id: "bc-s11-q45",
      prompt: "Ứng dụng nào là ZK ngoài chuyện mở rộng (theo slide 29)?",
      options: [
        {
          id: "a",
          text: "Proof of work: miner chứng minh đã băm đủ nhiều để tạo block hợp lệ",
        },
        {
          id: "b",
          text: "Proof of solvency: sàn chứng minh dự trữ ≥ nợ mà không lộ từng tài khoản",
        },
        {
          id: "c",
          text: "Proof of stake: validator chứng minh đã khóa đủ ETH để được bầu làm proposer",
        },
        {
          id: "d",
          text: "Proof of authority: node chứng minh danh tính đã đăng ký với mạng",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 29: ZK is a privacy + verifiable-computation tool: private identity/age proofs (đề tài #11), private voting (đề tài #6), proof of solvency, zkTLS/zkEmail (chứng minh một sự thật trên web hoặc email mà không lộ cả tài liệu).",
      source: "/references/blockchain-session-11-slides.pdf#page=29",
    },
    {
      id: "bc-s11-q46",
      prompt: "Trong bài toán \"chứng minh đủ 18 tuổi mà không lộ ngày sinh\", đâu là witness và đâu là mệnh đề công khai?",
      options: [
        {
          id: "a",
          text: "Witness: mệnh đề \"tuổi ≥ 18\"; mệnh đề: ngày sinh được đăng công khai",
        },
        {
          id: "b",
          text: "Witness: ngày sinh bí mật; mệnh đề: tuổi suy từ ngày sinh đó ≥ 18",
        },
        {
          id: "c",
          text: "Witness: chữ ký của cơ quan cấp giấy tờ; mệnh đề: tên của người chứng minh",
        },
        {
          id: "d",
          text: "Witness: địa chỉ ví của verifier; mệnh đề: số dư ví của người chứng minh",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 24 và 29, worksheet Q6 và homework 2: witness là bí mật (ngày sinh), mệnh đề công khai là \"tuổi ≥ 18\", verifier chỉ học được mệnh đề đúng.",
      source: "/references/blockchain-session-11-slides.pdf#page=29",
    },
    {
      id: "bc-s11-q47",
      prompt: "Vì sao bridge là mục tiêu tấn công rủi ro cao?",
      options: [
        {
          id: "a",
          text: "Bridge không có code on-chain nên không audit được, và mọi giao dịch qua nó đều công khai luôn private key",
        },
        {
          id: "b",
          text: "Bridge chỉ chạy trên sidechain nên không bao giờ hưởng an ninh của Ethereum, kể cả bridge chuẩn",
        },
        {
          id: "c",
          text: "Bridge bắt người dùng làm KYC, nên dữ liệu cá nhân bị lộ là rủi ro lớn nhất của bridge",
        },
        {
          id: "d",
          text: "Bridge giữ số dư gộp rất lớn, chỉ an toàn bằng mô hình tin cậy và code; các vụ hack lớn nhất là bridge",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 30: bridges hold large pooled balances and are only as safe as their trust model & code, the largest hacks in crypto are bridges. A bridge is a bank vault with a global address.",
      source: "/references/blockchain-session-11-slides.pdf#page=30",
    },
    {
      id: "bc-s11-q48",
      prompt: "Cặp nào đúng với các vụ hack bridge mà slide 30 nêu (ước lượng bậc độ lớn)?",
      options: [
        {
          id: "a",
          text: "Ronin khoảng 60 triệu USD (2020); Wormhole khoảng 3.2 tỷ USD (2023)",
        },
        {
          id: "b",
          text: "Ronin khoảng 600 triệu USD (2022); Wormhole khoảng 320 triệu USD (2022)",
        },
        {
          id: "c",
          text: "Nomad khoảng 600 triệu USD (2021); Poly Network khoảng 190 triệu USD (2022)",
        },
        {
          id: "d",
          text: "Poly Network khoảng 77 triệu USD (2022); Ronin khoảng 40 tỷ USD (2022)",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 30: Ronin ~\\$600M (2022), Poly Network ~\\$600M (2021), Wormhole ~\\$320M (2022), Nomad ~\\$190M (2022), as of early 2026, order-of-magnitude.",
      source: "/references/blockchain-session-11-slides.pdf#page=30",
    },
    {
      id: "bc-s11-q49",
      prompt: "Bridge kiểu lock–mint hoạt động thế nào và phải tin ai?",
      options: [
        {
          id: "a",
          text: "Burn token ở chain A, mint token gốc ở chain B; phải tin nhà phát hành của token đó",
        },
        {
          id: "b",
          text: "Dùng bridge chuẩn L1↔L2 của rollup; thừa hưởng an ninh của L1 nên người dùng không cần tin bên nào",
        },
        {
          id: "c",
          text: "Khóa tài sản ở chain A, mint wrapped token ở chain B; phải tin validator giữ tài sản của bridge",
        },
        {
          id: "d",
          text: "Người cung cấp thanh khoản ứng trước tiền ở chain B; phải tin hội đồng của liquidity network",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 31: lock–mint: the bridge's custody & lock on A, mint a wrapped token on B, trust the validators. Burn–mint: burn on A, mint native on B, trust the token issuer. Native/canonical: the rollup's own L1↔L2 bridge, inherits L1 (best).",
      source: "/references/blockchain-session-11-slides.pdf#page=31",
    },
    {
      id: "bc-s11-q50",
      prompt: "Slide 31 khuyên ưu tiên loại bridge nào, và vì sao?",
      options: [
        {
          id: "a",
          text: "Bridge bên thứ ba nhanh nhất, vì phí thấp nhất",
        },
        {
          id: "b",
          text: "Bridge lock–mint, vì wrapped token dễ dùng nhất ở mọi chain",
        },
        {
          id: "c",
          text: "Bridge canonical của rollup, vì nó được L1 bảo mật",
        },
        {
          id: "d",
          text: "Bridge có TVL lớn nhất, vì khó bị hack nhất",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 31: prefer a rollup's canonical bridge (L1-secured) over a fast third-party bridge when you can.",
      source: "/references/blockchain-session-11-slides.pdf#page=31",
    },
    {
      id: "bc-s11-q51",
      prompt: "\"Fast withdraw\" từ optimistic rollup thực chất là gì?",
      options: [
        {
          id: "a",
          text: "Rollup tạo validity proof riêng cho lệnh rút của bạn, nên bỏ qua được challenge window",
        },
        {
          id: "b",
          text: "Sequencer rút tiền thay bạn bằng khóa admin của rollup, nên lệnh rút được chốt ngay trong block tiếp theo",
        },
        {
          id: "c",
          text: "Nhà cung cấp thanh khoản ứng trước tiền cho bạn kèm phí; challenge window 7 ngày vẫn còn bên dưới",
        },
        {
          id: "d",
          text: "Hội đồng bảo an rút ngắn challenge window xuống vài phút cho những người trả phí cao",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 31: a \"fast withdraw\" from an optimistic rollup = a liquidity provider fronting you funds for a fee, the 7-day window still exists underneath.",
      source: "/references/blockchain-session-11-slides.pdf#page=31",
    },
    {
      id: "bc-s11-q52",
      prompt: "Solana mở rộng theo hướng nào?",
      options: [
        {
          id: "a",
          text: "L1 monolithic dùng validator mạnh, Sealevel chạy song song các tx chạm state rời nhau",
        },
        {
          id: "b",
          text: "Rollup trên Ethereum đăng blob lên L1 và dùng fraud proof cho từng batch",
        },
        {
          id: "c",
          text: "Nhiều app-chain chủ quyền, mỗi chain một ứng dụng, nói chuyện với nhau qua giao thức IBC",
        },
        {
          id: "d",
          text: "Sharding động chia state theo từng tài khoản như mạng TON",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 32: a monolithic, high-throughput L1, scales by using powerful validators, not by splitting layers. Sealevel: parallel execution, transactions that touch disjoint state run simultaneously (they declare accounts up front).",
      source: "/references/blockchain-session-11-slides.pdf#page=32",
    },
    {
      id: "bc-s11-q53",
      prompt: "Vì sao Sealevel của Solana chạy giao dịch song song được?",
      options: [
        {
          id: "a",
          text: "Mỗi giao dịch được gán ngẫu nhiên cho một validator riêng và không cần đồng thuận",
        },
        {
          id: "b",
          text: "Solana bỏ qua bước kiểm tra chữ ký để các giao dịch không phải xếp hàng chờ nhau",
        },
        {
          id: "c",
          text: "Giao dịch được chạy thử trên Ethereum trước rồi kết quả mới gửi sang Solana",
        },
        {
          id: "d",
          text: "Giao dịch khai báo trước các account sẽ chạm, nên tx không đụng nhau chạy cùng lúc",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 32: Sealevel: transactions that touch disjoint state run simultaneously (they declare accounts up front). Đánh đổi lịch sử: vài lần ngừng mạng (2021–2022).",
      source: "/references/blockchain-session-11-slides.pdf#page=32",
    },
    {
      id: "bc-s11-q54",
      prompt: "Ngôn ngữ Move (Aptos, Sui) có đặc điểm gì giúp tránh lỗi?",
      options: [
        {
          id: "a",
          text: "Mọi biến là số thực có dấu chấm động, nên không còn lỗi tràn số như trong Solidity cũ",
        },
        {
          id: "b",
          text: "Hợp đồng không gọi được hợp đồng khác, nên reentrancy bị loại bỏ bằng cách cấm hẳn composability",
        },
        {
          id: "c",
          text: "Tài sản là \"resource\" hạng nhất, không sao chép hay đánh rơi được, chặn cả lớp lỗi ở mức ngôn ngữ",
        },
        {
          id: "d",
          text: "Mỗi hàm được audit tự động bằng AI trước khi deploy, nên không có lỗi logic nào lọt qua",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 33: Move, a language where assets are first-class \"resources\", can't be copied or accidentally dropped; the resource model attacks a whole class of bugs (double-spend of a token, reentrancy) at the language level.",
      source: "/references/blockchain-session-11-slides.pdf#page=33",
    },
    {
      id: "bc-s11-q55",
      prompt: "Aptos và Sui khác nhau ở cách tổ chức state thế nào?",
      options: [
        {
          id: "a",
          text: "Aptos lấy object làm trung tâm và cho object cập nhật song song; Sui lấy account làm trung tâm và chạy mọi giao dịch tuần tự",
        },
        {
          id: "b",
          text: "Aptos lấy account làm trung tâm (Block-STM); Sui lấy object làm trung tâm, chuyển đơn giản bỏ qua đồng thuận",
        },
        {
          id: "c",
          text: "Aptos dùng EVM còn Sui dùng Move; cả hai đều lấy account làm trung tâm như Ethereum",
        },
        {
          id: "d",
          text: "Aptos là rollup trên Ethereum; Sui là sidechain của Solana với validator dùng chung",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 33: Aptos, account-centric, parallel execution (Block-STM). Sui, object-centric: independent objects update in parallel; simple transfers skip full consensus.",
      source: "/references/blockchain-session-11-slides.pdf#page=33",
    },
    {
      id: "bc-s11-q56",
      prompt: "TON và Cosmos theo đuổi hướng nào?",
      options: [
        {
          id: "a",
          text: "TON: rollup trên Ethereum dùng blob; Cosmos: tầng DA chuyên biệt bán dữ liệu cho rollup",
        },
        {
          id: "b",
          text: "TON: sharding động cho quy mô lớn, gốc Telegram; Cosmos: SDK dựng app-chain, nói chuyện qua IBC",
        },
        {
          id: "c",
          text: "TON: ngôn ngữ Move với tài sản là resource; Cosmos: chain monolithic dùng validator rất mạnh",
        },
        {
          id: "d",
          text: "TON: bridge lock–mint cho Telegram; Cosmos: optimistic rollup với challenge window 7 ngày",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 34: TON (Telegram-origin): designed for mass-scale via dynamic sharding. Cosmos: a toolkit (Cosmos SDK) to build app-specific chains; chains talk via IBC (Inter-Blockchain Communication).",
      source: "/references/blockchain-session-11-slides.pdf#page=34",
    },
    {
      id: "bc-s11-q57",
      prompt: "Slide 34 đối lập triết lý của Ethereum và Cosmos thế nào?",
      options: [
        {
          id: "a",
          text: "Một chain riêng tư cho doanh nghiệp (Ethereum) với các chain công khai cho mọi người (Cosmos)",
        },
        {
          id: "b",
          text: "Một chain PoW (Ethereum) với chain PoS do Telegram vận hành (Cosmos)",
        },
        {
          id: "c",
          text: "Một chain không hợp đồng (Ethereum) với chain chỉ chạy hợp đồng (Cosmos)",
        },
        {
          id: "d",
          text: "Một world computer dùng chung (Ethereum) với nhiều app-chain chủ quyền (Cosmos)",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 34: philosophy contrast: one shared world computer (Ethereum) vs many sovereign app-chains (Cosmos). Balanced view: each ecosystem trades security ↔ throughput ↔ sovereignty.",
      source: "/references/blockchain-session-11-slides.pdf#page=34",
    },
    {
      id: "bc-s11-q58",
      prompt: "Theo slide 35, cách liên thông nào rẻ và an toàn hơn so với đi qua chain ngoài?",
      options: [
        {
          id: "a",
          text: "Các rollup trên cùng một L1, vì dùng chung tầng settlement",
        },
        {
          id: "b",
          text: "Bridge bên thứ ba nhanh, vì có thanh khoản ứng trước",
        },
        {
          id: "c",
          text: "Wrapped token lock–mint, vì token được validator giữ",
        },
        {
          id: "d",
          text: "Chuyển qua sàn tập trung, vì sàn có bảo hiểm tiền gửi",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 35: interop mechanisms: bridges (risky), IBC (Cosmos, trust-minimised), shared settlement (rollups on the same L1). Rollups on the same L1 share a settlement layer, cheaper, safer interop. Design takeaway: prefer staying within one security domain.",
      source: "/references/blockchain-session-11-slides.pdf#page=35",
    },
    {
      id: "bc-s11-q59",
      prompt: "Lab Part A deploy cùng một hợp đồng Greeter lên L1 và L2. Đại lượng nào gần như giống hệt nhau?",
      options: [
        {
          id: "a",
          text: "Phí deploy giống nhau; chỉ gasUsed khác vì mỗi chain có opcode riêng",
        },
        {
          id: "b",
          text: "Thời gian xác nhận giống nhau; chỉ địa chỉ hợp đồng là khác nhau",
        },
        {
          id: "c",
          text: "gasUsed (khoảng 343,727) giống nhau trên mọi chain EVM; chỉ phí khác",
        },
        {
          id: "d",
          text: "gasPrice giống nhau; chỉ chainId và đơn vị tiền tệ là khác nhau",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 39 và worksheet A0: one identical Greeter, gasUsed is ~the same on every EVM chain; only the fee differs. Slide 40: same ~343,727-gas deploy priced on each network.",
      source: "/references/blockchain-session-11-slides.pdf#page=39",
    },
    {
      id: "bc-s11-q60",
      prompt: "Worksheet Q1: gasUsed như nhau mà phí L1 và L2 chênh nhiều bậc. Đại lượng nào thực sự khác, và vì sao trên L2 nó nhỏ?",
      options: [
        {
          id: "a",
          text: "Số opcode; L2 bỏ bớt opcode đắt như SSTORE để hợp đồng chạy rẻ hơn",
        },
        {
          id: "b",
          text: "Kích thước bytecode; L2 nén bytecode trước khi deploy nên tốn ít gas",
        },
        {
          id: "c",
          text: "Số xác nhận; L2 chỉ cần một xác nhận nên không phải trả phí cho validator",
        },
        {
          id: "d",
          text: "Giá mỗi gas; L2 rẻ vì dữ liệu gửi về L1 nay đi trong blob EIP-4844",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 40: same gas, different per-gas price, different fee. L2s are cheap because their L1 data now rides in EIP-4844 blobs.",
      source: "/references/blockchain-session-11-worksheet.pdf#page=3",
    },
    {
      id: "bc-s11-q61",
      prompt: "Worksheet Q2: vì sao \"gas rẻ trên TrustKeys\" và \"gas rẻ trên L2\" đến từ nguyên nhân khác nhau?",
      options: [
        {
          id: "a",
          text: "TrustKeys là một L2 dùng blob giống Base; còn L2 rẻ vì không cần đăng bất kỳ dữ liệu nào về Ethereum L1",
        },
        {
          id: "b",
          text: "TrustKeys dùng ZK proof cho mỗi block; L2 rẻ vì validator của nó được Ethereum trả lương thay",
        },
        {
          id: "c",
          text: "TrustKeys là chain PoA yên tĩnh, giá cố định khoảng 2 gwei; L2 rẻ nhờ thực thi off-L1 và dữ liệu trong blob",
        },
        {
          id: "d",
          text: "TrustKeys không có baseFee nên miễn phí hoàn toàn; L2 rẻ vì gasUsed của mọi giao dịch nhỏ hơn",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 40: TrustKeys is a quiet PoA chain (fixed ~2 gwei), \"cheap\" for a different reason than an L2. (Q2). Homework 1: chạy lại read_chain_fees.py để thấy giá gas L2 dao động còn TrustKeys thì không.",
      source: "/references/blockchain-session-11-slides.pdf#page=40",
    },
    {
      id: "bc-s11-q62",
      prompt: "Trong Schnorr proof ở Lab Part B, prover chứng minh điều gì?",
      options: [
        {
          id: "a",
          text: "Biết $p$ là số nguyên tố, mà không lộ các ước số của $p$",
        },
        {
          id: "b",
          text: "Biết chữ ký ECDSA của $y$, mà không lộ khóa công khai",
        },
        {
          id: "c",
          text: "Biết $g$ và $p$, mà không lộ giá trị công khai $y$",
        },
        {
          id: "d",
          text: "Biết bí mật $x$ với $y = g^x \\bmod p$, mà không lộ $x$",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 41 và worksheet B0: prove you know $x$ with $y = g^x \\bmod p$, without revealing $x$ (a sigma protocol). Đây là lõi trung thực của mọi SNARK/STARK.",
      source: "/references/blockchain-session-11-slides.pdf#page=41",
    },
    {
      id: "bc-s11-q63",
      prompt: "Các bước và phương trình kiểm của Schnorr proof là gì?",
      options: [
        {
          id: "a",
          text: "$t = g^r$; challenge $c$; $s = r + c x \\pmod q$; kiểm $g^s = t \\cdot y^c \\pmod p$",
        },
        {
          id: "b",
          text: "$t = g^x$; challenge $c$; $s = r - c x \\pmod q$; kiểm $g^s = t / y^c \\pmod p$",
        },
        {
          id: "c",
          text: "$t = y^r$; challenge $c$; $s = r \\cdot c \\cdot x \\pmod q$; kiểm $y^s = t \\cdot g^c \\pmod p$",
        },
        {
          id: "d",
          text: "$t = g^r$; challenge $c$; $s = c + r x \\pmod q$; kiểm $g^s = y \\cdot t^c \\pmod p$",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 41: (1) commitment $t = g^r$, (2) random challenge $c$, (3) response $s = r + c x \\pmod q$; verify: $g^s = g^{r + cx} = g^r \\cdot (g^x)^c = t \\cdot y^c$.",
      source: "/references/blockchain-session-11-slides.pdf#page=41",
    },
    {
      id: "bc-s11-q64",
      prompt: "Phiên bản Fiat–Shamir của Schnorr proof trong lab tạo ra gì?",
      options: [
        {
          id: "a",
          text: "Lấy $c = H(g, p, q, y, t)$, cho proof không tương tác $(t, s)$, đúng dạng ZK rollup đăng on-chain",
        },
        {
          id: "b",
          text: "Lấy $c$ từ verifier qua mạng, cho proof tương tác $(t, c, s)$ cần verifier online suốt",
        },
        {
          id: "c",
          text: "Lấy $c = H(x)$, cho proof $(x, s)$ mà ai giữ hash cũng tự kiểm tra được witness của prover",
        },
        {
          id: "d",
          text: "Lấy $c = 0$, cho proof $(t, r)$ để giảm kích thước và tiết kiệm gas khi kiểm",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 41: Fiat–Shamir version derives $c = H(g,p,q,y,t)$, a non-interactive proof $(t, s)$, the shape a ZK-rollup posts on-chain.",
      source: "/references/blockchain-session-11-slides.pdf#page=41",
    },
    {
      id: "bc-s11-q65",
      prompt: "Trong lab, nếu sửa $s$ thành $s + 1$ trước khi verify thì sao, và vì sao?",
      options: [
        {
          id: "a",
          text: "Proof vẫn ACCEPT, vì verifier chỉ kiểm $t$ chứ không kiểm $s$",
        },
        {
          id: "b",
          text: "Proof vẫn ACCEPT, vì cộng 1 bị triệt tiêu khi lấy mod $q$",
        },
        {
          id: "c",
          text: "Proof bị REJECT, vì $x$ bị lộ ra khi $s$ thay đổi dù chỉ một đơn vị",
        },
        {
          id: "d",
          text: "Proof bị REJECT, vì $g^{s+1} = g \\cdot g^s$ không còn bằng $t \\cdot y^c$",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 42 và worksheet B2.1: change $s \\to s+1$, REJECT. Vế trái nhân thêm $g$ nên phương trình kiểm không còn đúng; đây là minh họa soundness.",
      source: "/references/blockchain-session-11-slides.pdf#page=42",
    },
    {
      id: "bc-s11-q66",
      prompt: "Lab Part B minh họa tính chất soundness bằng kết quả nào?",
      options: [
        {
          id: "a",
          text: "Prover dùng witness sai x' bị REJECT, và sửa 1 bit của transcript hợp lệ cũng bị REJECT",
        },
        {
          id: "b",
          text: "Prover trung thực được ACCEPT ở cả phiên bản tương tác lẫn phiên bản Fiat–Shamir",
        },
        {
          id: "c",
          text: "Simulator tạo được transcript ACCEPT mà không cần biết x, chỉ cần chọn c và s ngẫu nhiên",
        },
        {
          id: "d",
          text: "Bảng phí cho thấy cùng gasUsed mà phí khác nhau giữa TrustKeys và các L2 testnet",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 42 và worksheet B1: (1) honest prover ACCEPT = completeness; (2) wrong witness x', s → s+1, challenge c+1 đều REJECT = soundness; (4) simulator without x ACCEPT = zero-knowledge.",
      source: "/references/blockchain-session-11-slides.pdf#page=42",
    },
    {
      id: "bc-s11-q67",
      prompt: "Worksheet Q4: simulator tạo được transcript $(t, c, s)$ hợp lệ mà không dùng $x$. Điều đó chứng tỏ gì?",
      options: [
        {
          id: "a",
          text: "Giao thức không sound, vì ai cũng giả được proof mà verifier chấp nhận trong thực tế",
        },
        {
          id: "b",
          text: "Verifier không học được gì về $x$, vì những gì nó thấy có thể tạo ra mà không cần $x$",
        },
        {
          id: "c",
          text: "$x$ có thể suy ra từ transcript, vì simulator đã dựng lại được đúng giá trị $t$ của prover",
        },
        {
          id: "d",
          text: "Fiat–Shamir là thừa, vì simulator cho thấy không cần challenge vẫn kiểm được proof",
        },
      ],
      correctOptionId: "b",
      explanation: "Worksheet mục 4 và Q4: simulator chọn $c, s$ ngẫu nhiên rồi đặt $t = g^s y^{-c}$, verifier vẫn ACCEPT. Transcript không mang thông tin nào về $x$, đó là zero-knowledge. Nó không phá soundness vì simulator chọn $c$ trước, còn trong giao thức thật $c$ đến sau $t$.",
      source: "/references/blockchain-session-11-worksheet.pdf#page=5",
    },
    {
      id: "bc-s11-q68",
      prompt: "Slide 42 nêu \"con đường thật\" để làm ZK on-chain là gì?",
      options: [
        {
          id: "a",
          text: "Viết Schnorr proof bằng Solidity rồi chạy toàn bộ các bước của prover ngay bên trong hợp đồng",
        },
        {
          id: "b",
          text: "Viết mệnh đề thành mạch bằng Circom hoặc Noir, biên dịch ra SNARK/STARK, kiểm on-chain",
        },
        {
          id: "c",
          text: "Gửi witness lên IPFS, đưa CID vào hợp đồng để verifier tự tải về rồi kiểm tra",
        },
        {
          id: "d",
          text: "Dùng Chainlink oracle để chứng thực rằng prover đã chạy script Python thành công",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 42: the \"real\" path (instructor notes): write the statement as a circuit in Circom / Noir, compile to a SNARK/STARK, verify on-chain.",
      source: "/references/blockchain-session-11-slides.pdf#page=42",
    },
    {
      id: "bc-s11-q69",
      prompt: "Điều kiện đạt (pass) của Lab 11 là gì?",
      options: [
        {
          id: "a",
          text: "Deploy thật Greeter lên cả TrustKeys và Base Sepolia, rồi đọc lại lời chào trên block explorer",
        },
        {
          id: "b",
          text: "Viết mạch Circom cho Schnorr proof và kiểm proof on-chain trên TrustKeys thành công",
        },
        {
          id: "c",
          text: "Đo được thời gian xác nhận dưới 1 giây trên mọi L2 testnet trong bảng so sánh phí",
        },
        {
          id: "d",
          text: "Part B in \"All checks passed\" và chỉ ra dòng witness giả bị REJECT, kèm bảng phí của Part A",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 38 và worksheet: pass = Part B All checks passed + you can point at the REJECTed tampered witness, and Part A's fee table (live deploy or the read-only comparison).",
      source: "/references/blockchain-session-11-slides.pdf#page=38",
    },
    {
      id: "bc-s11-q70",
      prompt: "Theo slide 43, lịch tiếp theo của môn học là gì?",
      options: [
        {
          id: "a",
          text: "Seminar bắt đầu Buổi 14 (không tính điểm); Buổi 12 thi cuối kỳ, Buổi 15 nộp thiết kế đồ án",
        },
        {
          id: "b",
          text: "Seminar bắt đầu Buổi 12 (tiếp Buổi 13, tính vào giữa kỳ); Buổi 14 workshop đồ án, Buổi 15 demo",
        },
        {
          id: "c",
          text: "Seminar chỉ diễn ra ở Buổi 15; Buổi 12 và 13 là lab ZK, còn Buổi 14 thi trắc nghiệm giữa kỳ",
        },
        {
          id: "d",
          text: "Không còn seminar; Buổi 12 đến 15 dành cho lab Layer-2 và thi vấn đáp từng thành viên",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 43: seminar presentations begin in Session 12 (and continue S13), graded, part of the midterm score; every member presents. Project milestone map: S14 = project workshop + peer review, S15 = live demo day.",
      source: "/references/blockchain-session-11-slides.pdf#page=43",
    },
  ],
};
