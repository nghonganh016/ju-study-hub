import type { Chapter } from "@/types/quiz";

// Câu hỏi bám slide Session03-slides.pdf của môn Blockchain Technology and Cryptocurrency (TS. Nguyễn Trung Thành), viết lại ngày 09/12/2026.
// `source` mở public/references/blockchain-session-3-slides.pdf đúng trang (số slide trùng số trang PDF). Bản cũ 151 câu: session-3-legacy.ts.

export const session3: Chapter = {
  id: "session-3",
  title: "Session 3: Mật mã ứng dụng cho Blockchain",
  description: "88 câu ôn tập Session 3 và Lab 3: hàm băm và ba tính chất an toàn, birthday bound, Keccak-256 vs SHA3-256, Merkle tree và Merkle proof, ECC và secp256k1, ECDSA ký, kiểm, nonce k và RFC 6979, ecrecover, BIP39/32/44, địa chỉ Ethereum và Bitcoin.",
  revision: 5,
  questions: [
    {
      id: "bc-s3-q01",
      prompt: "Theo slide, hàm băm H dùng trong blockchain ánh xạ dữ liệu như thế nào?",
      options: [
        {
          id: "a",
          text: "Chuỗi byte đúng 256 bit thành đầu ra dài bằng đầu vào",
        },
        {
          id: "b",
          text: "Chuỗi byte có độ dài bất kỳ thành đầu ra dài tỉ lệ với đầu vào",
        },
        {
          id: "c",
          text: "Chuỗi byte có độ dài bất kỳ thành đầu ra cố định 256 bit",
        },
        {
          id: "d",
          text: "Khóa bí mật 256 bit thành khóa công khai 512 bit",
        },
      ],
      correctOptionId: "c",
      explanation: "H: bytes (any length) → 256 bits (fixed). Dù đầu vào là 1 byte hay 1 GB, digest vẫn luôn 256 bit (fixed size).",
      source: "/references/blockchain-session-3-slides.pdf#page=6",
    },
    {
      id: "bc-s3-q02",
      prompt: "Avalanche effect của hàm băm có nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Đổi 1 bit đầu vào thì khoảng một nửa số bit đầu ra thay đổi",
        },
        {
          id: "b",
          text: "Đổi 1 bit đầu vào thì đúng 1 bit đầu ra đổi ở cùng vị trí",
        },
        {
          id: "c",
          text: "Đổi 1 bit đầu vào thì chỉ vài bit cuối của đầu ra thay đổi",
        },
        {
          id: "d",
          text: "Đổi 1 bit đầu vào thì toàn bộ 256 bit đầu ra bị đảo ngược",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide ghi: Avalanche — 1 bit flips ~half the output. Nhờ vậy không thể dò đầu vào theo kiểu \"gần đúng thì digest gần giống\".",
      source: "/references/blockchain-session-3-slides.pdf#page=6",
    },
    {
      id: "bc-s3-q03",
      prompt: "Tính chất nào KHÔNG nằm trong bốn tính chất cơ bản của hàm băm ở slide 6?",
      options: [
        {
          id: "a",
          text: "Deterministic: cùng đầu vào luôn cho cùng digest",
        },
        {
          id: "b",
          text: "Đảo ngược được: biết digest thì tính lại đầu vào nhanh",
        },
        {
          id: "c",
          text: "Fast forward: tính $H(m)$ theo chiều xuôi rất rẻ",
        },
        {
          id: "d",
          text: "Fixed size: đầu vào dài bao nhiêu thì đầu ra vẫn 256 bit",
        },
      ],
      correctOptionId: "b",
      explanation: "Bốn tính chất ở slide 6 là deterministic, fast forward, fixed size và avalanche. Hàm băm mật mã là một chiều, nên không thể đảo ngược từ digest ra đầu vào.",
      source: "/references/blockchain-session-3-slides.pdf#page=6",
    },
    {
      id: "bc-s3-q86",
      prompt: "Tính tất định (deterministic) của hàm băm mật mã nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Cùng một đầu vào thì luôn cho cùng một digest, ở mọi máy và mọi lần tính",
        },
        {
          id: "b",
          text: "Biết digest thì tính lại được đúng đầu vào nếu có đủ thời gian",
        },
        {
          id: "c",
          text: "Đầu vào khác nhau thì chắc chắn cho digest khác nhau, không thể trùng",
        },
        {
          id: "d",
          text: "Đổi 1 bit đầu vào thì khoảng một nửa số bit của digest thay đổi",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 6: deterministic, same input, same digest. Phương án b là đảo ngược (hàm băm không làm được); c sai vì va chạm vẫn tồn tại, chỉ khó tìm (collision resistance); d là avalanche.",
      source: "/references/blockchain-session-3-slides.pdf#page=6",
    },
    {
      id: "bc-s3-q04",
      prompt: "Preimage resistance có nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Biết $m_1$, không tìm được $m_2 \\neq m_1$ có cùng giá trị băm",
        },
        {
          id: "b",
          text: "Biết $h$, không tìm được $m$ sao cho $H(m) = h$",
        },
        {
          id: "c",
          text: "Không tìm được bất kỳ cặp $m_1 \\neq m_2$ nào có cùng giá trị băm",
        },
        {
          id: "d",
          text: "Biết $H(m)$, không suy ra được độ dài của $m$",
        },
      ],
      correctOptionId: "b",
      explanation: "Preimage resistance: given h, can't find m with H(m) = h. Hai phương án còn lại lần lượt là second-preimage resistance và collision resistance.",
      source: "/references/blockchain-session-3-slides.pdf#page=7",
    },
    {
      id: "bc-s3-q05",
      prompt: "Cho trước $m_1$, kẻ tấn công không thể tìm $m_2 \\neq m_1$ sao cho $H(m_2) = H(m_1)$. Đây là tính chất nào?",
      options: [
        {
          id: "a",
          text: "Second-preimage resistance",
        },
        {
          id: "b",
          text: "Preimage resistance",
        },
        {
          id: "c",
          text: "Collision resistance",
        },
        {
          id: "d",
          text: "Avalanche effect",
        },
      ],
      correctOptionId: "a",
      explanation: "Second-preimage resistance cố định trước $m_1$ rồi yêu cầu không tìm được $m_2$ cùng băm. Collision resistance mạnh hơn: không tìm được BẤT KỲ cặp nào va chạm.",
      source: "/references/blockchain-session-3-slides.pdf#page=7",
    },
    {
      id: "bc-s3-q06",
      prompt: "Với hàm băm 256 bit, số phép thử để tìm va chạm (collision) theo slide là khoảng bao nhiêu?",
      options: [
        {
          id: "a",
          text: "$2^{256}$",
        },
        {
          id: "b",
          text: "$2^{64}$",
        },
        {
          id: "c",
          text: "$2^{128}$",
        },
        {
          id: "d",
          text: "$2^{160}$",
        },
      ],
      correctOptionId: "c",
      explanation: "Theo birthday bound, tìm va chạm chỉ cần khoảng $2^{128}$ phép thử, trong khi tìm tiền ảnh cần khoảng $2^{256}$.",
      source: "/references/blockchain-session-3-slides.pdf#page=7",
    },
    {
      id: "bc-s3-q07",
      prompt: "Vì sao slide nói collision resistance quyết định mức an toàn của hàm băm?",
      options: [
        {
          id: "a",
          text: "Vì tìm va chạm cần khoảng $2^{256}$ phép thử, khó hơn tìm tiền ảnh nên là mắt xích mạnh nhất",
        },
        {
          id: "b",
          text: "Vì collision resistance là tính chất duy nhất mà Proof-of-Work cần dùng tới",
        },
        {
          id: "c",
          text: "Vì nếu kháng va chạm thì hàm băm cũng giải mã ngược được khi có khóa",
        },
        {
          id: "d",
          text: "Vì tìm va chạm chỉ cần khoảng $2^{128}$ phép thử, dễ hơn tìm tiền ảnh nên là mắt xích yếu nhất",
        },
      ],
      correctOptionId: "d",
      explanation: "Collision is the weakest link → it sets the security level. Va chạm (~$2^{128}$) dễ hơn tiền ảnh (~$2^{256}$), nên SHA-256 được xem là an toàn khoảng 128 bit.",
      source: "/references/blockchain-session-3-slides.pdf#page=7",
    },
    {
      id: "bc-s3-q08",
      prompt: "Theo slide, ngay cả với khoảng $10^{18}$ băm/giây của toàn mạng Bitcoin, tìm va chạm SHA-256 mất bao lâu và kết luận là gì?",
      options: [
        {
          id: "a",
          text: "Khoảng $10^{13}$ năm: bất khả thi trên thực tế, nhưng không phải bất khả về lý thuyết",
        },
        {
          id: "b",
          text: "Khoảng $10^{13}$ năm, nên về mặt toán học SHA-256 không thể có cặp va chạm nào",
        },
        {
          id: "c",
          text: "Khoảng 10 năm, nên Bitcoin buộc phải đổi sang một hàm băm khác trong thập kỷ tới",
        },
        {
          id: "d",
          text: "Khoảng $1.4 \\times 10^{10}$ năm, đúng bằng tuổi vũ trụ hiện nay",
        },
      ],
      correctOptionId: "a",
      explanation: "$2^{128} \\approx 3.4 \\times 10^{38}$ phép thử chia cho $10^{18}$/giây ≈ $10^{13}$ năm, lớn hơn nhiều tuổi vũ trụ ($1.4 \\times 10^{10}$ năm). Slide nhấn mạnh: infeasible, not impossible. Va chạm vẫn tồn tại vì đầu vào vô hạn còn đầu ra hữu hạn.",
      source: "/references/blockchain-session-3-slides.pdf#page=8",
    },
    {
      id: "bc-s3-q09",
      prompt: "Theo slide, $2^{128}$ xấp xỉ bao nhiêu phép thử?",
      options: [
        {
          id: "a",
          text: "$3.4 \\times 10^{38}$",
        },
        {
          id: "b",
          text: "$1.158 \\times 10^{77}$",
        },
        {
          id: "c",
          text: "$1.4 \\times 10^{10}$",
        },
        {
          id: "d",
          text: "$1.8 \\times 10^{19}$",
        },
      ],
      correctOptionId: "a",
      explanation: "$2^{128} \\approx 3.4 \\times 10^{38}$. Con số $1.158 \\times 10^{77}$ là order n của secp256k1 (≈ $2^{256}$), còn $1.4 \\times 10^{10}$ là tuổi vũ trụ tính bằng năm.",
      source: "/references/blockchain-session-3-slides.pdf#page=8",
    },
    {
      id: "bc-s3-q10",
      prompt: "Băm \"Blockchain 2026\" và \"blockchain 2026\" (chỉ khác một chữ hoa) cho kết quả thế nào, và slide rút ra điều gì?",
      options: [
        {
          id: "a",
          text: "Hai digest chỉ khác ký tự đầu tiên, nên có thể dò dần từng ký tự của đầu vào",
        },
        {
          id: "b",
          text: "Hai digest khác hoàn toàn; không có kiểu \"nóng dần\" để dò ra đầu vào",
        },
        {
          id: "c",
          text: "Hai digest giống hệt nhau vì SHA-256 không phân biệt chữ hoa và chữ thường",
        },
        {
          id: "d",
          text: "Hai digest khác đúng một byte, tương ứng với ký tự đầu vào bị đổi",
        },
      ],
      correctOptionId: "b",
      explanation: "Demo cho ra 73a4b2…e91f và f0c81d…207a. One flipped letter → completely different digest; no partial match, no \"getting warmer\".",
      source: "/references/blockchain-session-3-slides.pdf#page=9",
    },
    {
      id: "bc-s3-q11",
      prompt: "Bitcoin dùng hàm băm nào cho block và giao dịch?",
      options: [
        {
          id: "a",
          text: "Keccak-256, giống như Ethereum",
        },
        {
          id: "b",
          text: "SHA3-256 theo chuẩn NIST",
        },
        {
          id: "c",
          text: "SHA-256 áp dụng hai lần (double SHA-256)",
        },
        {
          id: "d",
          text: "RIPEMD-160 áp dụng hai lần",
        },
      ],
      correctOptionId: "c",
      explanation: "Bảng họ hàm băm ghi: SHA-256 (SHA-2) — Bitcoin (double SHA-256), TLS certs. RIPEMD-160 chỉ dùng khi tạo địa chỉ Bitcoin.",
      source: "/references/blockchain-session-3-slides.pdf#page=10",
    },
    {
      id: "bc-s3-q12",
      prompt: "Phát biểu nào đúng về hàm keccak256 trong Solidity?",
      options: [
        {
          id: "a",
          text: "Là tên gọi khác của SHA3-256 chuẩn NIST, luôn cho cùng một digest như nhau",
        },
        {
          id: "b",
          text: "Là Keccak-256, khác SHA3-256 chuẩn NIST ở padding nên ra digest khác",
        },
        {
          id: "c",
          text: "Là SHA-256 áp dụng hai lần, giống cách Bitcoin băm block",
        },
        {
          id: "d",
          text: "Là RIPEMD-160 được mở rộng đầu ra lên 256 bit",
        },
      ],
      correctOptionId: "b",
      explanation: "Đây là \"bẫy phỏng vấn kinh điển\" trên slide: Ethereum's keccak256 is not NIST SHA3-256 (padding differs).",
      source: "/references/blockchain-session-3-slides.pdf#page=10",
    },
    {
      id: "bc-s3-q13",
      prompt: "Theo bảng các họ hàm băm, RIPEMD-160 được dùng ở đâu?",
      options: [
        {
          id: "a",
          text: "Băm header block Bitcoin để làm PoW",
        },
        {
          id: "b",
          text: "Tạo địa chỉ Ethereum dài 20 byte",
        },
        {
          id: "c",
          text: "Tạo địa chỉ Bitcoin dài 160 bit",
        },
        {
          id: "d",
          text: "Ký giao dịch trên đường cong secp256k1",
        },
      ],
      correctOptionId: "c",
      explanation: "RIPEMD-160 — Bitcoin addresses (160-bit). Địa chỉ Ethereum lấy 20 byte cuối của Keccak-256, không dùng RIPEMD-160.",
      source: "/references/blockchain-session-3-slides.pdf#page=10",
    },
    {
      id: "bc-s3-q14",
      prompt: "Điều kiện PoW $H(block \\| nonce) < target$ dựa vào tính chất nào, và vì thế thợ đào chỉ có cách nào?",
      options: [
        {
          id: "a",
          text: "Collision resistance, nên chỉ cần tìm hai block có cùng giá trị băm",
        },
        {
          id: "b",
          text: "Avalanche effect, nên có thể dò nonce theo hướng digest \"nóng dần\"",
        },
        {
          id: "c",
          text: "Second-preimage resistance, nên phải sửa lại block liền trước",
        },
        {
          id: "d",
          text: "Preimage resistance, nên chỉ có thể brute force thử từng nonce",
        },
      ],
      correctOptionId: "d",
      explanation: "Bảng \"Where hashes live\": PoW: H(block‖nonce) < target — preimage → brute force only. Không có đường tắt để chọn nonce cho digest nhỏ.",
      source: "/references/blockchain-session-3-slides.pdf#page=11",
    },
    {
      id: "bc-s3-q15",
      prompt: "Theo slide, transaction ID (txid) dựa chủ yếu vào tính chất nào của hàm băm?",
      options: [
        {
          id: "a",
          text: "Preimage resistance",
        },
        {
          id: "b",
          text: "Collision resistance",
        },
        {
          id: "c",
          text: "Hiding và binding",
        },
        {
          id: "d",
          text: "Fixed size",
        },
      ],
      correctOptionId: "b",
      explanation: "Transaction ID — collision. Nếu tìm được va chạm, hai giao dịch khác nhau có thể có cùng txid.",
      source: "/references/blockchain-session-3-slides.pdf#page=11",
    },
    {
      id: "bc-s3-q16",
      prompt: "Cơ chế commit-reveal dùng hàm băm để đạt hai tính chất nào?",
      options: [
        {
          id: "a",
          text: "Preimage và avalanche",
        },
        {
          id: "b",
          text: "Collision và fixed size",
        },
        {
          id: "c",
          text: "Hiding và binding",
        },
        {
          id: "d",
          text: "Deterministic và fast forward",
        },
      ],
      correctOptionId: "c",
      explanation: "Commit-reveal / cam kết — hiding + binding: bản cam kết che giấu giá trị (hiding) và người cam kết không đổi được giá trị sau đó (binding).",
      source: "/references/blockchain-session-3-slides.pdf#page=11",
    },
    {
      id: "bc-s3-q17",
      prompt: "Liên kết block bằng prev-hash dựa vào những tính chất nào?",
      options: [
        {
          id: "a",
          text: "Second-preimage resistance và collision resistance",
        },
        {
          id: "b",
          text: "Preimage resistance và avalanche effect của hàm băm",
        },
        {
          id: "c",
          text: "Hiding và binding như trong cơ chế commit-reveal",
        },
        {
          id: "d",
          text: "Fixed size và fast forward của hàm băm",
        },
      ],
      correctOptionId: "a",
      explanation: "Block linking (prev-hash) — 2nd-preimage + collision: kẻ tấn công không được tạo ra block khác có cùng băm với block đã được tham chiếu.",
      source: "/references/blockchain-session-3-slides.pdf#page=11",
    },
    {
      id: "bc-s3-q18",
      prompt: "Theo slide, hàm băm và cơ chế đồng thuận lần lượt đóng góp điều gì?",
      options: [
        {
          id: "a",
          text: "Băm cho tamper-resistance (chi phí để sửa), đồng thuận thêm tamper-evidence (phát hiện sửa)",
        },
        {
          id: "b",
          text: "Băm cho cả hai, còn đồng thuận chỉ để chọn ai được đào block tiếp theo",
        },
        {
          id: "c",
          text: "Đồng thuận cho tamper-evidence, còn chữ ký số cho tamper-resistance",
        },
        {
          id: "d",
          text: "Băm cho tamper-evidence (phát hiện sửa), đồng thuận thêm tamper-resistance (chi phí để sửa)",
        },
      ],
      correctOptionId: "d",
      explanation: "Bảng trên slide: Hashing gives tamper-evidence (detect); consensus adds tamper-resistance cost. Băm giúp phát hiện, đồng thuận làm việc sửa trở nên quá tốn kém.",
      source: "/references/blockchain-session-3-slides.pdf#page=13",
    },
    {
      id: "bc-s3-q19",
      prompt: "Kẻ tấn công sửa 1 byte trong block k. Điều gì xảy ra?",
      options: [
        {
          id: "a",
          text: "Băm block k đổi, prev-hash ở block k+1 không khớp; phải đào lại mọi block sau",
        },
        {
          id: "b",
          text: "Chỉ block k bị từ chối, các block phía sau vẫn hợp lệ như cũ",
        },
        {
          id: "c",
          text: "Chỉ cần đào lại riêng block k+1 vì Merkle root của nó tự cập nhật theo",
        },
        {
          id: "d",
          text: "Không có gì thay đổi nếu kẻ tấn công giữ nguyên nonce của block k",
        },
      ],
      correctOptionId: "a",
      explanation: "Change 1 byte in block k → its hash changes → block k+1's stored prev-hash no longer matches. Kẻ tấn công phải đào lại mọi block sau trong khi chuỗi trung thực vẫn dài thêm.",
      source: "/references/blockchain-session-3-slides.pdf#page=13",
    },
    {
      id: "bc-s3-q20",
      prompt: "Theo gợi ý của slide think-pair-share, nếu tìm va chạm SHA-256 trở nên dễ thì có thể tấn công Bitcoin thế nào?",
      options: [
        {
          id: "a",
          text: "Tạo hai giao dịch trùng txid, hoặc một block giả có cùng băm header",
        },
        {
          id: "b",
          text: "Suy ra private key trực tiếp từ địa chỉ Bitcoin của nạn nhân",
        },
        {
          id: "c",
          text: "Đảo ngược digest để đọc nội dung các giao dịch đã mã hóa",
        },
        {
          id: "d",
          text: "Giả mạo chữ ký ECDSA của người khác mà không cần biết nonce k",
        },
      ],
      correctOptionId: "a",
      explanation: "Hint: two txs sharing one txid • a fake block with the same header hash. Va chạm phá các chỗ dùng collision resistance như txid và liên kết block.",
      source: "/references/blockchain-session-3-slides.pdf#page=14",
    },
    {
      id: "bc-s3-q21",
      prompt: "Nút cha trong cây Merkle được tính như thế nào?",
      options: [
        {
          id: "a",
          text: "$H(left) \\oplus H(right)$: XOR hai giá trị băm con",
        },
        {
          id: "b",
          text: "$H(left) + H(right)$: cộng hai giá trị băm như số nguyên",
        },
        {
          id: "c",
          text: "$H(left \\| right)$: băm của nút trái nối với nút phải",
        },
        {
          id: "d",
          text: "Băm của toàn bộ giao dịch trong block, giống nhau ở mọi nút",
        },
      ],
      correctOptionId: "c",
      explanation: "Leaves = H(tx₁), H(tx₂), …; Parent = H(left ‖ right). Lặp lên tới một Merkle root.",
      source: "/references/blockchain-session-3-slides.pdf#page=16",
    },
    {
      id: "bc-s3-q22",
      prompt: "Khi một tầng của cây Merkle có số nút lẻ, quy tắc của Bitcoin là gì?",
      options: [
        {
          id: "a",
          text: "Bỏ nút lẻ khỏi tầng đó rồi đi tiếp",
        },
        {
          id: "b",
          text: "Nhân đôi nút cuối rồi ghép nó với chính nó",
        },
        {
          id: "c",
          text: "Đưa thẳng nút lẻ lên làm Merkle root",
        },
        {
          id: "d",
          text: "Ghép nút lẻ với nút đầu tiên của tầng đó",
        },
      ],
      correctOptionId: "b",
      explanation: "Odd node at a level → duplicate it (Bitcoin rule). Lab 3.2 cũng yêu cầu merkle_root nhân đôi nút cuối khi tầng lẻ.",
      source: "/references/blockchain-session-3-slides.pdf#page=16",
    },
    {
      id: "bc-s3-q23",
      prompt: "Merkle root dài bao nhiêu và cam kết cho những gì?",
      options: [
        {
          id: "a",
          text: "32 byte, chỉ cam kết cho giao dịch đầu tiên (coinbase) của block",
        },
        {
          id: "b",
          text: "20 byte, cam kết cho toàn bộ giao dịch như một địa chỉ",
        },
        {
          id: "c",
          text: "Dài bằng tổng các giao dịch, nên cam kết cho từng byte",
        },
        {
          id: "d",
          text: "32 byte, cam kết cho toàn bộ giao dịch: sửa bất kỳ tx nào thì root đổi",
        },
      ],
      correctOptionId: "d",
      explanation: "Repeat up to a single Merkle root (32 bytes). The root commits to ALL transactions — change any tx → root changes.",
      source: "/references/blockchain-session-3-slides.pdf#page=16",
    },
    {
      id: "bc-s3-q24",
      prompt: "Cây Merkle có 8 lá. Để chứng minh Tx5 nằm trong block, cần cung cấp những băm anh em (sibling) nào?",
      options: [
        {
          id: "a",
          text: "H4, H(5-6), H(1-4)",
        },
        {
          id: "b",
          text: "H6, H(7-8), H(1-4)",
        },
        {
          id: "c",
          text: "H6, H(5-6), H(5-8)",
        },
        {
          id: "d",
          text: "H5, H(7-8), H(1-4)",
        },
      ],
      correctOptionId: "b",
      explanation: "Người kiểm tính H5 → H(5-6) nhờ H6 → H(5-8) nhờ H(7-8) → ROOT nhờ H(1-4), rồi so với root. 3 băm = $\\log_2 8$. H5 tự tính được từ Tx5 nên không cần gửi.",
      source: "/references/blockchain-session-3-slides.pdf#page=17",
    },
    {
      id: "bc-s3-q25",
      prompt: "Block có 1,024 giao dịch. Merkle proof cho một giao dịch gồm bao nhiêu băm và khoảng bao nhiêu byte?",
      options: [
        {
          id: "a",
          text: "10 băm, khoảng 640 byte",
        },
        {
          id: "b",
          text: "1,024 băm, khoảng 32 KB",
        },
        {
          id: "c",
          text: "10 băm, khoảng 320 byte",
        },
        {
          id: "d",
          text: "32 băm, khoảng 1,024 byte",
        },
      ],
      correctOptionId: "c",
      explanation: "Proof size = $\\log_2(n)$ hashes. $\\log_2 1024 = 10$, mỗi băm 32 byte nên 10 × 32 = 320 byte, không cần tải cả block.",
      source: "/references/blockchain-session-3-slides.pdf#page=18",
    },
    {
      id: "bc-s3-q26",
      prompt: "Với $2^{16} = 65,536$ giao dịch, một Merkle proof có kích thước khoảng bao nhiêu?",
      options: [
        {
          id: "a",
          text: "16 băm, khoảng 256 byte",
        },
        {
          id: "b",
          text: "16 băm, khoảng 512 byte",
        },
        {
          id: "c",
          text: "256 băm, khoảng 8 KB",
        },
        {
          id: "d",
          text: "65,536 băm, khoảng 2 MB",
        },
      ],
      correctOptionId: "b",
      explanation: "$\\log_2 2^{16} = 16$ băm × 32 byte = 512 byte, đúng với bảng trên slide 18.",
      source: "/references/blockchain-session-3-slides.pdf#page=18",
    },
    {
      id: "bc-s3-q27",
      prompt: "Lab 3.2, câu Q3: với n = 1,000,000 giao dịch, một proof chứa bao nhiêu giá trị băm?",
      options: [
        {
          id: "a",
          text: "Khoảng 1,000, bằng căn bậc hai của n",
        },
        {
          id: "b",
          text: "Khoảng 6, bằng số chữ số của n",
        },
        {
          id: "c",
          text: "Khoảng 40, vì mỗi tầng cần hai băm",
        },
        {
          id: "d",
          text: "Khoảng 20, vì $2^{20} \\approx 1,000,000$",
        },
      ],
      correctOptionId: "d",
      explanation: "1,000,000 txs → 20 hashes (~640 bytes). Mỗi tầng chỉ cần một băm anh em, số tầng là $\\log_2 n \\approx 20$.",
      source: "/references/blockchain-session-3-slides.pdf#page=18",
    },
    {
      id: "bc-s3-q28",
      prompt: "Vì sao Merkle proof giúp kiểm tra tư cách thành viên (membership) rất rẻ?",
      options: [
        {
          id: "a",
          text: "Kích thước proof luôn cố định 32 byte, bất kể block có bao nhiêu giao dịch",
        },
        {
          id: "b",
          text: "Kích thước proof chỉ tăng theo $\\log_2 n$, nên không cần tải cả block",
        },
        {
          id: "c",
          text: "Kích thước proof tăng tuyến tính theo n, nhưng mỗi băm rất nhỏ",
        },
        {
          id: "d",
          text: "Người kiểm tin vào chữ ký của thợ đào nên không cần băm lại gì",
        },
      ],
      correctOptionId: "b",
      explanation: "Verify membership without downloading the block. Từ 1,024 lên 1,000,000 giao dịch, proof chỉ tăng từ 10 lên 20 băm.",
      source: "/references/blockchain-session-3-slides.pdf#page=18",
    },
    {
      id: "bc-s3-q29",
      prompt: "Ví nhẹ SPV kiểm tra một giao dịch bằng cách nào?",
      options: [
        {
          id: "a",
          text: "Tải toàn bộ blockchain rồi tìm giao dịch trong từng block",
        },
        {
          id: "b",
          text: "Hỏi một sàn giao dịch tập trung xác nhận hộ",
        },
        {
          id: "c",
          text: "Kiểm chữ ký của thợ đào đặt trên giao dịch đó",
        },
        {
          id: "d",
          text: "Chỉ dùng header các block cùng Merkle proof của giao dịch",
        },
      ],
      correctOptionId: "d",
      explanation: "SPV light wallets — verify a tx with just block headers + proof. Header chứa Merkle root, proof nối giao dịch lên root đó.",
      source: "/references/blockchain-session-3-slides.pdf#page=19",
    },
    {
      id: "bc-s3-q30",
      prompt: "Dùng Merkle tree cho airdrop (OpenZeppelin MerkleProof) mang lại lợi ích gì?",
      options: [
        {
          id: "a",
          text: "Lưu toàn bộ danh sách địa chỉ on-chain để bất kỳ ai cũng kiểm tra được",
        },
        {
          id: "b",
          text: "Chỉ cần lưu một root on-chain làm allowlist rẻ cho hàng nghìn địa chỉ",
        },
        {
          id: "c",
          text: "Mã hóa danh sách để không ai biết địa chỉ nào được nhận",
        },
        {
          id: "d",
          text: "Cho phép admin sửa allowlist bất cứ lúc nào mà không cần đổi root",
        },
      ],
      correctOptionId: "b",
      explanation: "Airdrops — OpenZeppelin MerkleProof, one root = cheap allowlist of thousands. Lưu 32 byte thay vì cả danh sách nên tiết kiệm gas.",
      source: "/references/blockchain-session-3-slides.pdf#page=19",
    },
    {
      id: "bc-s3-q31",
      prompt: "Ứng dụng nào KHÔNG nằm trong danh sách \"Where Merkle trees live\" của slide?",
      options: [
        {
          id: "a",
          text: "Proof-of-reserves của sàn CEX",
        },
        {
          id: "b",
          text: "Sinh nonce k tất định khi ký ECDSA",
        },
        {
          id: "c",
          text: "Rollup cam kết trạng thái L2 lên L1",
        },
        {
          id: "d",
          text: "State trie của Ethereum cho light client",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide liệt kê SPV, Ethereum state trie, airdrop, rollup và CEX proof-of-reserves. Nonce k tất định là RFC 6979, thuộc phần chữ ký.",
      source: "/references/blockchain-session-3-slides.pdf#page=19",
    },
    {
      id: "bc-s3-q76",
      prompt: "Theo slide \"Where Merkle trees live\", Ethereum dùng cấu trúc nào để light client kiểm tra trạng thái (state)?",
      options: [
        {
          id: "a",
          text: "Cây Merkle nhị phân chỉ trên danh sách giao dịch, giống hệt Bitcoin",
        },
        {
          id: "b",
          text: "Bloom filter trong header, light client không cần proof nào",
        },
        {
          id: "c",
          text: "State trie dạng Merkle-Patricia, cho phép proof gửi tới light client",
        },
        {
          id: "d",
          text: "Danh sách UTXO được băm tuần tự rồi ghi vào header của block",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 19: Ethereum state trie, Merkle-Patricia proofs for light clients. Ethereum dùng mô hình account nên cam kết cả trạng thái, không chỉ danh sách giao dịch như Bitcoin.",
      source: "/references/blockchain-session-3-slides.pdf#page=19",
    },
    {
      id: "bc-s3-q32",
      prompt: "Theo phần \"ECC in 10 minutes\", khóa công khai Q quan hệ với khóa bí mật d như thế nào?",
      options: [
        {
          id: "a",
          text: "$Q = H(d)$, nên có thể tính ngược ra d bằng một bảng tra đủ lớn",
        },
        {
          id: "b",
          text: "$d = Q \\cdot G$, nên khóa bí mật suy ra được từ khóa công khai",
        },
        {
          id: "c",
          text: "$Q = d \\cdot G$; từ Q tìm lại d là bài toán logarit rời rạc, bất khả thi",
        },
        {
          id: "d",
          text: "$Q = d + G$, an toàn nhờ d dài 512 bit nên không thể dò hết",
        },
      ],
      correctOptionId: "c",
      explanation: "Public key Q = d·G — fast to compute; Q → d = discrete log problem ≈ $2^{128}$ ops — infeasible. Con đường một chiều này chính là mô hình an toàn của ví.",
      source: "/references/blockchain-session-3-slides.pdf#page=22",
    },
    {
      id: "bc-s3-q77",
      prompt: "Trong \"ECC in 10 minutes\", G là gì và phép $d \\cdot G$ được thực hiện bằng gì?",
      options: [
        {
          id: "a",
          text: "G là điểm cơ sở cố định của đường cong; $d \\cdot G$ là cộng điểm lặp lại",
        },
        {
          id: "b",
          text: "G là khóa công khai chung của mạng; $d \\cdot G$ là nhân số nguyên mod p",
        },
        {
          id: "c",
          text: "G được chọn ngẫu nhiên cho mỗi ví; $d \\cdot G$ là băm G lặp lại d lần",
        },
        {
          id: "d",
          text: "G là phần tử sinh của trường số; $d \\cdot G$ là lũy thừa modulo như RSA",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 22: các điểm trên đường cong với phép \"point addition\", base point G cố định. Q = d·G là cộng G với chính nó d lần (scalar multiplication), làm nhanh bằng double-and-add.",
      source: "/references/blockchain-session-3-slides.pdf#page=22",
    },
    {
      id: "bc-s3-q78",
      prompt: "Slide 22 ước lượng chi phí tìm lại d khi biết Q là bao nhiêu, và rút ra kết luận gì?",
      options: [
        {
          id: "a",
          text: "Khoảng $2^{256}$ phép tính, nhưng giảm còn $2^{64}$ khi biết thêm G",
        },
        {
          id: "b",
          text: "Khoảng $2^{64}$ phép tính, đủ khả thi nên ví phải đổi khóa định kỳ",
        },
        {
          id: "c",
          text: "Khoảng $2^{128}$ phép tính, chỉ an toàn khi d nằm trong hardware wallet",
        },
        {
          id: "d",
          text: "Khoảng $2^{128}$ phép tính, bất khả thi; chiều một chiều này là nền an toàn của ví",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 22: Q → d = discrete log problem, khoảng $2^{128}$ ops, infeasible. \"This one-way street IS the wallet security model\": an toàn đến từ toán học, không phụ thuộc nơi cất d.",
      source: "/references/blockchain-session-3-slides.pdf#page=22",
    },
    {
      id: "bc-s3-q33",
      prompt: "Phương trình của đường cong secp256k1 là gì?",
      options: [
        {
          id: "a",
          text: "$y^2 = x^3 - 3x + b$",
        },
        {
          id: "b",
          text: "$x^2 + y^2 = 1 + d x^2 y^2$",
        },
        {
          id: "c",
          text: "$y^2 = x^3 + 7x$",
        },
        {
          id: "d",
          text: "$y^2 = x^3 + 7$",
        },
      ],
      correctOptionId: "d",
      explanation: "secp256k1: $y^2 = x^3 + 7$ (a = 0, b = 7), field prime $p = 2^{256} - 2^{32} - 977$.",
      source: "/references/blockchain-session-3-slides.pdf#page=23",
    },
    {
      id: "bc-s3-q34",
      prompt: "Vì sao slide nói \"gần như mọi số 256 bit\" đều là private key hợp lệ trên secp256k1?",
      options: [
        {
          id: "a",
          text: "Vì mọi số 256 bit đều là số nguyên tố nên đều dùng làm khóa được",
        },
        {
          id: "b",
          text: "Vì cofactor $h = 1$ cho phép chọn cả $d = 0$ làm khóa",
        },
        {
          id: "c",
          text: "Vì field prime p bằng đúng $2^{256}$ nên mọi số 256 bit đều nằm trong miền khóa",
        },
        {
          id: "d",
          text: "Vì khóa chỉ cần nằm trong $[1, n-1]$, mà order n rất gần $2^{256}$",
        },
      ],
      correctOptionId: "d",
      explanation: "d ∈ [1, n−1]. Order n là số nguyên tố ≈ $1.158 \\times 10^{77}$, chỉ nhỏ hơn $2^{256}$ một chút, nên gần như mọi số 256 bit đều hợp lệ.",
      source: "/references/blockchain-session-3-slides.pdf#page=23",
    },
    {
      id: "bc-s3-q35",
      prompt: "secp256k1 cho mức an toàn khoảng bao nhiêu bit và được dùng ở đâu?",
      options: [
        {
          id: "a",
          text: "Khoảng 256 bit; chỉ dùng cho Bitcoin",
        },
        {
          id: "b",
          text: "Khoảng 128 bit; dùng cho Bitcoin và tài khoản EOA của Ethereum",
        },
        {
          id: "c",
          text: "Khoảng 128 bit; dùng cho chữ ký validator Ethereum PoS",
        },
        {
          id: "d",
          text: "Khoảng 160 bit; dùng cho Solana, TON và Cardano",
        },
      ],
      correctOptionId: "b",
      explanation: "Security ~128-bit. Same curve for Bitcoin and Ethereum EOAs (SEC2 standard). Validator Ethereum PoS dùng BLS12-381.",
      source: "/references/blockchain-session-3-slides.pdf#page=23",
    },
    {
      id: "bc-s3-q36",
      prompt: "Solana, TON và Cardano dùng đường cong và loại chữ ký nào?",
      options: [
        {
          id: "a",
          text: "secp256k1 với ECDSA",
        },
        {
          id: "b",
          text: "BLS12-381 với chữ ký BLS",
        },
        {
          id: "c",
          text: "ed25519 với EdDSA (tất định)",
        },
        {
          id: "d",
          text: "secp256k1 với Schnorr",
        },
      ],
      correctOptionId: "c",
      explanation: "Bảng \"Curves in the wild\": ed25519 — Solana, TON, Cardano — EdDSA (deterministic).",
      source: "/references/blockchain-session-3-slides.pdf#page=24",
    },
    {
      id: "bc-s3-q79",
      prompt: "Theo bảng \"Curves in the wild\", BLS12-381 được dùng ở đâu và vì sao?",
      options: [
        {
          id: "a",
          text: "Bitcoin Taproot, vì chữ ký Schnorr trên đường cong này gộp được multisig",
        },
        {
          id: "b",
          text: "Validator Ethereum PoS, vì chữ ký BLS gộp được (aggregatable)",
        },
        {
          id: "c",
          text: "Solana và Cardano, vì EdDSA trên đường cong này ký tất định",
        },
        {
          id: "d",
          text: "Ethereum EOA, vì ecrecover cần đường cong này để khôi phục địa chỉ",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 24: BLS12-381 → Ethereum PoS validators → BLS (aggregatable). Taproot dùng Schnorr trên secp256k1, Solana/Cardano dùng ed25519, EOA dùng ECDSA trên secp256k1.",
      source: "/references/blockchain-session-3-slides.pdf#page=24",
    },
    {
      id: "bc-s3-q37",
      prompt: "Khi ký ECDSA, thành phần s được tính theo công thức nào?",
      options: [
        {
          id: "a",
          text: "$s = k(e + r \\cdot d) \\bmod n$",
        },
        {
          id: "b",
          text: "$s = d^{-1}(e + r \\cdot k) \\bmod n$",
        },
        {
          id: "c",
          text: "$s = k^{-1}(e + r \\cdot d) \\bmod n$",
        },
        {
          id: "d",
          text: "$s = k^{-1}(e - r \\cdot d) \\bmod p$",
        },
      ],
      correctOptionId: "c",
      explanation: "Bước 4: $s = k^{-1} \\cdot (e + r \\cdot d) \\bmod n$, với $e = H(m)$, k là nonce và d là khóa bí mật. Nếu s = 0 thì chọn k mới.",
      source: "/references/blockchain-session-3-slides.pdf#page=26",
    },
    {
      id: "bc-s3-q38",
      prompt: "Trong ECDSA, thành phần r của chữ ký được tính thế nào?",
      options: [
        {
          id: "a",
          text: "$R = d \\cdot G$ rồi $r = R.x \\bmod n$",
        },
        {
          id: "b",
          text: "$r = H(m) \\bmod n$, tức băm thông điệp rút gọn theo n",
        },
        {
          id: "c",
          text: "$R = k \\cdot Q$ rồi $r = R.y \\bmod p$",
        },
        {
          id: "d",
          text: "$R = k \\cdot G$ rồi $r = R.x \\bmod n$",
        },
      ],
      correctOptionId: "d",
      explanation: "Bước 3: R = k·G; r = R.x mod n (if r = 0, pick new k). Dùng d·G sẽ cho ra khóa công khai Q, không phải R.",
      source: "/references/blockchain-session-3-slides.pdf#page=26",
    },
    {
      id: "bc-s3-q39",
      prompt: "Quy tắc low-s (EIP-2) yêu cầu gì và nhằm mục đích gì?",
      options: [
        {
          id: "a",
          text: "Giữ $s \\le n/2$ để chặn signature malleability",
        },
        {
          id: "b",
          text: "Giữ s nhỏ để chữ ký ngắn hơn và tốn ít gas hơn",
        },
        {
          id: "c",
          text: "Buộc $s \\ge n/2$ để chống dùng lại nonce k",
        },
        {
          id: "d",
          text: "Giữ $s \\le n/2$ để khôi phục được khóa công khai",
        },
      ],
      correctOptionId: "a",
      explanation: "Low-s rule (EIP-2): keep s ≤ n/2 → blocks signature malleability. Nếu (r, s) hợp lệ thì (r, n − s) cũng hợp lệ, nên chỉ chấp nhận nửa dưới.",
      source: "/references/blockchain-session-3-slides.pdf#page=26",
    },
    {
      id: "bc-s3-q80",
      prompt: "Ở bước 2 của ECDSA signing, slide yêu cầu nonce k phải như thế nào?",
      options: [
        {
          id: "a",
          text: "Công khai kèm chữ ký để người kiểm tính lại được điểm R",
        },
        {
          id: "b",
          text: "Tái dùng được an toàn, miễn là hai thông điệp ký khác nhau",
        },
        {
          id: "c",
          text: "Bằng $e = H(m)$ để bỏ bước sinh số ngẫu nhiên khi ký",
        },
        {
          id: "d",
          text: "Nằm trong $[1, n-1]$, duy nhất cho mỗi chữ ký và phải giữ bí mật",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 26: k = random nonce in [1, n-1], MUST be unique & secret. Lộ k hoặc dùng lại k đều làm lộ khóa d (slide 28); RFC 6979 sinh k tất định nhưng vẫn duy nhất và bí mật.",
      source: "/references/blockchain-session-3-slides.pdf#page=26",
    },
    {
      id: "bc-s3-q40",
      prompt: "Khi kiểm chữ ký ECDSA, với $w = s^{-1} \\bmod n$, $u_1 = e \\cdot w$, $u_2 = r \\cdot w$, điểm P và điều kiện hợp lệ là gì?",
      options: [
        {
          id: "a",
          text: "$P = u_1 \\cdot G + u_2 \\cdot Q$; hợp lệ khi $P.x \\bmod n = r$",
        },
        {
          id: "b",
          text: "$P = u_1 \\cdot G + u_2 \\cdot d$; hợp lệ khi $P.x \\bmod n = s$",
        },
        {
          id: "c",
          text: "$P = s \\cdot G - r \\cdot Q$; hợp lệ khi $P.y = e$",
        },
        {
          id: "d",
          text: "$P = k \\cdot G$; hợp lệ khi $P.x \\bmod n = r$",
        },
      ],
      correctOptionId: "a",
      explanation: "Bước 5–6: P = u1·G + u2·Q; valid ⇔ P.x mod n == r. Người kiểm không có d hay k, chỉ có khóa công khai Q.",
      source: "/references/blockchain-session-3-slides.pdf#page=27",
    },
    {
      id: "bc-s3-q41",
      prompt: "Người kiểm chữ ký ECDSA cần những gì?",
      options: [
        {
          id: "a",
          text: "Khóa bí mật d, để tính lại s rồi so với chữ ký nhận được",
        },
        {
          id: "b",
          text: "Khóa công khai Q, thông điệp m và chữ ký (r, s)",
        },
        {
          id: "c",
          text: "Nonce k đã dùng lúc ký để tính lại R",
        },
        {
          id: "d",
          text: "Seed BIP39 của người ký để sinh lại khóa",
        },
      ],
      correctOptionId: "b",
      explanation: "Verification uses only the public key — never d. Bước đầu tiên là kiểm r, s nằm trong [1, n−1].",
      source: "/references/blockchain-session-3-slides.pdf#page=27",
    },
    {
      id: "bc-s3-q42",
      prompt: "Dùng lại cùng nonce k cho hai chữ ký trên hai thông điệp khác nhau dẫn tới điều gì?",
      options: [
        {
          id: "a",
          text: "Hai chữ ký trùng nhau nên giao dịch thứ hai bị mạng từ chối",
        },
        {
          id: "b",
          text: "Lộ thông điệp gốc m vì chữ ký có chứa giá trị băm của nó",
        },
        {
          id: "c",
          text: "Chữ ký chỉ trở nên malleable, còn khóa bí mật d vẫn hoàn toàn an toàn",
        },
        {
          id: "d",
          text: "Từ $s_1 - s_2 = k^{-1}(e_1 - e_2)$ giải ra k, rồi suy ra khóa bí mật d",
        },
      ],
      correctOptionId: "d",
      explanation: "Reuse k → two linear equations → solve for private key d. Có k thì từ $s = k^{-1}(e + r d)$ giải ngay ra d.",
      source: "/references/blockchain-session-3-slides.pdf#page=28",
    },
    {
      id: "bc-s3-q43",
      prompt: "Theo slide, sự cố Sony PS3 năm 2010 xảy ra vì đâu?",
      options: [
        {
          id: "a",
          text: "Dùng SHA-1 nên bị kẻ tấn công tạo va chạm",
        },
        {
          id: "b",
          text: "Dùng nonce k không đổi khi ký, làm lộ master key",
        },
        {
          id: "c",
          text: "Lưu seed phrase của máy trên một server công khai",
        },
        {
          id: "d",
          text: "Dùng đường cong ed25519 với tham số sai",
        },
      ],
      correctOptionId: "b",
      explanation: "Sony PS3 (2010): constant k → master key extracted. Ví Bitcoin có RNG lỗi cũng bị rút sạch vì cùng lý do.",
      source: "/references/blockchain-session-3-slides.pdf#page=28",
    },
    {
      id: "bc-s3-q44",
      prompt: "RFC 6979 khắc phục \"bẫy nonce\" như thế nào?",
      options: [
        {
          id: "a",
          text: "Sinh k từ một bộ RNG phần cứng mạnh hơn cho mỗi lần ký",
        },
        {
          id: "b",
          text: "Bỏ hẳn nonce k khỏi thuật toán ký ECDSA",
        },
        {
          id: "c",
          text: "Đặt $k = d$ để không phải giữ thêm bí mật nào",
        },
        {
          id: "d",
          text: "Sinh k tất định từ (d, m), nên không cần RNG lúc ký",
        },
      ],
      correctOptionId: "d",
      explanation: "Derive k deterministically from (private key d, message m). Cùng thông điệp cho cùng chữ ký, loại bỏ hoàn toàn rủi ro ngẫu nhiên lỗi.",
      source: "/references/blockchain-session-3-slides.pdf#page=29",
    },
    {
      id: "bc-s3-q45",
      prompt: "Trong chữ ký Ethereum (v, r, s), giá trị v là gì?",
      options: [
        {
          id: "a",
          text: "Mã phiên bản kiểu giao dịch, cho biết legacy hay EIP-1559",
        },
        {
          id: "b",
          text: "Nonce của tài khoản gửi, tăng thêm một sau mỗi giao dịch",
        },
        {
          id: "c",
          text: "Lượng ETH (tính bằng wei) gửi kèm theo giao dịch",
        },
        {
          id: "d",
          text: "Recovery id, chọn 1 trong 2 điểm ứng viên khi khôi phục khóa công khai",
        },
      ],
      correctOptionId: "d",
      explanation: "v = recovery id (which of 2 candidate points) → picks the right pubkey. Ethereum lưu thêm v ngoài (r, s) để ecrecover chạy được.",
      source: "/references/blockchain-session-3-slides.pdf#page=30",
    },
    {
      id: "bc-s3-q46",
      prompt: "Vì sao giao dịch Ethereum không cần chứa khóa công khai của người gửi?",
      options: [
        {
          id: "a",
          text: "Vì khóa công khai của mọi tài khoản đã được lưu sẵn trong state",
        },
        {
          id: "b",
          text: "Vì địa chỉ Ethereum chính là khóa công khai đầy đủ 64 byte",
        },
        {
          id: "c",
          text: "Vì địa chỉ người gửi được khôi phục từ chữ ký (v, r, s) bằng ecrecover",
        },
        {
          id: "d",
          text: "Vì validator ký thay cho người gửi",
        },
      ],
      correctOptionId: "c",
      explanation: "Tx carries no public key — address is recovered from the signature. Đây cũng là nền tảng của meta-transaction, EIP-2612 permit và Sign-in with Ethereum.",
      source: "/references/blockchain-session-3-slides.pdf#page=30",
    },
    {
      id: "bc-s3-q47",
      prompt: "Để chống replay chữ ký giữa các chain và giữa các lần dùng, dữ liệu được ký nên chứa gì?",
      options: [
        {
          id: "a",
          text: "Timestamp của block hiện tại",
        },
        {
          id: "b",
          text: "Khóa công khai đầy đủ của người ký",
        },
        {
          id: "c",
          text: "chainId và nonce, theo chuẩn EIP-712",
        },
        {
          id: "d",
          text: "Merkle root của block liền trước",
        },
      ],
      correctOptionId: "c",
      explanation: "Anti-replay: include chainId + nonce in signed data → EIP-712. chainId chặn dùng lại trên chain khác, nonce chặn dùng lại lần hai.",
      source: "/references/blockchain-session-3-slides.pdf#page=30",
    },
    {
      id: "bc-s3-q48",
      prompt: "Gasless UX (meta-transaction, permit) hoạt động thế nào?",
      options: [
        {
          id: "a",
          text: "Người dùng ký, relayer gửi giao dịch và trả gas",
        },
        {
          id: "b",
          text: "Validator miễn gas cho giao dịch có chữ ký BLS",
        },
        {
          id: "c",
          text: "Hợp đồng tự trừ gas vào số dư người dùng mà không cần chữ ký",
        },
        {
          id: "d",
          text: "Người dùng gửi khóa bí mật để relayer ký hộ",
        },
      ],
      correctOptionId: "a",
      explanation: "Gasless UX — meta-tx & permit: user signs, relayer pays gas. Hợp đồng dùng ecrecover để kiểm chữ ký ngoài chuỗi.",
      source: "/references/blockchain-session-3-slides.pdf#page=31",
    },
    {
      id: "bc-s3-q49",
      prompt: "Sign-in with Ethereum (SIWE) cho phép điều gì?",
      options: [
        {
          id: "a",
          text: "Đăng nhập bằng chữ ký từ ví, không cần mật khẩu",
        },
        {
          id: "b",
          text: "Đăng nhập bằng cách nhập seed phrase vào website",
        },
        {
          id: "c",
          text: "Khôi phục ví khi quên mật khẩu MetaMask",
        },
        {
          id: "d",
          text: "Liên kết địa chỉ ví với email lưu trên server",
        },
      ],
      correctOptionId: "a",
      explanation: "Login — Sign-in with Ethereum (SIWE), no password. Website kiểm chữ ký để biết bạn giữ khóa của địa chỉ đó.",
      source: "/references/blockchain-session-3-slides.pdf#page=31",
    },
    {
      id: "bc-s3-q87",
      prompt: "Chữ ký số gắn trong mỗi giao dịch blockchain chứng minh điều gì?",
      options: [
        {
          id: "a",
          text: "Giao dịch đã được validator duyệt và ghi vào một block hợp lệ",
        },
        {
          id: "b",
          text: "Người giữ khóa bí mật của địa chỉ gửi đã cho phép giao dịch đó",
        },
        {
          id: "c",
          text: "Nội dung giao dịch được mã hóa nên người ngoài không đọc được",
        },
        {
          id: "d",
          text: "Người gửi đủ số dư và coin trả gas tại thời điểm ký giao dịch",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 31: every transaction, the signature proves the sender authorized it. Slide 41: chữ ký cho tính xác thực và toàn vẹn (authenticity + integrity), không che giấu thông điệp. Số dư và việc vào block do node và đồng thuận kiểm, không phải chữ ký.",
      source: "/references/blockchain-session-3-slides.pdf#page=31",
    },
    {
      id: "bc-s3-q50",
      prompt: "Vì sao chữ ký BLS giúp Ethereum PoS vận hành với khoảng một triệu validator?",
      options: [
        {
          id: "a",
          text: "BLS ký tất định nên không bao giờ cần nonce",
        },
        {
          id: "b",
          text: "BLS làm multisig trông như chữ ký đơn trên Taproot",
        },
        {
          id: "c",
          text: "BLS gộp hàng nghìn chữ ký thành một",
        },
        {
          id: "d",
          text: "BLS không cần khóa công khai khi kiểm chữ ký",
        },
      ],
      correctOptionId: "c",
      explanation: "BLS: 1000s of sigs → one — makes 1M validators feasible. Validator ký attestation bằng BLS trên đường cong BLS12-381.",
      source: "/references/blockchain-session-3-slides.pdf#page=32",
    },
    {
      id: "bc-s3-q51",
      prompt: "\"Siêu năng lực\" của chữ ký Schnorr trong Bitcoin Taproot là gì?",
      options: [
        {
          id: "a",
          text: "Gộp chữ ký: multisig trông giống như chữ ký đơn",
        },
        {
          id: "b",
          text: "Tất định theo thiết kế nên hết bẫy nonce",
        },
        {
          id: "c",
          text: "Gộp hàng nghìn chữ ký validator thành một",
        },
        {
          id: "d",
          text: "Khôi phục địa chỉ người ký giống ecrecover",
        },
      ],
      correctOptionId: "a",
      explanation: "Schnorr — aggregation: multisig looks like single-sig (Bitcoin Taproot). Gộp chữ ký giúp block nhỏ hơn và riêng tư hơn.",
      source: "/references/blockchain-session-3-slides.pdf#page=32",
    },
    {
      id: "bc-s3-q52",
      prompt: "Theo BIP39, entropy 128 bit tạo ra bao nhiêu từ, và mỗi từ mã hóa bao nhiêu bit?",
      options: [
        {
          id: "a",
          text: "12 từ, mỗi từ 11 bit, lấy từ danh sách cố định 2048 từ",
        },
        {
          id: "b",
          text: "12 từ, mỗi từ 8 bit, lấy từ danh sách 256 từ",
        },
        {
          id: "c",
          text: "24 từ, mỗi từ 11 bit, lấy từ danh sách cố định 2048 từ",
        },
        {
          id: "d",
          text: "16 từ, mỗi từ 8 bit, lấy từ danh sách 256 từ",
        },
      ],
      correctOptionId: "a",
      explanation: "128-bit entropy → 12 words; 256-bit → 24 words; mỗi từ mã hóa 11 bit ($2^{11} = 2048$). Thêm checksum: 128 + 4 = 132 = 12 × 11 bit.",
      source: "/references/blockchain-session-3-slides.pdf#page=34",
    },
    {
      id: "bc-s3-q53",
      prompt: "Seed 512 bit trong BIP39 được tạo từ đâu?",
      options: [
        {
          id: "a",
          text: "SHA-256 của entropy, không dùng passphrase",
        },
        {
          id: "b",
          text: "HMAC-SHA512 trên private key của ví",
        },
        {
          id: "c",
          text: "Keccak-256 của 12 từ ghép lại",
        },
        {
          id: "d",
          text: "PBKDF2 trên mnemonic và passphrase",
        },
      ],
      correctOptionId: "d",
      explanation: "Bước 3: PBKDF2(mnemonic, passphrase) → seed 512 bit. HMAC-SHA512 là bước sau, ở BIP32, để sinh master key từ seed.",
      source: "/references/blockchain-session-3-slides.pdf#page=34",
    },
    {
      id: "bc-s3-q54",
      prompt: "Thêm passphrase (\"từ thứ 25\") vào mnemonic BIP39 thì kết quả là gì?",
      options: [
        {
          id: "a",
          text: "Chỉ mã hóa file sao lưu, còn ví vẫn như cũ",
        },
        {
          id: "b",
          text: "Cùng 12 từ nhưng ra một ví khác hoàn toàn",
        },
        {
          id: "c",
          text: "Thêm một địa chỉ mới vào cùng ví đó",
        },
        {
          id: "d",
          text: "Bắt buộc phải có thì ví mới hợp lệ",
        },
      ],
      correctOptionId: "b",
      explanation: "Optional passphrase = \"25th word\" → a different wallet. Passphrase đi vào PBKDF2 nên làm seed đổi hoàn toàn.",
      source: "/references/blockchain-session-3-slides.pdf#page=34",
    },
    {
      id: "bc-s3-q81",
      prompt: "Theo BIP39, entropy 256 bit tạo ra bao nhiêu từ, và các từ lấy từ danh sách bao nhiêu từ?",
      options: [
        {
          id: "a",
          text: "24 từ, từ danh sách cố định 2048 từ (mỗi từ 11 bit)",
        },
        {
          id: "b",
          text: "24 từ, từ danh sách cố định 4096 từ (mỗi từ 12 bit)",
        },
        {
          id: "c",
          text: "12 từ, từ danh sách cố định 2048 từ (mỗi từ 11 bit)",
        },
        {
          id: "d",
          text: "32 từ, từ danh sách cố định 256 từ (mỗi từ 8 bit)",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 34: 256-bit entropy → 24 words, fixed 2048-word list. $2^{11} = 2048$ nên mỗi từ mang 11 bit: 256 bit entropy + 8 bit checksum = 264 bit = 24 × 11.",
      source: "/references/blockchain-session-3-slides.pdf#page=34",
    },
    {
      id: "bc-s3-q55",
      prompt: "Theo BIP32, khóa con trong cây HD được sinh bằng gì?",
      options: [
        {
          id: "a",
          text: "HMAC-SHA512 từ master key (xprv)",
        },
        {
          id: "b",
          text: "PBKDF2 chạy lại trên mnemonic cho mỗi khóa",
        },
        {
          id: "c",
          text: "Keccak-256 của khóa bí mật cha",
        },
        {
          id: "d",
          text: "Chữ ký ECDSA lên chỉ số của khóa con",
        },
      ],
      correctOptionId: "a",
      explanation: "Seed → master key (xprv) → child keys via HMAC-SHA512. Một seed cho cả cây khóa, đều khôi phục được từ 12 từ.",
      source: "/references/blockchain-session-3-slides.pdf#page=35",
    },
    {
      id: "bc-s3-q56",
      prompt: "xpub (extended public key) dùng để làm gì?",
      options: [
        {
          id: "a",
          text: "Ký giao dịch tiêu tiền trên mọi địa chỉ con của ví",
        },
        {
          id: "b",
          text: "Sinh khóa công khai con cho ví watch-only",
        },
        {
          id: "c",
          text: "Khôi phục lại mnemonic 12 từ",
        },
        {
          id: "d",
          text: "Sinh các khóa con hardened",
        },
      ],
      correctOptionId: "b",
      explanation: "xpub can derive child public keys → watch-only wallets. Không có khóa bí mật nên không ký giao dịch được.",
      source: "/references/blockchain-session-3-slides.pdf#page=35",
    },
    {
      id: "bc-s3-q57",
      prompt: "Rủi ro của dẫn xuất thường (normal derivation) mà slide cảnh báo là gì?",
      options: [
        {
          id: "a",
          text: "Chỉ cần lộ xpub cha là đủ tiêu tiền ở mọi địa chỉ con của ví",
        },
        {
          id: "b",
          text: "Không thể tạo được ví watch-only từ khóa cha",
        },
        {
          id: "c",
          text: "Lộ một khóa bí mật con cùng xpub cha thì suy ra được khóa bí mật cha",
        },
        {
          id: "d",
          text: "Các khóa con bị trùng nhau giữa các account",
        },
      ],
      correctOptionId: "c",
      explanation: "Leaked child private key + parent xpub ⇒ parent private key. Hardened derivation chặn đúng điều này nên được dùng cho các tầng trên.",
      source: "/references/blockchain-session-3-slides.pdf#page=36",
    },
    {
      id: "bc-s3-q58",
      prompt: "Dẫn xuất hardened cần gì, và xpub có sinh được khóa công khai con hardened không?",
      options: [
        {
          id: "a",
          text: "Cần khóa bí mật cha; xpub không sinh được",
        },
        {
          id: "b",
          text: "Cần khóa công khai cha; xpub sinh được",
        },
        {
          id: "c",
          text: "Cần khóa bí mật cha; xpub vẫn sinh được",
        },
        {
          id: "d",
          text: "Chỉ cần chỉ số con; ai cũng sinh được",
        },
      ],
      correctOptionId: "a",
      explanation: "Bảng slide 36: Hardened cần parent privkey, xpub can derive child pubkeys? no. Normal cần parent pubkey, xpub sinh được.",
      source: "/references/blockchain-session-3-slides.pdf#page=36",
    },
    {
      id: "bc-s3-q59",
      prompt: "Trong đường dẫn m/44'/60'/0'/0/0, thành phần 60' nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "purpose theo chuẩn BIP44 (loại ví)",
        },
        {
          id: "b",
          text: "Account thứ 60 của người dùng",
        },
        {
          id: "c",
          text: "coin_type của Ethereum theo SLIP-44",
        },
        {
          id: "d",
          text: "Tầng change, chỉ địa chỉ thối",
        },
      ],
      correctOptionId: "c",
      explanation: "m / purpose' / coin_type' / account' / change / index. coin_type: 0′ = BTC, 60′ = ETH, 501′ = SOL (SLIP-44).",
      source: "/references/blockchain-session-3-slides.pdf#page=37",
    },
    {
      id: "bc-s3-q60",
      prompt: "Ở tầng change của BIP44, giá trị 0 và 1 nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "0 là địa chỉ trên mainnet, 1 là địa chỉ trên testnet",
        },
        {
          id: "b",
          text: "0 là khóa normal, 1 là khóa hardened",
        },
        {
          id: "c",
          text: "0 là Bitcoin, 1 là Ethereum",
        },
        {
          id: "d",
          text: "0 là địa chỉ nhận, 1 là địa chỉ thối (change)",
        },
      ],
      correctOptionId: "d",
      explanation: "change: 0 = receive, 1 = change. Chỉ số hardened được đánh dấu bằng ′, không nằm ở giá trị của tầng change.",
      source: "/references/blockchain-session-3-slides.pdf#page=37",
    },
    {
      id: "bc-s3-q61",
      prompt: "Dấu ′ (hardened) trong đường dẫn BIP44 tương ứng với điều gì?",
      options: [
        {
          id: "a",
          text: "Chỉ số được nhân đôi",
        },
        {
          id: "b",
          text: "Chỉ số được cộng thêm $2^{31}$",
        },
        {
          id: "c",
          text: "Chỉ số được đổi dấu thành số âm tương ứng",
        },
        {
          id: "d",
          text: "Dùng SHA-256 thay cho HMAC-SHA512",
        },
      ],
      correctOptionId: "b",
      explanation: "the ′ = hardened, +$2^{31}$. Ví dụ 44' là chỉ số $44 + 2^{31}$.",
      source: "/references/blockchain-session-3-slides.pdf#page=37",
    },
    {
      id: "bc-s3-q62",
      prompt: "Đường dẫn BIP44 nào là tài khoản Ethereum đầu tiên, dùng để đối chiếu với tài khoản #0 của MetaMask trong bài về nhà?",
      options: [
        {
          id: "a",
          text: "m/44'/60'/0'/0/0",
        },
        {
          id: "b",
          text: "m/44'/0'/0'/0/0",
        },
        {
          id: "c",
          text: "m/84'/60'/0'/1/0",
        },
        {
          id: "d",
          text: "m/44'/60'/1'/0/0",
        },
      ],
      correctOptionId: "a",
      explanation: "m/44'/60'/0'/0/0 = first Ethereum account. Bài về nhà yêu cầu kiểm đường dẫn này trên iancoleman.io/bip39 ở chế độ OFFLINE.",
      source: "/references/blockchain-session-3-slides.pdf#page=37",
    },
    {
      id: "bc-s3-q63",
      prompt: "Theo slide, purpose' bằng 49′, 84′ hoặc 86′ thay vì 44′ nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "Dùng cho các đồng coin khác nhau, ví dụ BTC hay ETH",
        },
        {
          id: "b",
          text: "Dùng cho tài khoản thứ 49, 84 hoặc 86",
        },
        {
          id: "c",
          text: "Dùng khóa normal thay vì hardened",
        },
        {
          id: "d",
          text: "Dùng cho các loại địa chỉ khác",
        },
      ],
      correctOptionId: "d",
      explanation: "purpose' 44′ là BIP44; 49′/84′/86′ = other addr types. Loại coin do tầng coin_type' quyết định, không phải purpose'.",
      source: "/references/blockchain-session-3-slides.pdf#page=37",
    },
    {
      id: "bc-s3-q64",
      prompt: "Địa chỉ Ethereum được tính như thế nào?",
      options: [
        {
          id: "a",
          text: "0x + 20 byte đầu của SHA-256(khóa công khai)",
        },
        {
          id: "b",
          text: "0x + 20 byte cuối của Keccak-256(khóa công khai)",
        },
        {
          id: "c",
          text: "0x + RIPEMD-160(SHA-256(khóa công khai))",
        },
        {
          id: "d",
          text: "0x + 32 byte Keccak-256(khóa bí mật)",
        },
      ],
      correctOptionId: "b",
      explanation: "Address = 0x + last 20 bytes of Keccak-256(pubkey). Cách SHA-256 rồi RIPEMD-160 là của Bitcoin.",
      source: "/references/blockchain-session-3-slides.pdf#page=38",
    },
    {
      id: "bc-s3-q65",
      prompt: "EIP-55 bảo vệ địa chỉ Ethereum như thế nào?",
      options: [
        {
          id: "a",
          text: "Thêm 4 byte checksum vào cuối địa chỉ, ví kiểm 4 byte này trước khi gửi",
        },
        {
          id: "b",
          text: "Chuyển địa chỉ sang mã hóa Bech32 có sẵn checksum như Bitcoin",
        },
        {
          id: "c",
          text: "Chữ hoa, thường trộn lẫn là checksum tính từ băm; ví từ chối địa chỉ gõ sai",
        },
        {
          id: "d",
          text: "Bắt buộc địa chỉ toàn chữ thường để khỏi nhầm",
        },
      ],
      correctOptionId: "c",
      explanation: "EIP-55: mixed UPPER/lower-case = a checksum built from the hash. Wallets reject a mistyped address whose case doesn't match.",
      source: "/references/blockchain-session-3-slides.pdf#page=38",
    },
    {
      id: "bc-s3-q66",
      prompt: "Địa chỉ 0xab5801a7d398351b8be11c439e05c5b3259aec9b viết toàn chữ thường thì sao?",
      options: [
        {
          id: "a",
          text: "Không hợp lệ, mọi ví đều sẽ từ chối địa chỉ này",
        },
        {
          id: "b",
          text: "Trỏ tới một tài khoản khác với bản có chữ hoa",
        },
        {
          id: "c",
          text: "Vẫn là địa chỉ hợp lệ nhưng không có checksum để kiểm lỗi gõ",
        },
        {
          id: "d",
          text: "Chỉ dùng được trên testnet",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide đánh dấu bản toàn chữ thường là ⚠ all-lowercase (no check): cùng tài khoản nhưng mất lớp bảo vệ EIP-55.",
      source: "/references/blockchain-session-3-slides.pdf#page=38",
    },
    {
      id: "bc-s3-q67",
      prompt: "Bitcoin tạo hash160 từ khóa công khai theo thứ tự nào?",
      options: [
        {
          id: "a",
          text: "RIPEMD-160 trước, rồi SHA-256",
        },
        {
          id: "b",
          text: "Keccak-256 rồi lấy 20 byte cuối",
        },
        {
          id: "c",
          text: "Double SHA-256 rồi lấy 20 byte đầu",
        },
        {
          id: "d",
          text: "SHA-256 trước, rồi RIPEMD-160",
        },
      ],
      correctOptionId: "d",
      explanation: "pubkey → SHA-256 → RIPEMD-160 (\"hash160\") → encode.",
      source: "/references/blockchain-session-3-slides.pdf#page=39",
    },
    {
      id: "bc-s3-q68",
      prompt: "Địa chỉ Bitcoin bắt đầu bằng bc1p… là loại nào?",
      options: [
        {
          id: "a",
          text: "Taproot, mã hóa Bech32m",
        },
        {
          id: "b",
          text: "Native SegWit, mã hóa Bech32",
        },
        {
          id: "c",
          text: "P2SH, mã hóa Base58Check",
        },
        {
          id: "d",
          text: "Legacy P2PKH, mã hóa Base58Check",
        },
      ],
      correctOptionId: "a",
      explanation: "1… legacy P2PKH, 3… P2SH, bc1q… native SegWit (Bech32), bc1p… Taproot (Bech32m). Mọi cách mã hóa đều có checksum.",
      source: "/references/blockchain-session-3-slides.pdf#page=39",
    },
    {
      id: "bc-s3-q82",
      prompt: "Theo bảng địa chỉ Bitcoin, địa chỉ bắt đầu bằng 3… là loại nào?",
      options: [
        {
          id: "a",
          text: "Base58Check, legacy P2PKH trả cho một khóa công khai",
        },
        {
          id: "b",
          text: "Base58Check, P2SH (multisig hoặc segwit-wrap)",
        },
        {
          id: "c",
          text: "Bech32, native SegWit P2WPKH",
        },
        {
          id: "d",
          text: "Bech32m, Taproot P2TR",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 39: 1… = Base58Check legacy P2PKH; 3… = Base58Check P2SH (multisig, segwit-wrap); bc1q… = Bech32 native SegWit; bc1p… = Bech32m Taproot.",
      source: "/references/blockchain-session-3-slides.pdf#page=39",
    },
    {
      id: "bc-s3-q88",
      prompt: "Theo bảng địa chỉ Bitcoin, địa chỉ bắt đầu bằng bc1q… là loại nào?",
      options: [
        {
          id: "a",
          text: "Base58Check, legacy P2PKH trả cho một khóa công khai",
        },
        {
          id: "b",
          text: "Bech32m, Taproot P2TR dùng chữ ký Schnorr",
        },
        {
          id: "c",
          text: "Bech32, native SegWit",
        },
        {
          id: "d",
          text: "Base58Check, P2SH (multisig hoặc segwit-wrap)",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 39: 1… Base58Check legacy P2PKH; 3… Base58Check P2SH; bc1q… Bech32 native SegWit; bc1p… Bech32m Taproot. Cả hai kiểu mã hóa đều có checksum nên gõ sai sẽ thành địa chỉ không hợp lệ.",
      source: "/references/blockchain-session-3-slides.pdf#page=39",
    },
    {
      id: "bc-s3-q69",
      prompt: "Để phòng address poisoning, slide khuyên làm gì?",
      options: [
        {
          id: "a",
          text: "Soi cả phần giữa địa chỉ và đối chiếu trên màn hình thiết bị",
        },
        {
          id: "b",
          text: "Chỉ cần so 4 ký tự đầu và 4 ký tự cuối là đủ an toàn",
        },
        {
          id: "c",
          text: "Copy địa chỉ từ giao dịch gần nhất trong lịch sử ví",
        },
        {
          id: "d",
          text: "Dùng địa chỉ toàn chữ thường cho dễ nhìn",
        },
      ],
      correctOptionId: "a",
      explanation: "Kẻ gian gieo vào lịch sử một địa chỉ giống 4 ký tự đầu và cuối. Defense: check the middle characters, not just the ends; verify on the device screen.",
      source: "/references/blockchain-session-3-slides.pdf#page=40",
    },
    {
      id: "bc-s3-q83",
      prompt: "Clipboard hijack khác address poisoning ở điểm nào?",
      options: [
        {
          id: "a",
          text: "Clipboard hijack gieo địa chỉ giống vào lịch sử ví; poisoning tráo địa chỉ lúc dán",
        },
        {
          id: "b",
          text: "Clipboard hijack chỉ đánh vào ví Bitcoin; poisoning chỉ đánh vào ví Ethereum",
        },
        {
          id: "c",
          text: "Clipboard hijack đọc seed phrase; poisoning đổi chainId trong giao dịch",
        },
        {
          id: "d",
          text: "Clipboard hijack là mã độc trên máy tráo địa chỉ vừa copy; poisoning lừa bạn tự copy nhầm",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 40: address poisoning gieo vào lịch sử một địa chỉ trùng 4 ký tự đầu/cuối để bạn copy nhầm; clipboard hijack malware âm thầm tráo địa chỉ vừa copy. Cả hai phòng bằng cách soi phần giữa và đối chiếu trên màn hình thiết bị.",
      source: "/references/blockchain-session-3-slides.pdf#page=40",
    },
    {
      id: "bc-s3-q70",
      prompt: "Theo bảng ngộ nhận thường gặp, phát biểu nào ĐÚNG?",
      options: [
        {
          id: "a",
          text: "Băm là một dạng mã hóa, giải ngược được khi có đúng khóa bí mật",
        },
        {
          id: "b",
          text: "Coin nằm trong app ví trên điện thoại",
        },
        {
          id: "c",
          text: "Ethereum dùng SHA3-256 chuẩn NIST",
        },
        {
          id: "d",
          text: "Chữ ký cho tính xác thực và toàn vẹn, không che giấu thông điệp",
        },
      ],
      correctOptionId: "d",
      explanation: "Signature gives authenticity + integrity, not secrecy. Băm là một chiều, không có khóa; coin nằm trên chain, ví chỉ giữ khóa; Ethereum dùng Keccak-256.",
      source: "/references/blockchain-session-3-slides.pdf#page=41",
    },
    {
      id: "bc-s3-q71",
      prompt: "Vì sao \"12 từ được lưu trên server\" là một ngộ nhận?",
      options: [
        {
          id: "a",
          text: "Vì 12 từ được lưu trên blockchain công khai",
        },
        {
          id: "b",
          text: "Vì 12 từ được sinh và giữ ngay trên máy người dùng",
        },
        {
          id: "c",
          text: "Vì 12 từ do sàn giao dịch giữ hộ",
        },
        {
          id: "d",
          text: "Vì 12 từ được sinh lại ngẫu nhiên mỗi lần mở ví",
        },
      ],
      correctOptionId: "b",
      explanation: "Correction trên slide: \"12 words are on a server\" → generated & kept locally. Ai giữ 12 từ là giữ toàn bộ khóa.",
      source: "/references/blockchain-session-3-slides.pdf#page=41",
    },
    {
      id: "bc-s3-q84",
      prompt: "Ngộ nhận \"coin nằm trong app ví\" được slide chỉnh lại thế nào?",
      options: [
        {
          id: "a",
          text: "Coin nằm trong app, nhưng nhà cung cấp ví sao lưu lên server của họ",
        },
        {
          id: "b",
          text: "Coin được mã hóa bên trong 12 từ, app chỉ giải mã để hiển thị",
        },
        {
          id: "c",
          text: "Số dư nằm trên chain; ví chỉ giữ khóa để ký giao dịch",
        },
        {
          id: "d",
          text: "Coin nằm trên máy người dùng, chain chỉ lưu băm của số dư",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 41: \"Coins live in the wallet app\" → chain stores balances; wallet stores keys. Vì vậy xóa app không mất coin nếu còn seed phrase.",
      source: "/references/blockchain-session-3-slides.pdf#page=41",
    },
    {
      id: "bc-s3-q72",
      prompt: "Lab 3.1 Q1: trong PoW đồ chơi (digest hex bắt đầu bằng k số 0), mỗi số 0 thêm vào nhân khối lượng tính kỳ vọng lên khoảng bao nhiêu?",
      options: [
        {
          id: "a",
          text: "2 lần, vì mỗi ký tự là 1 bit",
        },
        {
          id: "b",
          text: "10 lần, vì mỗi ký tự là chữ số thập phân",
        },
        {
          id: "c",
          text: "256 lần, vì mỗi ký tự là 1 byte",
        },
        {
          id: "d",
          text: "16 lần, vì mỗi ký tự hex có 16 giá trị",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 44: work ×16 per zero? Mỗi ký tự hex mang 4 bit, xác suất là \"0\" bằng 1/16, nên kỳ vọng số lần thử là $16^k$.",
      source: "/references/blockchain-session-3-slides.pdf#page=44",
    },
    {
      id: "bc-s3-q73",
      prompt: "Lab 3.1 Q2: kiểm tra nonce mà thợ đào tìm được tốn bao nhiêu lần gọi hàm băm, và điều đó nói gì về PoW?",
      options: [
        {
          id: "a",
          text: "Một lần: PoW khó tạo nhưng dễ kiểm",
        },
        {
          id: "b",
          text: "Bằng số lần thợ đào đã thử, nên kiểm cũng tốn như đào",
        },
        {
          id: "c",
          text: "Khoảng $16^k$ lần, tăng theo độ khó",
        },
        {
          id: "d",
          text: "Khoảng $\\log_2$(nonce) lần, như một Merkle proof",
        },
      ],
      correctOptionId: "a",
      explanation: "Chỉ cần băm data + nonce một lần rồi xem có đủ k số 0 đầu không. Đây là bất đối xứng cốt lõi của PoW: hard to produce, easy to verify.",
      source: "/references/blockchain-session-3-slides.pdf#page=44",
    },
    {
      id: "bc-s3-q74",
      prompt: "Ở Lab 3.3, ký cùng một thông điệp hai lần bằng cùng một khóa cho kết quả gì?",
      options: [
        {
          id: "a",
          text: "(r, s) khác nhau, vì k được chọn ngẫu nhiên mỗi lần ký",
        },
        {
          id: "b",
          text: "Chỉ r giống nhau, còn s khác vì có thêm timestamp",
        },
        {
          id: "c",
          text: "(r, s) giống hệt nhau, vì RFC 6979 sinh k tất định",
        },
        {
          id: "d",
          text: "Lần ký thứ hai bị từ chối vì trùng nonce với lần đầu",
        },
      ],
      correctOptionId: "c",
      explanation: "Sign twice → identical (r, s) → that's RFC 6979. Đây là điều slide 29 hứa \"bạn sẽ THẤY ở lab\".",
      source: "/references/blockchain-session-3-slides.pdf#page=45",
    },
    {
      id: "bc-s3-q75",
      prompt: "Ở Lab 3.3, sửa 1 ký tự trong thông điệp rồi chạy Account.recover_message với chữ ký cũ thì sao?",
      options: [
        {
          id: "a",
          text: "Báo lỗi vì chữ ký không còn hợp lệ về định dạng sau khi sửa",
        },
        {
          id: "b",
          text: "Vẫn ra đúng địa chỉ cũ vì chữ ký không phụ thuộc thông điệp",
        },
        {
          id: "c",
          text: "Ra một địa chỉ khác, chứng tỏ chữ ký chỉ khớp đúng thông điệp đã ký",
        },
        {
          id: "d",
          text: "Trả về khóa bí mật của người đã ký",
        },
      ],
      correctOptionId: "c",
      explanation: "Tamper 1 char → different recovered address → integrity proven. recover_message vẫn chạy nhưng ra địa chỉ khác, không trùng acct.address.",
      source: "/references/blockchain-session-3-slides.pdf#page=45",
    },
    {
      id: "bc-s3-q85",
      prompt: "Bài về nhà số 2 yêu cầu dùng iancoleman.io/bip39 như thế nào?",
      options: [
        {
          id: "a",
          text: "Mở online, nhập seed ví thật để so địa chỉ với MetaMask cho nhanh",
        },
        {
          id: "b",
          text: "Kiểm m/44'/0'/0'/0/0 có trùng địa chỉ MetaMask #0 không, rồi nộp ảnh chụp",
        },
        {
          id: "c",
          text: "Dùng trang này sinh khóa bí mật cho Lab 3.3 thay cho Account.create()",
        },
        {
          id: "d",
          text: "Chỉ chạy OFFLINE, kiểm m/44'/60'/0'/0/0 trùng địa chỉ MetaMask #0, viết nửa trang về rủi ro",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 46: iancoleman.io/bip39 OFFLINE only, verify m/44'/60'/0'/0/0 = MetaMask address #0, viết ½ trang về rủi ro. 60' là coin type của ETH; 0' là của BTC.",
      source: "/references/blockchain-session-3-slides.pdf#page=46",
    },
  ],
};
