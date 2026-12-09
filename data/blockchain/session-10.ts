import type { Chapter } from "@/types/quiz";

// Câu hỏi bám Session10-slides.pdf và worksheet Lab 10 của môn Blockchain Technology and Cryptocurrency (TS. Nguyễn Trung Thành), tạo ngày 09/12/2026; đối chiếu và bổ sung theo tài liệu tổng hợp lý thuyết Slide 10 (không có Bo50 cho Buổi 10).
// `source` mở public/references/blockchain-session-10-slides.pdf hoặc blockchain-session-10-worksheet.pdf đúng trang (số slide trùng số trang PDF).

export const session10: Chapter = {
  id: "session-10",
  title: "Session 10: DeFi, giao thức và cơ chế",
  description: "74 câu ôn tập Session 10 và Lab 10: DeFi và composability, rủi ro, AMM x·y=k, getAmountOut, price impact, impermanent loss, LP token, Uniswap v3 và v4, Curve, lending và health factor, thanh lý, flash loan, stablecoin và Terra/UST, oracle, liquid staking và restaking, lợi suất thật, thiết kế đồ án.",
  revision: 1,
  questions: [
    {
      id: "bc-s10-q01",
      prompt: "Theo slide, DeFi (Decentralized Finance) là gì?",
      options: [
        {
          id: "a",
          text: "Các sàn tập trung chuyển sổ sách lên blockchain nhưng vẫn giữ tài sản hộ người dùng",
        },
        {
          id: "b",
          text: "Các sàn tập trung chuyển sổ sách lên blockchain nhưng vẫn giữ tài sản và khóa riêng hộ người dùng",
        },
        {
          id: "c",
          text: "Các quỹ đầu tư crypto do một đội ngũ quản lý, nhà đầu tư chỉ cần nạp tiền vào ví của quỹ",
        },
        {
          id: "d",
          text: "Các khối tài chính được viết thành smart contract công khai mà ai cũng dùng, đọc và xây tiếp được",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 5: financial primitives as public smart contracts, anyone can use, inspect, or build on them. Cùng các khối như TradFi (exchange, lending, derivatives) nhưng là mã nguồn mở.",
      source: "/references/blockchain-session-10-slides.pdf#page=5",
    },
    {
      id: "bc-s10-q02",
      prompt: "Theo slide 5, đặc điểm nào đúng với DeFi?",
      options: [
        {
          id: "a",
          text: "Cần KYC một lần ở giao thức đầu tiên, sau đó dùng mọi giao thức khác không cần xin phép",
        },
        {
          id: "b",
          text: "Không cần mở tài khoản hay người gác cổng; người dùng tự giữ tài sản và tự chịu rủi ro",
        },
        {
          id: "c",
          text: "Tài sản được giao thức giữ hộ nên người dùng không phải lo mất khóa hay ký nhầm giao dịch",
        },
        {
          id: "d",
          text: "Chỉ ví đã được giao thức duyệt mới gọi được hàm, nhờ đó loại bỏ hoàn toàn rủi ro hack",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 5: no account opening, no gatekeeper, permissionless & composable; custody stays with the user (ví Buổi 1), but so does the risk.",
      source: "/references/blockchain-session-10-slides.pdf#page=5",
    },
    {
      id: "bc-s10-q03",
      prompt: "Composability (money legos) trong DeFi được slide mô tả là gì?",
      options: [
        {
          id: "a",
          text: "Mỗi giao thức chạy trên một chain riêng và chỉ nối với nhau qua bridge, nên lỗi ở một nơi không lan sang nơi khác",
        },
        {
          id: "b",
          text: "Mỗi giao thức lộ interface để giao thức khác gọi trong cùng một tx; vừa là sức mạnh vừa là rủi ro hệ thống",
        },
        {
          id: "c",
          text: "Các giao thức gộp chung một hợp đồng duy nhất để giảm gas, nên không thể bị tấn công từng phần",
        },
        {
          id: "d",
          text: "Người dùng phải rút tiền về ví sau mỗi bước rồi mới gửi sang giao thức tiếp theo trong chuỗi",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 6: every protocol exposes a contract interface, others call it in the same tx (vay Aave, swap Uniswap, gửi vault, nguyên tử). Composability is DeFi's superpower and its systemic risk: one broken lego cascades.",
      source: "/references/blockchain-session-10-slides.pdf#page=6",
    },
    {
      id: "bc-s10-q04",
      prompt: "TVL (Total Value Locked) đo điều gì?",
      options: [
        {
          id: "a",
          text: "Tổng giá trị vốn đang được gửi hoặc khóa trong một giao thức, theo dõi được trên DefiLlama",
        },
        {
          id: "b",
          text: "Tổng phí giao dịch mà giao thức thu được kể từ khi deploy, tính theo USD",
        },
        {
          id: "c",
          text: "Tổng số token quản trị đã được khóa để bỏ phiếu cho các đề xuất của giao thức",
        },
        {
          id: "d",
          text: "Tổng giá trị các khoản vay chưa trả trong giao thức, dùng để tính lãi suất cho người gửi tiền",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 6: TVL = capital deposited in a protocol; track it on DefiLlama. Tài liệu tổng hợp lưu ý TVL cao không đồng nghĩa an toàn tuyệt đối.",
      source: "/references/blockchain-session-10-slides.pdf#page=6",
    },
    {
      id: "bc-s10-q05",
      prompt: "Ghép đúng loại rủi ro DeFi với ví dụ trong bảng risk framing:",
      options: [
        {
          id: "a",
          text: "Economic: bug làm rút cạn quỹ (reentrancy); Governance: giá feed bị thao túng nói dối giao thức",
        },
        {
          id: "b",
          text: "Economic: incentive sụp đổ khi có áp lực (Terra death spiral); Governance: chiếm quyền bỏ phiếu, upgrade độc hại",
        },
        {
          id: "c",
          text: "Oracle: chiếm quyền bỏ phiếu bằng token quản trị; Regulatory: bug access control làm rút cạn quỹ trong hợp đồng",
        },
        {
          id: "d",
          text: "Smart-contract: incentive sụp đổ khi thị trường biến động; Oracle: cấm vận và đóng băng fiat",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 7: smart-contract (bug drains funds), economic/design (incentives fail under stress, Terra), oracle (manipulated price feed), governance (token-vote capture, malicious upgrade), regulatory (sanctions, delistings, frozen fiat rails).",
      source: "/references/blockchain-session-10-slides.pdf#page=7",
    },
    {
      id: "bc-s10-q06",
      prompt: "Slide 7 nói \"High APY\" nên được hiểu thế nào?",
      options: [
        {
          id: "a",
          text: "Là giá của rủi ro, không phải tiền miễn phí",
        },
        {
          id: "b",
          text: "Là dấu hiệu giao thức đã được audit kỹ",
        },
        {
          id: "c",
          text: "Là phần thưởng cố định do protocol bảo đảm",
        },
        {
          id: "d",
          text: "Là lợi suất thật nếu TVL của giao thức đủ lớn",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 7: \"High APY\" is a price for risk, not free money. Slide 37 bổ sung: luôn hỏi lợi suất đến từ đâu.",
      source: "/references/blockchain-session-10-slides.pdf#page=7",
    },
    {
      id: "bc-s10-q07",
      prompt: "Vì sao DEX on-chain thường dùng AMM thay cho order book?",
      options: [
        {
          id: "a",
          text: "Order book không thể hiển thị giá trên blockchain vì EVM không hỗ trợ số thập phân",
        },
        {
          id: "b",
          text: "AMM bảo đảm người dùng luôn nhận đúng giá spot, không bao giờ bị trượt giá dù lệnh lớn tới đâu",
        },
        {
          id: "c",
          text: "Khớp hàng triệu lệnh on-chain quá tốn gas; AMM thay sổ lệnh bằng công thức trên một pool chung",
        },
        {
          id: "d",
          text: "Order book cần oracle để khớp lệnh, còn AMM tự lấy giá từ các sàn tập trung qua API mỗi block",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 9: storing/matching millions of orders on-chain is too expensive (gas, Buổi 5); AMM replaces the book with a formula over a shared liquidity pool. Price is set by reserves, always liquid, no counterparty needed.",
      source: "/references/blockchain-session-10-slides.pdf#page=9",
    },
    {
      id: "bc-s10-q08",
      prompt: "Trong constant-product AMM, một swap phải giữ điều gì?",
      options: [
        {
          id: "a",
          text: "Tổng dự trữ $x + y$ không đổi để pool luôn cân bằng",
        },
        {
          id: "b",
          text: "Tỉ lệ $y / x$ không đổi để giá spot không bao giờ thay đổi sau swap",
        },
        {
          id: "c",
          text: "Giá trị USD của $x$ và $y$ luôn bằng nhau sau mỗi lệnh",
        },
        {
          id: "d",
          text: "Tích dự trữ $x \\cdot y = k$ không đổi (trên phần input sau phí)",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 10: pool giữ $x$ token X và $y$ token Y; invariant $x \\cdot y = k$. Swap bơm X vào và rút Y ra dọc theo đường cong. Tổng không đổi là constant-sum, gần với hành vi của Curve quanh peg (slide 20).",
      source: "/references/blockchain-session-10-slides.pdf#page=10",
    },
    {
      id: "bc-s10-q09",
      prompt: "Pool có 100,000 X và 200,000 Y. Giá spot của X tính theo Y là bao nhiêu?",
      options: [
        {
          id: "a",
          text: "$p = x / y = 0.5$ Y cho mỗi X",
        },
        {
          id: "b",
          text: "$p = y / x = 2$ Y cho mỗi X",
        },
        {
          id: "c",
          text: "$p = x \\cdot y = 2 \\times 10^{10}$",
        },
        {
          id: "d",
          text: "$p = y - x = 100{,}000$ Y",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 10: spot price = the reserve ratio, $p = y/x$ (marginal price của X tính bằng Y). $200{,}000 / 100{,}000 = 2$. Worksheet Lab 10.1 dùng đúng pool này (spot 2.0).",
      source: "/references/blockchain-session-10-slides.pdf#page=10",
    },
    {
      id: "bc-s10-q10",
      prompt: "Khi một trader bơm thêm X vào pool để lấy Y, giá trong pool thay đổi thế nào?",
      options: [
        {
          id: "a",
          text: "X đắt lên, Y rẻ đi vì cầu X tăng",
        },
        {
          id: "b",
          text: "Giá không đổi vì k được giữ nguyên sau swap",
        },
        {
          id: "c",
          text: "X rẻ đi, Y đắt lên; pool tự cân bằng",
        },
        {
          id: "d",
          text: "Giá chỉ đổi khi oracle cập nhật lại",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 10: adding X makes X cheaper, Y dearer, the pool self-balances. $y/x$ giảm vì $x$ tăng và $y$ giảm.",
      source: "/references/blockchain-session-10-slides.pdf#page=10",
    },
    {
      id: "bc-s10-q11",
      prompt: "Công thức getAmountOut của Uniswap v2 (fee $f = 0.3\\%$) là gì?",
      options: [
        {
          id: "a",
          text: "$\\Delta y = \\dfrac{y \\cdot \\Delta x}{x} \\cdot (1-f)$",
        },
        {
          id: "b",
          text: "$\\Delta y = \\dfrac{x \\cdot \\Delta x (1-f)}{y + \\Delta x (1-f)}$",
        },
        {
          id: "c",
          text: "$\\Delta y = \\dfrac{y \\cdot \\Delta x (1-f)}{x + \\Delta x (1-f)}$",
        },
        {
          id: "d",
          text: "$\\Delta y = y - \\dfrac{k}{x - \\Delta x (1-f)}$",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 12: giữ $k$ trên input đã trừ phí: $\\Delta x_{eff} = \\Delta x(1-f)$, $(x + \\Delta x_{eff})(y - \\Delta y) = x \\cdot y$, suy ra $\\Delta y = y \\cdot \\Delta x_{eff} / (x + \\Delta x_{eff})$. Phương án b là tính theo giá spot, bỏ qua price impact.",
      source: "/references/blockchain-session-10-slides.pdf#page=12",
    },
    {
      id: "bc-s10-q12",
      prompt: "Vì sao code Solidity của Uniswap v2 viết phép tính phí bằng 997 và 1000?",
      options: [
        {
          id: "a",
          text: "EVM chỉ có số nguyên; nhân 997 rồi chia 1000 chính là nhân $(1 - 0.003)$",
        },
        {
          id: "b",
          text: "997/1000 là phí riêng của TrustKeys, khác 0.3% của Ethereum mainnet",
        },
        {
          id: "c",
          text: "Để làm tròn lên có lợi cho trader, bù cho phần price impact",
        },
        {
          id: "d",
          text: "Vì phí thực của v2 là 0.997%, slide làm tròn thành 0.3% cho dễ nhớ khi tính",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 12: Solidity uses integers: $\\Delta x \\cdot 997$, denominator $x \\cdot 1000 + \\Delta x \\cdot 997$, same formula. Worksheet: amountInWithFee = amountIn*997.",
      source: "/references/blockchain-session-10-slides.pdf#page=12",
    },
    {
      id: "bc-s10-q13",
      prompt: "Phần phí $(1-f)$ bị giữ lại trong mỗi swap đi đâu?",
      options: [
        {
          id: "a",
          text: "Bị burn như baseFee của EIP-1559, làm giảm cung token",
        },
        {
          id: "b",
          text: "Chuyển cho validator đề xuất block chứa giao dịch swap",
        },
        {
          id: "c",
          text: "Ở lại trong pool, làm $k$ tăng dần, và thuộc về các LP",
        },
        {
          id: "d",
          text: "Gửi vào kho bạc của Uniswap để trả cho đội phát triển",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 12: the fee slice stays in the pool, grows $k$, paid to LPs. Worksheet Q2: sau mỗi swap $k$ nhích lên một chút, phần dư đó thuộc về LP.",
      source: "/references/blockchain-session-10-slides.pdf#page=12",
    },
    {
      id: "bc-s10-q14",
      prompt: "Ở Lab 10.1, với phí 0.3%, swap 10,000 X vào pool có lượng X hiệu dụng bao nhiêu?",
      options: [
        {
          id: "a",
          text: "$9{,}700$ X (phí 300 X)",
        },
        {
          id: "b",
          text: "$9{,}997$ X (phí 3 X)",
        },
        {
          id: "c",
          text: "$10{,}000$ X (phí trả bằng Y)",
        },
        {
          id: "d",
          text: "$9{,}970$ X (phí 30 X)",
        },
      ],
      correctOptionId: "d",
      explanation: "$\\Delta x_{eff} = 10{,}000 \\times 0.997 = 9{,}970$. Khi đó $\\Delta y = 9{,}970 \\times 200{,}000 / (100{,}000 + 9{,}970) \\approx 18{,}132$ Y, khớp bảng swap của slide 13 và worksheet.",
      source: "/references/blockchain-session-10-worksheet.pdf#page=2",
    },
    {
      id: "bc-s10-q15",
      prompt: "Theo bảng slide 13 (pool 100k X / 200k Y), swap 50,000 X nhận khoảng 66,533 Y. Vì sao không nhận 100,000 Y theo giá spot 2.0?",
      options: [
        {
          id: "a",
          text: "Phí 0.3% lấy mất phần lớn số Y mà trader lẽ ra được nhận",
        },
        {
          id: "b",
          text: "Pool chỉ cho phép rút tối đa một phần ba dự trữ Y trong mỗi lệnh swap",
        },
        {
          id: "c",
          text: "Lệnh lớn so với dự trữ đẩy giá dọc đường cong, price impact khoảng −55%",
        },
        {
          id: "d",
          text: "Oracle cập nhật giá mới giữa chừng nên lệnh bị khớp ở giá thấp",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 13: bigger trade vs reserves, worse price; the curve enforces it. 100 X (0.1%) chỉ lệch −0.20%, 50,000 X (50%) lệch −55.5%. Phí 0.3% chỉ là phần nhỏ.",
      source: "/references/blockchain-session-10-slides.pdf#page=13",
    },
    {
      id: "bc-s10-q16",
      prompt: "Worksheet Q1 hỏi vì sao price impact tăng siêu tuyến tính theo cỡ lệnh. Ý chính là gì?",
      options: [
        {
          id: "a",
          text: "Phí 0.3% được tính lũy tiến theo cỡ lệnh: lệnh càng lớn thì tỉ lệ phí càng cao, nên giá thực thi càng xấu đi",
        },
        {
          id: "b",
          text: "Khi $\\Delta x$ tiến gần $x$, mẫu $x + \\Delta x$ tăng chậm so với lượng muốn rút nên mỗi X đổi được ít Y hơn",
        },
        {
          id: "c",
          text: "Pool tự tăng $k$ khi gặp lệnh lớn để bảo vệ LP, làm giá xấu đi rất nhanh",
        },
        {
          id: "d",
          text: "Lệnh lớn bị chia thành nhiều block liên tiếp, mỗi block lại có giá spot mới cao hơn block trước, nên giá xấu dần",
        },
      ],
      correctOptionId: "b",
      explanation: "Worksheet Q1: price impact từ ~0.2% (dx=100) lên ~55% (dx=50,000). Hint: as dx → reserveIn, the denominator barely grows relative to demand. Phí là cố định 0.3%, $k$ chỉ tăng nhờ phí.",
      source: "/references/blockchain-session-10-worksheet.pdf#page=2",
    },
    {
      id: "bc-s10-q17",
      prompt: "Worksheet Q3: vì sao ví hiển thị slippage mà không chỉ hiển thị giá spot?",
      options: [
        {
          id: "a",
          text: "Giá spot bị ẩn on-chain nên ví không đọc được, phải ước lượng gián tiếp bằng slippage",
        },
        {
          id: "b",
          text: "Trader chỉ giao dịch được ở execution price; spot chỉ là giá biên của lệnh vô cùng nhỏ",
        },
        {
          id: "c",
          text: "Slippage là phí ví thu thêm, còn giá spot là giá trader thực sự nhận được",
        },
        {
          id: "d",
          text: "Execution price luôn tốt hơn spot nên ví hiển thị slippage để báo phần lời",
        },
      ],
      correctOptionId: "b",
      explanation: "Worksheet Q3: spot price và execution price khác nhau với mọi lệnh khác 0; chỉ execution price là giá giao dịch được. Tài liệu tổng hợp: slippage là chênh giữa giá dự kiến và giá thực hiện; price impact là phần do chính lệnh làm đổi dự trữ.",
      source: "/references/blockchain-session-10-worksheet.pdf#page=2",
    },
    {
      id: "bc-s10-q18",
      prompt: "Chia một lệnh lớn thành nhiều lệnh nhỏ liên tiếp trên cùng một pool có tự động xóa price impact không?",
      options: [
        {
          id: "a",
          text: "Có; mỗi lệnh nhỏ được tính lại từ giá spot ban đầu của pool",
        },
        {
          id: "b",
          text: "Không; lệnh đầu đã đổi dự trữ nên lệnh sau khớp ở giá mới",
        },
        {
          id: "c",
          text: "Có; pool hoàn phí cho các lệnh nhỏ nên tổng giá tốt hơn",
        },
        {
          id: "d",
          text: "Không; nhưng chỉ vì mỗi lệnh phải trả thêm gas riêng",
        },
      ],
      correctOptionId: "b",
      explanation: "Theo đường cong $x \\cdot y = k$ (slide 13), lệnh thứ nhất đã dịch dự trữ; lệnh thứ hai đi tiếp trên đường cong từ điểm mới. Tài liệu tổng hợp nhấn mạnh: chia nhỏ trên cùng pool không tự động loại bỏ tác động giá nếu không có giao dịch ngược từ bên ngoài.",
      source: "/references/blockchain-session-10-slides.pdf#page=13",
    },
    {
      id: "bc-s10-q19",
      prompt: "Impermanent loss (IL) là gì?",
      options: [
        {
          id: "a",
          text: "Phần phí swap mà LP mất cho trader khi pool có nhiều lệnh lớn liên tiếp trong cùng một block",
        },
        {
          id: "b",
          text: "Khoản lỗ khi token trong pool giảm giá so với USD, kể cả khi giá hai token giữ tỉ lệ",
        },
        {
          id: "c",
          text: "Khoảng chênh giữa giá trị vị thế LP và giá trị nếu chỉ HODL hai token khi giá thay đổi",
        },
        {
          id: "d",
          text: "Khoản gas LP phải trả khi gửi và rút thanh khoản, tính theo phần trăm vốn",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 14: you deposit both tokens; the price moves; compare to just HODLing. The gap between LP value and HODL value is impermanent loss.",
      source: "/references/blockchain-session-10-slides.pdf#page=14",
    },
    {
      id: "bc-s10-q20",
      prompt: "Vì sao LP bị IL khi giá một token tăng mạnh?",
      options: [
        {
          id: "a",
          text: "Pool khóa token tăng giá lại cho tới khi giá trở về đúng mức lúc LP gửi vào, nên LP không bán được",
        },
        {
          id: "b",
          text: "Pool tự bán dần tài sản tăng giá và mua tài sản giảm giá, nên LP còn ít \"kèo thắng\" hơn",
        },
        {
          id: "c",
          text: "Trader rút token tăng giá ra mà không phải trả phí, nên LP mất phần đó",
        },
        {
          id: "d",
          text: "Oracle định giá sai token tăng giá nên LP token bị tính giá trị thấp hơn",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 14: the pool auto-sells the rising asset and buys the falling one, you end up with less of the winner.",
      source: "/references/blockchain-session-10-slides.pdf#page=14",
    },
    {
      id: "bc-s10-q21",
      prompt: "Vì sao gọi là \"impermanent\", và khi nào IL thành thật?",
      options: [
        {
          id: "a",
          text: "Nó tự hết sau 30 ngày; chỉ hiện thực nếu LP rút trước hạn",
        },
        {
          id: "b",
          text: "Nó được phí bù hoàn toàn; chỉ hiện thực khi pool bị hack hoặc tạm dừng",
        },
        {
          id: "c",
          text: "Nó co lại nếu giá quay về; chỉ hiện thực khi LP rút thanh khoản",
        },
        {
          id: "d",
          text: "Nó chỉ tồn tại trên giấy; không bao giờ thành lỗ thật",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 14: \"impermanent\" because it shrinks if the price returns; realized only on withdrawal. Worksheet Q5 hỏi thêm điều gì bù lại IL: phí swap (slide 17).",
      source: "/references/blockchain-session-10-slides.pdf#page=14",
    },
    {
      id: "bc-s10-q22",
      prompt: "Với pool 50/50 theo $x \\cdot y = k$ và $r = P_{after}/P_{before}$, công thức IL là gì?",
      options: [
        {
          id: "a",
          text: "$IL(r) = \\dfrac{1+r}{2\\sqrt{r}} - 1$",
        },
        {
          id: "b",
          text: "$IL(r) = \\dfrac{2r}{1+r} - 1$",
        },
        {
          id: "c",
          text: "$IL(r) = \\sqrt{r} - \\dfrac{1+r}{2}$",
        },
        {
          id: "d",
          text: "$IL(r) = \\dfrac{2\\sqrt{r}}{1+r} - 1$",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 15: giá trị HODL $\\propto (1+r)$ (tuyến tính theo $r$), giá trị LP $\\propto 2\\sqrt{r}$; $IL(r) = 2\\sqrt{r}/(1+r) - 1 \\le 0$. Phương án b là nghịch đảo tỉ số, cho giá trị dương.",
      source: "/references/blockchain-session-10-slides.pdf#page=15",
    },
    {
      id: "bc-s10-q23",
      prompt: "Vì sao LP luôn kém HODL khi giá hai token tách xa ($r \\ne 1$)?",
      options: [
        {
          id: "a",
          text: "Giá trị LP tăng theo $r^2$, nhưng phí swap ăn mất phần chênh",
        },
        {
          id: "b",
          text: "Giá trị LP tăng theo $\\sqrt{r}$, còn HODL tăng tuyến tính theo $r$",
        },
        {
          id: "c",
          text: "LP bị trừ phí 0.3% mỗi lần giá đổi, còn người HODL thì không bị trừ",
        },
        {
          id: "d",
          text: "HODL được nhận thêm phần thưởng staking mà LP không có",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 15: LP value grows as $\\sqrt{r}$, HODL as $r$; LP always ≤ HODL on price divergence. Theo bất đẳng thức AM-GM, $2\\sqrt{r} \\le 1 + r$, dấu bằng khi $r = 1$.",
      source: "/references/blockchain-session-10-slides.pdf#page=15",
    },
    {
      id: "bc-s10-q24",
      prompt: "IL có đối xứng không? Ví dụ tăng 2× và giảm còn ½ thì sao?",
      options: [
        {
          id: "a",
          text: "Không, giảm còn ½ mất gấp đôi tăng 2×",
        },
        {
          id: "b",
          text: "Không, tăng 2× mất 5.72%, giảm ½ chỉ mất 2%",
        },
        {
          id: "c",
          text: "Có, $IL(r) = IL(1/r)$: cả hai đều mất 5.72%",
        },
        {
          id: "d",
          text: "Có, nhưng chỉ khi pool có phí bằng 0",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 15: $IL(r) = IL(1/r)$ (symmetric): a 2× up and a ½× down lose the same 5.72%. Worksheet Q4 và kết quả lab: IL(2) = IL(0.5) = 5.719%.",
      source: "/references/blockchain-session-10-slides.pdf#page=15",
    },
    {
      id: "bc-s10-q25",
      prompt: "Theo bảng IL cần nhớ, cặp giá trị nào đúng?",
      options: [
        {
          id: "a",
          text: "2× mất 2.0%; 4× mất 13.4% (exact)",
        },
        {
          id: "b",
          text: "2× mất 13.4%; 4× mất 25.5%",
        },
        {
          id: "c",
          text: "2× mất 0.6%; 4× mất 5.72%",
        },
        {
          id: "d",
          text: "2× mất 5.72%; 4× mất đúng 20.0%",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 17: 1.25× 0.6%, 1.5× 2.0%, 2× 5.72%, 3× 13.4%, 4× 20.0% (exact), 5× 25.5% (25.46%). Với $r=4$: $2 \\cdot 2 / 5 - 1 = -0.2$.",
      source: "/references/blockchain-session-10-slides.pdf#page=17",
    },
    {
      id: "bc-s10-q26",
      prompt: "Worksheet ghi chú gì về con số IL khi giá đổi 5×?",
      options: [
        {
          id: "a",
          text: "Nhiều bảng làm tròn thành 25.5%; giá trị chính xác là 25.46%",
        },
        {
          id: "b",
          text: "Nhiều bảng ghi 20%; giá trị chính xác là 25.46% theo công thức",
        },
        {
          id: "c",
          text: "Bảng chuẩn ghi 25.5% và đó là giá trị chính xác",
        },
        {
          id: "d",
          text: "IL ở 5× không tính được bằng công thức pool 50/50",
        },
      ],
      correctOptionId: "a",
      explanation: "Worksheet Lab 10.2: many published tables round IL(5×) to \"25.5%\"; the exact value is 25.46%. IL(4×) is exactly −20%. Lab dùng assert để máy kiểm từng dòng.",
      source: "/references/blockchain-session-10-worksheet.pdf#page=3",
    },
    {
      id: "bc-s10-q27",
      prompt: "Khi nào một LP thực sự có lời dù bị IL?",
      options: [
        {
          id: "a",
          text: "Khi tổng phí swap thu được lớn hơn IL",
        },
        {
          id: "b",
          text: "Khi giá hai token tăng cùng tỉ lệ với nhau",
        },
        {
          id: "c",
          text: "Khi LP rút thanh khoản trước lúc giá đổi",
        },
        {
          id: "d",
          text: "Khi pool dùng oracle thay vì công thức AMM",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 17: IL is offset by swap fees, an LP profits only if fees > IL. Homework 2 hỏi cần bao nhiêu ngày phí 0.3% để hòa vốn IL 5.72% ở r = 2.",
      source: "/references/blockchain-session-10-slides.pdf#page=17",
    },
    {
      id: "bc-s10-q28",
      prompt: "LP token đại diện cho điều gì?",
      options: [
        {
          id: "a",
          text: "Một NFT ghi giá lúc LP gửi tiền để tính lại IL về sau",
        },
        {
          id: "b",
          text: "Phần sở hữu của LP trong pool, là một ERC-20 tự tích phí",
        },
        {
          id: "c",
          text: "Quyền bỏ phiếu quản trị, không gắn với dự trữ trong pool",
        },
        {
          id: "d",
          text: "Biên nhận khoản vay, phải trả lại cho pool kèm lãi suất",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 18: deposit X + Y, receive LP tokens = your share of the pool (an ERC-20, Buổi 7). LP tokens accrue fees automatically: pool lớn lên, phần của bạn đáng giá hơn.",
      source: "/references/blockchain-session-10-slides.pdf#page=18",
    },
    {
      id: "bc-s10-q29",
      prompt: "Khi LP burn LP token, điều gì xảy ra?",
      options: [
        {
          id: "a",
          text: "LP nhận lại đúng số X và Y đã gửi ban đầu, phí được trả riêng sau đó",
        },
        {
          id: "b",
          text: "LP nhận lại phần dự trữ cộng phí tích lũy, và IL được hiện thực lúc này",
        },
        {
          id: "c",
          text: "LP nhận LP token mới của pool khác, còn dự trữ cũ được giữ lại trong pool",
        },
        {
          id: "d",
          text: "LP nhận giá trị theo giá oracle lúc gửi, nên không bị IL khi rút ra",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 18: burn LP tokens, redeem your reserves + accumulated fees (IL realized here). LP token cũng là tài sản thế chấp ghép nối được (DeFi lego).",
      source: "/references/blockchain-session-10-slides.pdf#page=18",
    },
    {
      id: "bc-s10-q30",
      prompt: "Uniswap v3 concentrated liquidity khác v2 thế nào?",
      options: [
        {
          id: "a",
          text: "LP gửi một token thay vì hai, pool tự mua token còn lại theo giá spot hiện tại để cân bằng dải",
        },
        {
          id: "b",
          text: "Thanh khoản trải đều trên cả đường cong từ 0 tới vô cùng để không bị IL",
        },
        {
          id: "c",
          text: "Pool dùng order book on-chain cho dải giá hẹp và AMM cho phần còn lại",
        },
        {
          id: "d",
          text: "LP chọn một dải giá (ticks) nên thanh khoản tập trung nơi có giao dịch, cùng vốn mà sâu hơn",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 19: v2 rải thanh khoản trên toàn đường cong (0, ∞), phần lớn không bao giờ dùng tới; v3 LP picks a price range (ticks), higher capital efficiency.",
      source: "/references/blockchain-session-10-slides.pdf#page=19",
    },
    {
      id: "bc-s10-q31",
      prompt: "Đánh đổi của concentrated liquidity trong Uniswap v3 là gì?",
      options: [
        {
          id: "a",
          text: "Phí swap bị bỏ hẳn để bù cho lượng vốn mà LP đã tiết kiệm",
        },
        {
          id: "b",
          text: "Trader chịu price impact lớn hơn vì thanh khoản bị chia nhỏ theo dải",
        },
        {
          id: "c",
          text: "IL bị khuếch đại trong dải, và LP phải quản lý dải khi giá chạy",
        },
        {
          id: "d",
          text: "LP token không còn là ERC-20 nên không dùng làm thế chấp được",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 19: trade-off: IL is amplified in-range; you must manage the range as price moves. (LP token v3 thực tế là NFT, nhưng slide không nêu ý này.)",
      source: "/references/blockchain-session-10-slides.pdf#page=19",
    },
    {
      id: "bc-s10-q32",
      prompt: "Uniswap v4 (2025) giới thiệu hai điểm mới nào?",
      options: [
        {
          id: "a",
          text: "Hooks chạy logic tùy biến ở các điểm của swap/LP, và một singleton contract chứa mọi pool",
        },
        {
          id: "b",
          text: "Concentrated liquidity theo tick, và phí 0.3% cố định cho mọi pool trên mạng",
        },
        {
          id: "c",
          text: "Order book on-chain cho cặp lớn, và oracle Chainlink tích hợp sẵn trong mỗi pool",
        },
        {
          id: "d",
          text: "Bất biến StableSwap cho stablecoin, và LP token dạng ERC-4626 sinh lợi tự động cho mọi pool",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 20: v4 hooks (custom logic at swap/LP lifecycle points) + a singleton contract holding all pools, far cheaper multi-hop & new pool types.",
      source: "/references/blockchain-session-10-slides.pdf#page=20",
    },
    {
      id: "bc-s10-q33",
      prompt: "Curve StableSwap phù hợp với cặp tài sản nào, và vì sao?",
      options: [
        {
          id: "a",
          text: "Tài sản tương quan (USDC/USDT, stETH/ETH): gần peg 1:1 hành xử như constant-sum nên trượt giá rất nhỏ",
        },
        {
          id: "b",
          text: "Tài sản biến động mạnh (ETH/memecoin): đường cong dốc hơn x·y=k nên LP ít bị impermanent loss hơn hẳn",
        },
        {
          id: "c",
          text: "Mọi cặp có thanh khoản thấp: StableSwap gom thanh khoản từ nhiều chain về một pool",
        },
        {
          id: "d",
          text: "Cặp token và NFT: bất biến lai cho phép định giá NFT theo dự trữ token trong pool",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 20: hybrid invariant for correlated assets; near a 1:1 peg it behaves like a constant-sum (tiny slippage); far away like x·y=k. Right curve for the job, less slippage, less IL for stable pairs.",
      source: "/references/blockchain-session-10-slides.pdf#page=20",
    },
    {
      id: "bc-s10-q34",
      prompt: "Vì sao cho vay on-chain phải thế chấp vượt mức (ví dụ gửi \\$150 để vay \\$100)?",
      options: [
        {
          id: "a",
          text: "Không có danh tính, điểm tín dụng hay cách kiện người vay vỡ nợ on-chain",
        },
        {
          id: "b",
          text: "Để giao thức có lãi từ phần thế chấp dư, chia cho người gửi tiền",
        },
        {
          id: "c",
          text: "Vì gas của giao dịch vay rất cao, phần dư dùng để trả gas thay người vay",
        },
        {
          id: "d",
          text: "Vì luật yêu cầu mọi khoản vay crypto có tài sản bảo đảm 150%",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 23: no identity, no credit score, no way to sue a defaulting borrower on-chain; so loans are over-collateralized.",
      source: "/references/blockchain-session-10-slides.pdf#page=23",
    },
    {
      id: "bc-s10-q35",
      prompt: "Slide nêu lý do nào khiến người dùng vay dựa trên chính tài sản của mình?",
      options: [
        {
          id: "a",
          text: "Đòn bẩy, bán khống, hoặc có tiền mặt mà không phải bán tài sản (thuế, giữ vị thế)",
        },
        {
          id: "b",
          text: "Nhận airdrop của giao thức, vì chỉ người vay mới đủ điều kiện nhận token",
        },
        {
          id: "c",
          text: "Tránh IL, vì tài sản thế chấp không bị pool tự bán đi khi giá hai token thay đổi",
        },
        {
          id: "d",
          text: "Giảm gas, vì giao dịch vay rẻ hơn giao dịch swap trên DEX cùng giá trị",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 23: why borrow against your own assets? leverage, shorting, liquidity without selling (tax, keep exposure). Mô hình cần biết: Aave/Compound (pooled liquidity, algorithmic rates).",
      source: "/references/blockchain-session-10-slides.pdf#page=23",
    },
    {
      id: "bc-s10-q36",
      prompt: "LTV và health factor được định nghĩa thế nào?",
      options: [
        {
          id: "a",
          text: "$LTV = \\text{thế chấp} / \\text{nợ}$; $HF = \\text{nợ} / (\\text{thế chấp} \\times \\text{liq threshold})$",
        },
        {
          id: "b",
          text: "$LTV = \\text{nợ} \\times \\text{lãi suất năm}$; $HF = (\\text{thế chấp} - \\text{nợ}) \\times \\text{liq threshold}$",
        },
        {
          id: "c",
          text: "$LTV = \\text{liq threshold} / \\text{nợ}$; $HF = \\text{thế chấp} / \\text{nợ}$",
        },
        {
          id: "d",
          text: "$LTV = \\text{nợ} / \\text{giá trị thế chấp}$; $HF = (\\text{thế chấp} \\times \\text{liq threshold}) / \\text{nợ}$",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 24: LTV = loan / collateral value; mỗi tài sản có max LTV và liquidation threshold. HF = (collateral × liq_threshold) / debt.",
      source: "/references/blockchain-session-10-slides.pdf#page=24",
    },
    {
      id: "bc-s10-q37",
      prompt: "Theo slide, health factor bao nhiêu thì vị thế bị thanh lý, và ai được thanh lý?",
      options: [
        {
          id: "a",
          text: "HF < 1.5; chỉ giao thức được thanh lý",
        },
        {
          id: "b",
          text: "HF > 1; người vay tự chọn người thanh lý",
        },
        {
          id: "c",
          text: "HF < 1; bất kỳ ai cũng có thể thanh lý",
        },
        {
          id: "d",
          text: "HF = 0; chỉ governance mới thanh lý",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 24: HF ≥ 1 safe; HF < 1 liquidatable (anyone may liquidate). Việc của người vay: theo dõi HF, nạp thêm thế chấp hoặc trả bớt nợ trước khi chạm 1.",
      source: "/references/blockchain-session-10-slides.pdf#page=24",
    },
    {
      id: "bc-s10-q38",
      prompt: "Vị thế có thế chấp 1,600 USD, nợ 1,000 USD, liquidation threshold 75%. HF là bao nhiêu?",
      options: [
        {
          id: "a",
          text: "$HF = 1{,}600 \\times 0.75 / 1{,}000 = 1.2$, chưa bị thanh lý",
        },
        {
          id: "b",
          text: "$HF = 1{,}000 / (1{,}600 \\times 0.75) = 0.83$, bị thanh lý",
        },
        {
          id: "c",
          text: "$HF = 1{,}600 / 1{,}000 = 1.6$, rất an toàn, không cần nạp thêm",
        },
        {
          id: "d",
          text: "$HF = 0.75 \\times 1{,}000 / 1{,}600 = 0.47$, bị thanh lý",
        },
      ],
      correctOptionId: "a",
      explanation: "Áp dụng công thức slide 24: $HF = 1{,}600 \\times 0.75 / 1{,}000 = 1.2 \\ge 1$. Nếu thế chấp rớt còn 1,200 USD thì $HF = 0.9 < 1$ và có thể bị thanh lý (ví dụ trong tài liệu tổng hợp Slide 10).",
      source: "/references/blockchain-session-10-slides.pdf#page=24",
    },
    {
      id: "bc-s10-q39",
      prompt: "Lab 10.4: 10 ETH thế chấp, nợ 12,000 USDC, threshold 82.5%. Giá ETH nào làm HF đúng bằng 1?",
      options: [
        {
          id: "a",
          text: "$p = 12{,}000 \\times 0.825 / 10 = \\$990$",
        },
        {
          id: "b",
          text: "$p = 12{,}000 / 10 = \\$1{,}200$",
        },
        {
          id: "c",
          text: "$p = 12{,}000 / (10 \\times 0.825) \\approx \\$1{,}454.55$",
        },
        {
          id: "d",
          text: "$p = 10 \\times 0.825 \\times 2{,}000 / 12{,}000 \\approx \\$1{,}375$",
        },
      ],
      correctOptionId: "c",
      explanation: "Worksheet Q7: $HF = 10 \\cdot p \\cdot 0.825 / 12{,}000 = 1 \\Rightarrow p \\approx \\$1{,}454.55$. Script cho HF = 1.375 ở \\$2,000 và 0.997 ở \\$1,450 (slide 43 ghi liquidation price \\$1,454).",
      source: "/references/blockchain-session-10-worksheet.pdf#page=4",
    },
    {
      id: "bc-s10-q40",
      prompt: "Utilization trong lending pool là gì, và lãi vay phản ứng thế nào khi nó vượt điểm kink?",
      options: [
        {
          id: "a",
          text: "$U = \\text{đã cung} / \\text{đã vay}$; qua kink, lãi vay giảm dần về 0",
        },
        {
          id: "b",
          text: "$U = \\text{đã vay} / \\text{đã cung}$; qua kink, lãi vay tăng rất dốc",
        },
        {
          id: "c",
          text: "$U = \\text{số người vay} / \\text{số người gửi}$; lãi vay không đổi",
        },
        {
          id: "d",
          text: "$U = \\text{thế chấp} / \\text{nợ}$; qua kink, vị thế bị thanh lý",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 26: U = borrowed / supplied; rates are a function of U. Low U, cheap borrowing; past an optimal U (kink), borrow rate spikes steeply.",
      source: "/references/blockchain-session-10-slides.pdf#page=26",
    },
    {
      id: "bc-s10-q41",
      prompt: "Vì sao đường lãi suất được thiết kế dốc mạnh sau kink?",
      options: [
        {
          id: "a",
          text: "Để phạt người gửi tiền rút sớm khi pool đang thiếu thanh khoản cho vay",
        },
        {
          id: "b",
          text: "Lãi cao khiến người vay trả nợ và hút thêm tiền gửi, kéo U trở lại",
        },
        {
          id: "c",
          text: "Để giao thức thu thêm phí và burn bớt token quản trị của mình",
        },
        {
          id: "d",
          text: "Để chặn hẳn việc vay mới cho tới khi governance bỏ phiếu mở lại",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 26: the spike pulls U back: high rates repay borrows & attract deposits. Pool luôn còn thanh khoản cho người muốn rút.",
      source: "/references/blockchain-session-10-slides.pdf#page=26",
    },
    {
      id: "bc-s10-q42",
      prompt: "Borrow rate 10%/năm, $U = 80\\%$, reserve factor 10%. Supply rate xấp xỉ bao nhiêu?",
      options: [
        {
          id: "a",
          text: "$10\\% \\times 0.8 \\times (1 - 0.1) = 7.2\\%$",
        },
        {
          id: "b",
          text: "$10\\% \\times (1 - 0.1) = 9\\%$",
        },
        {
          id: "c",
          text: "$10\\% \\times 0.8 = 8\\%$",
        },
        {
          id: "d",
          text: "$10\\% - 10\\% \\times 0.8 \\times 0.1 = 9.2\\%$",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 26: supply rate = borrow rate × U × (1 − reserve factor). Người gửi chỉ nhận lãi trên phần tiền đang được vay ($U$), trừ phần giao thức giữ làm dự trữ.",
      source: "/references/blockchain-session-10-slides.pdf#page=26",
    },
    {
      id: "bc-s10-q43",
      prompt: "Khi HF < 1, quá trình thanh lý diễn ra thế nào?",
      options: [
        {
          id: "a",
          text: "Giao thức bán toàn bộ thế chấp trên DEX ngay lập tức rồi trả phần dư cho người vay sau 7 ngày",
        },
        {
          id: "b",
          text: "Người vay bị khóa ví cho tới khi tự nạp thêm thế chấp để HF quay về trên 1",
        },
        {
          id: "c",
          text: "Governance bỏ phiếu chọn liquidator, người này trả toàn bộ nợ theo giá oracle",
        },
        {
          id: "d",
          text: "Liquidator trả hộ một phần nợ (close factor 50%) và nhận thế chấp với chiết khấu khoảng 5–10%",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 27: a liquidator repays part of the debt (close factor 50%); in return they seize collateral at a discount (~5–10% bonus). Lab 10.4 mô phỏng close factor 50%, bonus 5%.",
      source: "/references/blockchain-session-10-slides.pdf#page=27",
    },
    {
      id: "bc-s10-q44",
      prompt: "Slide 27 liên hệ thanh lý với MEV thế nào?",
      options: [
        {
          id: "a",
          text: "Thanh lý chỉ do validator thực hiện nên không phải MEV",
        },
        {
          id: "b",
          text: "Bot cạnh tranh 24/7 giành giao dịch thanh lý có lời, một dạng MEV",
        },
        {
          id: "c",
          text: "MEV làm HF của người vay tăng lên nên việc thanh lý ít xảy ra hơn",
        },
        {
          id: "d",
          text: "Thanh lý bị cấm trong public mempool để tránh MEV",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 27: bots compete 24/7, giữ giao thức solvent mà không cần bàn rủi ro trung tâm; liquidations are a form of MEV (Buổi 5), a race to the profitable tx.",
      source: "/references/blockchain-session-10-slides.pdf#page=27",
    },
    {
      id: "bc-s10-q45",
      prompt: "Flash loan là gì?",
      options: [
        {
          id: "a",
          text: "Vay có thế chấp 150% nhưng được giải ngân ngay trong block kế tiếp",
        },
        {
          id: "b",
          text: "Vay không thế chấp trong 24 giờ, quá hạn thì bị thanh lý tự động",
        },
        {
          id: "c",
          text: "Vay bằng chữ ký off-chain, người cho vay trả gas thay và thu lại phí vào tháng sau",
        },
        {
          id: "d",
          text: "Vay số tiền bất kỳ không thế chấp, nhưng phải trả lại trong cùng một transaction",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 28: borrow any amount, uncollateralized, but you must repay in the same transaction.",
      source: "/references/blockchain-session-10-slides.pdf#page=28",
    },
    {
      id: "bc-s10-q46",
      prompt: "Vì sao người cho vay flash loan vẫn an toàn dù không có thế chấp?",
      options: [
        {
          id: "a",
          text: "Vì khoản vay được quỹ bảo hiểm của giao thức chi trả nếu người vay không trả nợ",
        },
        {
          id: "b",
          text: "Nếu không trả đủ trước khi transaction kết thúc, mọi thứ revert (atomicity)",
        },
        {
          id: "c",
          text: "Vì người vay phải ký cam kết EIP-712 cho phép thu hồi tiền về sau",
        },
        {
          id: "d",
          text: "Vì flash loan chỉ cho vay số tiền nhỏ hơn TVL của chính người vay",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 28: if not repaid by the end of the tx, everything reverts (Buổi 5: atomicity), lender safe.",
      source: "/references/blockchain-session-10-slides.pdf#page=28",
    },
    {
      id: "bc-s10-q47",
      prompt: "Theo slide, flash loan nên được nhìn nhận thế nào?",
      options: [
        {
          id: "a",
          text: "Công cụ trung lập xóa rào cản vốn; dùng hợp lệ cho arbitrage, đổi thế chấp, đảo nợ, tự thanh lý",
        },
        {
          id: "b",
          text: "Bản thân là một kiểu hack, nên các giao thức an toàn đều chặn hẳn flash loan ở mọi hàm public của mình",
        },
        {
          id: "c",
          text: "Công cụ chỉ dành cho validator để sắp xếp lại giao dịch trong block của họ",
        },
        {
          id: "d",
          text: "Một dạng vay tín chấp, chỉ ví có lịch sử on-chain tốt và điểm tín dụng cao mới được dùng",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 28: legit uses: arbitrage, collateral swap, debt refinance, self-liquidation. Not a hack, a neutral tool that removes the capital barrier for any atomic strategy. Slide 29 minh họa khi nó kết hợp với oracle yếu.",
      source: "/references/blockchain-session-10-slides.pdf#page=28",
    },
    {
      id: "bc-s10-q48",
      prompt: "Flash loan giúp tấn công oracle manipulation như thế nào?",
      options: [
        {
          id: "a",
          text: "Vay để mua quyền chạy node oracle, rồi đẩy giá sai lên Chainlink trong nhiều block",
        },
        {
          id: "b",
          text: "Vay để trả gas cao hơn, làm transaction cập nhật giá của oracle bị đẩy khỏi block và giá cũ bị dùng tiếp",
        },
        {
          id: "c",
          text: "Vay để mint stablecoin không thế chấp, khiến TWAP của mọi pool lệch theo",
        },
        {
          id: "d",
          text: "Vay lượng lớn, bẻ giá spot của một pool để giao thức đọc giá sai rồi khai thác, trả nợ trong cùng tx",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 29 (sơ đồ) và slide 35: never use one pool's spot price as an oracle (that's the flash-loan attack, S8). Vốn lớn tức thời làm price impact cực lớn trong một tx; slide 47 nêu các vụ bZx (2020), Beanstalk (2022).",
      source: "/references/blockchain-session-10-slides.pdf#page=29",
    },
    {
      id: "bc-s10-q49",
      prompt: "Ghép loại stablecoin với bảo chứng và rủi ro chính:",
      options: [
        {
          id: "a",
          text: "Fiat-backed (DAI): crypto trong CDP, rủi ro thanh lý; algorithmic (USDT): T-bills, rủi ro kiểm duyệt",
        },
        {
          id: "b",
          text: "Crypto over-coll. (USDC): code + token anh em, death spiral; fiat-backed (UST): USD trong ngân hàng, rủi ro dự trữ",
        },
        {
          id: "c",
          text: "Fiat-backed (USDC): USD trong ngân hàng, rủi ro tập trung; algorithmic (UST): code + token anh em, death spiral",
        },
        {
          id: "d",
          text: "Algorithmic (DAI): USD trong ngân hàng, rủi ro tập trung; crypto over-coll. (UST): CDP, thanh lý",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 30: fiat-backed (USDC, USDT): \\$ in a bank, centralization/censorship/reserves; crypto over-collateralized (DAI/Sky): crypto in a CDP, collateral crash/liquidation; algorithmic (UST, dead): code + a sister token, reflexive death spiral.",
      source: "/references/blockchain-session-10-slides.pdf#page=30",
    },
    {
      id: "bc-s10-q50",
      prompt: "Slide 30 nói \"a stablecoin is a promise\". Loại stablecoin cho biết điều gì?",
      options: [
        {
          id: "a",
          text: "Lãi suất mà người giữ stablecoin sẽ được nhận",
        },
        {
          id: "b",
          text: "Chain nào phát hành và phí chuyển là bao nhiêu",
        },
        {
          id: "c",
          text: "Tỉ lệ thế chấp mà mọi loại đều phải duy trì",
        },
        {
          id: "d",
          text: "Bạn phải tin ai, và nó có thể vỡ theo cách nào",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 30: the type tells you who you must trust and how it can break.",
      source: "/references/blockchain-session-10-slides.pdf#page=30",
    },
    {
      id: "bc-s10-q51",
      prompt: "Điểm yếu cố hữu của stablecoin fiat-backed như USDC, USDT là gì?",
      options: [
        {
          id: "a",
          text: "Tập trung: nhà phát hành có thể đóng băng hoặc blacklist địa chỉ, và phụ thuộc chất lượng dự trữ",
        },
        {
          id: "b",
          text: "Thế chấp crypto biến động nên CDP có thể bị thanh lý hàng loạt khi thị trường sập",
        },
        {
          id: "c",
          text: "Không có bảo chứng cứng nên dễ rơi vào vòng xoáy mint và burn với token anh em khi mất niềm tin",
        },
        {
          id: "d",
          text: "Không thể đổi lại USD với nhà phát hành, nên giá chỉ do arbitrage trên DEX quyết định",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 31: 1 token ↔ \\$1 held in banks & T-bills, redeemable with the issuer; simple, deep liquidity, but centralized: issuer can freeze/blacklist; depends on reserve quality + banking system.",
      source: "/references/blockchain-session-10-slides.pdf#page=31",
    },
    {
      id: "bc-s10-q52",
      prompt: "Vụ USDC mất peg tháng 3/2023 diễn ra thế nào?",
      options: [
        {
          id: "a",
          text: "Hacker rút 3.3 tỷ USDC qua bridge, USDC rơi về \\$0 và không bao giờ peg lại",
        },
        {
          id: "b",
          text: "Circle tự mint thêm 3.3 tỷ USDC không bảo chứng, giá rơi khoảng \\$0.88 và mất gần một năm mới peg lại",
        },
        {
          id: "c",
          text: "3.3 tỷ USD dự trữ kẹt ở SVB, USDC rơi khoảng \\$0.88 rồi peg lại sau vài ngày khi tiền gửi được bảo đảm",
        },
        {
          id: "d",
          text: "Oracle Chainlink báo sai giá USDC trong vài giờ, làm các giao thức cho vay thanh lý nhầm 3.3 tỷ USD",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 31: depeg case, USDC, Mar 2023: \\$3.3B stuck in SVB, USDC fell to ~\\$0.88, repegged in days once deposits were guaranteed.",
      source: "/references/blockchain-session-10-slides.pdf#page=31",
    },
    {
      id: "bc-s10-q53",
      prompt: "DAI (MakerDAO, nay là Sky) được tạo ra theo cơ chế nào?",
      options: [
        {
          id: "a",
          text: "Gửi USD vào ngân hàng của Maker, nhận DAI theo tỉ lệ 1:1 và đổi lại được bất cứ lúc nào",
        },
        {
          id: "b",
          text: "Burn token quản trị MKR để mint DAI, giữ peg bằng arbitrage giữa hai token",
        },
        {
          id: "c",
          text: "Khóa crypto vào CDP/Vault thế chấp vượt mức (ví dụ 150%+) rồi mint DAI dựa trên đó",
        },
        {
          id: "d",
          text: "Gửi LP token Uniswap vào vault, DAI được mint theo phí swap mà pool tạo ra",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 32: lock crypto in a CDP/Vault, mint DAI against it; over-collateralized (e.g. 150%+) as a buffer; if collateral falls, the CDP is liquidated, same mechanics as lending.",
      source: "/references/blockchain-session-10-slides.pdf#page=32",
    },
    {
      id: "bc-s10-q54",
      prompt: "Slide 32 nhận xét gì về mức phi tập trung của DAI hiện nay?",
      options: [
        {
          id: "a",
          text: "Khá phi tập trung, nhưng nay dựa nhiều vào stablecoin fiat làm thế chấp",
        },
        {
          id: "b",
          text: "Hoàn toàn phi tập trung vì chỉ nhận ETH làm thế chấp",
        },
        {
          id: "c",
          text: "Tập trung như USDC vì Maker giữ toàn bộ dự trữ ở ngân hàng",
        },
        {
          id: "d",
          text: "Không còn thế chấp nào, peg được giữ bằng thuật toán mint/burn như UST",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 32: decentralized-ish, but leans on fiat stablecoins as collateral today.",
      source: "/references/blockchain-session-10-slides.pdf#page=32",
    },
    {
      id: "bc-s10-q55",
      prompt: "UST giữ peg bằng cơ chế nào trước khi sụp đổ?",
      options: [
        {
          id: "a",
          text: "Arbitrage mint/burn với token anh em LUNA, không có thế chấp cứng",
        },
        {
          id: "b",
          text: "Dự trữ USD và T-bills trong ngân hàng, đổi lại được với Terraform",
        },
        {
          id: "c",
          text: "Thế chấp ETH vượt mức trong CDP, thanh lý khi ETH giảm giá mạnh",
        },
        {
          id: "d",
          text: "Oracle Chainlink cố định giá 1 USD cho mọi giao dịch trên chain",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 33: UST held its peg by a mint/burn arbitrage with sister token LUNA, no hard collateral. Anchor trả ~20% APY nên nhu cầu UST là nhu cầu được trợ giá.",
      source: "/references/blockchain-session-10-slides.pdf#page=33",
    },
    {
      id: "bc-s10-q56",
      prompt: "Chuỗi sự kiện nào mô tả đúng death spiral của Terra/UST tháng 5/2022?",
      options: [
        {
          id: "a",
          text: "LUNA tăng giá → arbitrage burn UST → cung UST cạn → UST vượt peg lên \\$1.2 → sụp đổ",
        },
        {
          id: "b",
          text: "Anchor tăng APY lên 40% → người gửi rút hết LUNA → validator bỏ mạng → chain dừng sản xuất block",
        },
        {
          id: "c",
          text: "UST trượt peg → arbitrage mint thêm LUNA → giá LUNA sập → niềm tin vào UST giảm → lặp lại",
        },
        {
          id: "d",
          text: "Oracle báo sai giá LUNA → thanh lý CDP → DAI mất peg → UST mất peg theo",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 33: UST slips, arbitrage mints more LUNA, LUNA price crashes, less faith in UST, reflexive death spiral; ~\\$40B evaporated in days.",
      source: "/references/blockchain-session-10-slides.pdf#page=33",
    },
    {
      id: "bc-s10-q57",
      prompt: "Bài học slide rút ra từ Terra/UST là gì?",
      options: [
        {
          id: "a",
          text: "Stablecoin cần APY cao để giữ người dùng khi thị trường xấu",
        },
        {
          id: "b",
          text: "Thuật toán chỉ thất bại vì oracle cập nhật giá quá chậm",
        },
        {
          id: "c",
          text: "Mọi stablecoin đều sẽ sụp nếu TVL vượt 40 tỷ USD",
        },
        {
          id: "d",
          text: "Peg không bảo chứng cộng lợi suất trợ giá thì rất mong manh",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 33: lesson: an unbacked peg + subsidized yield is fragile. Liên hệ slide 7 (economic risk) và slide 37 (lợi suất đến từ đâu).",
      source: "/references/blockchain-session-10-slides.pdf#page=33",
    },
    {
      id: "bc-s10-q58",
      prompt: "Oracle problem xuất phát từ đâu?",
      options: [
        {
          id: "a",
          text: "Giá trên DEX luôn chậm hơn CEX vài block nên contract không tin được",
        },
        {
          id: "b",
          text: "Mỗi node có đồng hồ riêng nên không thống nhất được thời điểm chốt giá",
        },
        {
          id: "c",
          text: "Gas quá cao nên contract không thể gọi API của sàn giao dịch",
        },
        {
          id: "d",
          text: "EVM là sandbox, contract không tự thấy dữ liệu off-chain như giá ETH/USD",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 34: the EVM is sandboxed (Buổi 5): a contract cannot see off-chain data; lending, derivatives, stablecoins all need a price, they need an oracle.",
      source: "/references/blockchain-session-10-slides.pdf#page=34",
    },
    {
      id: "bc-s10-q59",
      prompt: "Vì sao oracle trở thành một bề mặt tấn công?",
      options: [
        {
          id: "a",
          text: "Oracle giữ private key của mọi người dùng để ký thay giao dịch cập nhật giá của họ",
        },
        {
          id: "b",
          text: "Oracle chạy ngoài chain nên không bị tính gas, dễ bị spam làm nghẽn mạng",
        },
        {
          id: "c",
          text: "Oracle có thể sửa trực tiếp storage của contract mà không cần gọi hàm hay trả gas nào",
        },
        {
          id: "d",
          text: "Giao thức phải tin dữ liệu oracle; giá sai có thể thanh lý oan người vay hoặc tạo nợ xấu",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 34: an oracle brings external data on-chain, and becomes a trusted attack surface. Garbage in, garbage out: a wrong price liquidates the innocent or mints bad debt.",
      source: "/references/blockchain-session-10-slides.pdf#page=34",
    },
    {
      id: "bc-s10-q60",
      prompt: "Chainlink và Pyth cung cấp giá theo cách nào?",
      options: [
        {
          id: "a",
          text: "Chainlink: đọc giá spot của một pool Uniswap mỗi block; Pyth là bản sao TWAP của Chainlink trên Solana",
        },
        {
          id: "b",
          text: "Chainlink: một máy chủ duy nhất của Google ký giá; Pyth: validator Ethereum bỏ phiếu giá",
        },
        {
          id: "c",
          text: "Chainlink: người dùng tự nhập giá khi gửi giao dịch; Pyth: governance cập nhật giá mỗi ngày",
        },
        {
          id: "d",
          text: "Chainlink: mạng node phi tập trung gộp nhiều nguồn rồi đẩy feed on-chain; Pyth là phương án pull",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 35: Chainlink: a decentralized network of nodes aggregates many sources, a push feed on-chain; pull/low-latency feeds for fast markets; Pyth is a pull-based alternative.",
      source: "/references/blockchain-session-10-slides.pdf#page=35",
    },
    {
      id: "bc-s10-q61",
      prompt: "Vì sao TWAP giúp chống thao túng giá trong một block?",
      options: [
        {
          id: "a",
          text: "Giá được lấy trung bình theo thời gian qua nhiều block, nên bẻ giá trong một block gần như vô dụng",
        },
        {
          id: "b",
          text: "TWAP lấy giá từ CEX thay vì DEX, nên flash loan trên DEX hoàn toàn không ảnh hưởng tới giá đọc được",
        },
        {
          id: "c",
          text: "TWAP khóa giá cố định trong 24 giờ, mọi giao dịch trong ngày đều dùng chung giá đã chốt lúc nửa đêm",
        },
        {
          id: "d",
          text: "TWAP chỉ cập nhật khi governance bỏ phiếu, nên kẻ tấn công không chạm vào được",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 35: TWAP (time-weighted average price from a DEX): averaging over blocks makes a single-block manipulation useless.",
      source: "/references/blockchain-session-10-slides.pdf#page=35",
    },
    {
      id: "bc-s10-q62",
      prompt: "Nhóm biện pháp phòng thủ oracle nào được slide 35 liệt kê?",
      options: [
        {
          id: "a",
          text: "Dùng giá spot của pool lớn nhất, cập nhật mỗi block, bỏ qua kiểm tra dữ liệu cũ",
        },
        {
          id: "b",
          text: "Cho admin nhập giá thủ công khi thị trường biến động, kèm multisig 2-of-3",
        },
        {
          id: "c",
          text: "Cho admin nhập giá thủ công khi thị trường biến động mạnh, kèm multisig 2-of-3 để duyệt",
        },
        {
          id: "d",
          text: "Nhiều nguồn, TWAP, kiểm tra dữ liệu cũ (staleness), giới hạn hợp lý, circuit breaker",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 35: defenses: multiple sources, TWAP, staleness checks, sanity bounds, circuit breakers. Never use one pool's spot price as an oracle.",
      source: "/references/blockchain-session-10-slides.pdf#page=35",
    },
    {
      id: "bc-s10-q63",
      prompt: "Liquid staking (ví dụ Lido stETH) giải quyết vấn đề gì của staking thường?",
      options: [
        {
          id: "a",
          text: "Staking cần 32 ETH; liquid staking cho stake mà không chịu rủi ro slashing nào",
        },
        {
          id: "b",
          text: "Vốn stake bị đóng băng; liquid staking trả token biên nhận dùng được khắp DeFi",
        },
        {
          id: "c",
          text: "Phần thưởng staking thấp; liquid staking nhân đôi phần thưởng bằng đòn bẩy",
        },
        {
          id: "d",
          text: "Validator phải chạy node; liquid staking cho chạy node trên điện thoại",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 36: staking (Buổi 5) khóa ETH để bảo vệ PoS nhưng capital is illiquid; liquid staking (Lido stETH): stake ETH, get a liquid receipt token usable across DeFi.",
      source: "/references/blockchain-session-10-slides.pdf#page=36",
    },
    {
      id: "bc-s10-q64",
      prompt: "Restaking (EigenLayer) là gì, và rủi ro chính slide nêu là gì?",
      options: [
        {
          id: "a",
          text: "Tái dùng ETH đã stake để bảo vệ dịch vụ khác (AVS) lấy thêm lợi suất; rủi ro slashing chồng lớp",
        },
        {
          id: "b",
          text: "Stake lại phần thưởng staking để lãi kép; rủi ro duy nhất là phí gas cao hơn",
        },
        {
          id: "c",
          text: "Rút stake rồi stake lại ở validator khác để lấy lãi cao hơn; rủi ro là mất phần thưởng của một epoch",
        },
        {
          id: "d",
          text: "Dùng stETH làm thế chấp vay ETH để stake tiếp nhiều vòng; rủi ro là bị IL trên pool Curve stETH/ETH",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 36: restaking: re-use staked ETH to secure other services (AVSs) for extra yield; layered slashing risk: one stake now backs many systems.",
      source: "/references/blockchain-session-10-slides.pdf#page=36",
    },
    {
      id: "bc-s10-q65",
      prompt: "Nguồn nào được slide 37 xem là lợi suất thật?",
      options: [
        {
          id: "a",
          text: "Phí swap, lãi người vay trả, phần thưởng staking, doanh thu tài sản thực (RWA)",
        },
        {
          id: "b",
          text: "Token mới được mint để trả thưởng, kèm cam kết khóa vốn càng lâu thì APY càng cao",
        },
        {
          id: "c",
          text: "Tiền gửi của người tham gia sau dùng để trả lãi cho người tham gia trước",
        },
        {
          id: "d",
          text: "Phần thưởng airdrop tương lai mà đội dự án hứa sẽ phát cho người gửi sớm",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 37: legit sources: swap fees, borrower interest, staking rewards, real-world revenue (RWA). Red flag: yield paid in a freshly minted token with no revenue behind it.",
      source: "/references/blockchain-session-10-slides.pdf#page=37",
    },
    {
      id: "bc-s10-q66",
      prompt: "Dấu hiệu nào slide 37 coi là mô hình ponzi/rug?",
      options: [
        {
          id: "a",
          text: "Lợi suất biến động theo khối lượng swap của pool",
        },
        {
          id: "b",
          text: "Lãi gửi thấp hơn lãi vay vì có reserve factor",
        },
        {
          id: "c",
          text: "Vault tuân theo chuẩn ERC-4626 và công bố tỉ lệ share",
        },
        {
          id: "d",
          text: "\"Bảo đảm 3%/ngày\" kèm quyền mint bị ẩn trong hợp đồng",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 37: \"Guaranteed 3%/day\" + hidden mint authority = ponzi/rug pattern (câu 30 giữa kỳ).",
      source: "/references/blockchain-session-10-slides.pdf#page=37",
    },
    {
      id: "bc-s10-q67",
      prompt: "ERC-4626 được slide 37 mô tả thế nào?",
      options: [
        {
          id: "a",
          text: "Chuẩn stablecoin thuật toán: gửi asset, nhận token neo giá; bảo đảm peg bằng arbitrage",
        },
        {
          id: "b",
          text: "Chuẩn LP token của Uniswap: gửi hai token, nhận share; tự bù impermanent loss bằng phí swap tích lũy",
        },
        {
          id: "c",
          text: "Chuẩn vault token hóa: gửi asset, nhận share sinh lời; chỉ là cách đóng gói, không bảo đảm nguồn lợi suất",
        },
        {
          id: "d",
          text: "Chuẩn oracle: gửi asset làm cọc, nhận quyền báo giá on-chain; bị slash nếu báo giá sai so với TWAP",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 37: ERC-4626 = the standard tokenized-vault interface (Buổi 7): deposit an asset, get shares that accrue yield; a common packaging, not a guarantee of source.",
      source: "/references/blockchain-session-10-slides.pdf#page=37",
    },
    {
      id: "bc-s10-q68",
      prompt: "Bản thiết kế đồ án 2 trang nộp ở Buổi 10 phải gồm những phần nào?",
      options: [
        {
          id: "a",
          text: "Bài toán; bảng giá token; kế hoạch marketing; danh sách nhà đầu tư dự kiến và lộ trình gọi vốn từng vòng",
        },
        {
          id: "b",
          text: "Mã nguồn đầy đủ; kết quả audit bên ngoài; địa chỉ contract trên mainnet; video demo giao diện hoàn chỉnh",
        },
        {
          id: "c",
          text: "Bài toán; tokenomics; whitepaper 20 trang; cam kết APY tối thiểu cho người dùng sớm",
        },
        {
          id: "d",
          text: "Bài toán và phạm vi; kiến trúc có sơ đồ; thiết kế hợp đồng; luồng dữ liệu và an toàn kèm 2 rủi ro",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 39: 2 pages per team: (i) problem & scope, (ii) architecture + diagram, (iii) contract design (state, key functions, standards), (iv) data flow & security, 2 risks + mitigations. Đây là pass/fail gate: không nộp thì đồ án không được tiếp tục.",
      source: "/references/blockchain-session-10-slides.pdf#page=39",
    },
    {
      id: "bc-s10-q69",
      prompt: "Theo rubric duyệt thiết kế, bản thiết kế đạt khi nào?",
      options: [
        {
          id: "a",
          text: "Có giao diện chạy được và contract đã deploy",
        },
        {
          id: "b",
          text: "Chọn đúng một chủ đề DeFi như AMM hoặc lending",
        },
        {
          id: "c",
          text: "Có đủ phạm vi, kiến trúc, hợp đồng và 2 rủi ro",
        },
        {
          id: "d",
          text: "Có ít nhất 4 hợp đồng và một token riêng",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 40: gate = pass if scope + architecture + contracts + 2 risks are all present. Chủ đề DeFi (#4 AMM, #13 lending, #8 stablecoin, #9 prediction) chỉ được gợi ý áp dụng toán hôm nay.",
      source: "/references/blockchain-session-10-slides.pdf#page=40",
    },
    {
      id: "bc-s10-q70",
      prompt: "Điều kiện đạt (pass) của Lab 10 là gì?",
      options: [
        {
          id: "a",
          text: "Đọc được dự trữ của pool thật qua RPC và tính đúng giá spot",
        },
        {
          id: "b",
          text: "Lab 10.1 in được bảng swap và mọi assert IL của Lab 10.2 in OK",
        },
        {
          id: "c",
          text: "Deploy một AMM lên TrustKeys và swap thành công một lần",
        },
        {
          id: "d",
          text: "Giải đúng giá thanh lý ở Lab 10.4 và nộp đồ thị đường cong",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 41 và worksheet: pass = 10.1 table + 10.2 all OK. Lab 10.3 (đọc pool) và 10.4 (bonus HF) không thuộc điều kiện đạt. Lab chỉ dùng Python stdlib, không deploy hợp đồng.",
      source: "/references/blockchain-session-10-slides.pdf#page=41",
    },
    {
      id: "bc-s10-q71",
      prompt: "Lab 10.3 đọc giá của một pool Uniswap v2 bằng cách nào?",
      options: [
        {
          id: "a",
          text: "Gọi eth_feeHistory của pool để lấy giá trung bình có trọng số của 20 block gần nhất",
        },
        {
          id: "b",
          text: "Một eth_call tới getReserves() (0x0902f1ac), giải mã hai uint112 rồi lấy tỉ số dự trữ",
        },
        {
          id: "c",
          text: "Đọc event Swap mới nhất qua getLogs rồi lấy giá thực thi của lệnh đó làm giá spot",
        },
        {
          id: "d",
          text: "Gửi một swap nhỏ qua MetaMask rồi tính giá từ receipt của giao dịch",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 43 và worksheet Lab 10.3: one eth_call to getReserves() (selector 0x0902f1ac), decode 2 × uint112, scale by token decimals, price = ratio. Kết quả gồm reserve0, reserve1, blockTimestampLast.",
      source: "/references/blockchain-session-10-slides.pdf#page=43",
    },
    {
      id: "bc-s10-q72",
      prompt: "Worksheet Q6: nếu quên rằng USDC có 6 decimals còn WETH có 18 decimals khi lấy tỉ số dự trữ, điều gì xảy ra?",
      options: [
        {
          id: "a",
          text: "Giá lệch 12 lần, vì chênh lệch decimals của hai token được cộng dồn theo cấp số cộng khi lấy tỉ số dự trữ",
        },
        {
          id: "b",
          text: "Giá vẫn đúng, vì tỉ số tự triệt tiêu decimals khi hai token cùng là ERC-20",
        },
        {
          id: "c",
          text: "Giá lệch $10^{12}$ lần, vì phải chia reserve0 cho $10^6$ và reserve1 cho $10^{18}$ trước khi chia",
        },
        {
          id: "d",
          text: "Giá lệch đúng 0.3%, vì decimals chỉ ảnh hưởng tới cách pool tính phí swap trên phần input của trader",
        },
      ],
      correctOptionId: "c",
      explanation: "Worksheet Lab 10.3: price_weth_in_usdc = (reserve0/1e6) / (reserve1/1e18). Raw integer là base units (decimals là metadata hiển thị, Buổi 7), nên bỏ qua decimals làm tỉ số sai một hệ số $10^{18}/10^{6} = 10^{12}$.",
      source: "/references/blockchain-session-10-worksheet.pdf#page=4",
    },
    {
      id: "bc-s10-q73",
      prompt: "Đọc pool trên TrustKeys L1 ở Lab 10.3 có cần ExtraDataToPOAMiddleware không?",
      options: [
        {
          id: "a",
          text: "Không với eth_call thô; chỉ get_block của web3.py mới cần middleware PoA",
        },
        {
          id: "b",
          text: "Có, mọi lời gọi tới chuỗi PoA đều cần middleware kể cả eth_call",
        },
        {
          id: "c",
          text: "Không, vì TrustKeys đã chuyển sang PoS nên extraData chỉ còn 32 byte",
        },
        {
          id: "d",
          text: "Có, nhưng chỉ khi pool dùng token có 18 decimals như WETH",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 43 và worksheet: raw eth_call needs no PoA middleware (only get_block does). Lab 5.2 đã gặp lỗi ExtraDataLengthError khi đọc block của chuỗi clique.",
      source: "/references/blockchain-session-10-slides.pdf#page=43",
    },
    {
      id: "bc-s10-q74",
      prompt: "Bài về nhà 1 yêu cầu viết hàm get_amount_in. Hàm đó tính gì và kiểm tra thế nào?",
      options: [
        {
          id: "a",
          text: "Lượng phí LP nhận từ một swap, rồi kiểm tổng phí bằng mức tăng của k sau lệnh",
        },
        {
          id: "b",
          text: "Lượng X cần bơm vào để nhận đúng dy, rồi kiểm get_amount_out(get_amount_in(dy)) ≈ dy",
        },
        {
          id: "c",
          text: "Giá spot sau swap, rồi kiểm nó bằng đúng giá thực thi của lệnh có cùng kích thước trước đó",
        },
        {
          id: "d",
          text: "Lượng LP token được mint khi gửi dy, rồi kiểm tỉ lệ sở hữu không đổi sau gửi",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 44 và worksheet homework 1: add get_amount_in(dy, x, y, fee) (inverse swap: how much X to put in for an exact dy out) and verify it round-trips with get_amount_out.",
      source: "/references/blockchain-session-10-slides.pdf#page=44",
    },
  ],
};
