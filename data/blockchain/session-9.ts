import type { Chapter } from "@/types/quiz";

// Câu hỏi bám Session09-slides.pdf và worksheet Lab 9 của môn Blockchain Technology and Cryptocurrency (TS. Nguyễn Trung Thành), tạo ngày 09/12/2026; đối chiếu và bổ sung theo Bo50CauHoiOnTap_Buoi9 của giảng viên.
// `source` mở public/references/blockchain-session-9-slides.pdf hoặc blockchain-session-9-worksheet.pdf đúng trang (số slide trùng số trang PDF).

export const session9: Chapter = {
  id: "session-9",
  title: "Session 9: Phát triển DApp full-stack",
  description: "71 câu ôn tập Session 9 và Lab 9: frontend web3 không backend, đọc và ghi qua viem, chuẩn ví EIP-1193, EIP-6963, WalletConnect, SIWE, wagmi, vòng đời giao dịch, getLogs và indexer, IPFS và Arweave, account abstraction ERC-4337 và EIP-7702.",
  revision: 2,
  questions: [
    {
      id: "bc-s9-q01",
      prompt: "Phần ôn lại Session 8 nói gì về một hợp đồng không có frontend?",
      options: [
        {
          id: "a",
          text: "Gần như không ai dùng được, nên hôm nay đặt giao diện thật trước hợp đồng",
        },
        {
          id: "b",
          text: "Vẫn dùng tốt vì người dùng có thể tự gọi hàm qua Remix như trong các lab trước",
        },
        {
          id: "c",
          text: "Không deploy được lên mainnet vì thiếu ABI công khai cho người dùng",
        },
        {
          id: "d",
          text: "Bị coi là kém an toàn vì không có tầng nào kiểm tra input trước khi gọi",
        },
      ],
      correctOptionId: "a",
      explanation: "\"A contract with no frontend is a contract almost nobody can use.\" Tới Session 8 mọi thứ chạy qua CLI/Remix; Session 9 đặt UI thật lên trước hợp đồng.",
      source: "/references/blockchain-session-9-slides.pdf#page=4",
    },
    {
      id: "bc-s9-q02",
      prompt: "Theo quy chế thi giữa kỳ, điểm Phần A (MCQ) tính thế nào và chiếm bao nhiêu điểm giữa kỳ?",
      options: [
        {
          id: "a",
          text: "$\\frac{\\text{correct}}{30} \\times 10$, chiếm 40% (seminar Phần B 60%)",
        },
        {
          id: "b",
          text: "$\\frac{\\text{correct}}{50} \\times 10$, chiếm 60% (seminar Phần B 40%)",
        },
        {
          id: "c",
          text: "$\\frac{\\text{correct}}{30} \\times 10$, chiếm 60% (seminar Phần B 40%)",
        },
        {
          id: "d",
          text: "Mỗi câu 0,5 điểm, chiếm 50% (seminar Phần B 50%)",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 5: 30 câu, 50 phút, score = (correct / 30) × 10; Part A = 60% điểm giữa kỳ, Part B seminar = 40%. 50 là số phút, không phải số câu.",
      source: "/references/blockchain-session-9-slides.pdf#page=5",
    },
    {
      id: "bc-s9-q03",
      prompt: "Trong DApp, trạng thái (state) như số dư nằm ở đâu?",
      options: [
        {
          id: "a",
          text: "Database của server dApp, được đồng bộ định kỳ lên chain",
        },
        {
          id: "b",
          text: "Trong ví người dùng; chain chỉ lưu băm của số dư",
        },
        {
          id: "c",
          text: "Trên blockchain, công khai; frontend chỉ là cửa sổ nhìn vào",
        },
        {
          id: "d",
          text: "Trong RPC node của nhà phát triển, người khác không đọc được",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 7: State: web2 = your server DB, web3 = the blockchain. Không có server riêng giữ số dư; frontend là \"cửa sổ\" nhìn vào trạng thái công khai.",
      source: "/references/blockchain-session-9-slides.pdf#page=7",
    },
    {
      id: "bc-s9-q04",
      prompt: "Ở DApp, việc \"đăng nhập\" (auth) tương ứng với gì?",
      options: [
        {
          id: "a",
          text: "Email và password được lưu ở server của dApp, ví chỉ để trả gas",
        },
        {
          id: "b",
          text: "Ví giữ khóa và ký để chứng minh quyền với địa chỉ",
        },
        {
          id: "c",
          text: "Gửi một giao dịch trả gas mỗi lần mở trang",
        },
        {
          id: "d",
          text: "RPC node cấp session cookie sau khi đọc số dư",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 7: Auth: web2 = email + password on server; web3 = wallet (a key signs).",
      source: "/references/blockchain-session-9-slides.pdf#page=7",
    },
    {
      id: "bc-s9-q05",
      prompt: "Thao tác GHI (write) trong web3 đi theo đường nào?",
      options: [
        {
          id: "a",
          text: "POST tới API, server sửa DB rồi ghi log lên chain",
        },
        {
          id: "b",
          text: "eth_call tới RPC node, node cập nhật state ngay",
        },
        {
          id: "c",
          text: "Ví gửi thông điệp SIWE, server cập nhật số dư",
        },
        {
          id: "d",
          text: "Giao dịch đã ký → mempool → block",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 7: Write: web2 = POST, server mutates DB; web3 = signed tx → mempool → block. eth_call chỉ dùng để đọc.",
      source: "/references/blockchain-session-9-slides.pdf#page=7",
    },
    {
      id: "bc-s9-q06",
      prompt: "Theo slide \"the split that defines everything\", thao tác ĐỌC cần gì?",
      options: [
        {
          id: "a",
          text: "Cần ví kết nối và một chữ ký xác nhận, nhưng không tốn gas",
        },
        {
          id: "b",
          text: "Cần một giao dịch nhỏ trả gas để node trả kết quả",
        },
        {
          id: "c",
          text: "Chỉ cần RPC node (eth_call, getLogs): không ví, không gas",
        },
        {
          id: "d",
          text: "Cần API key của block explorer và một chữ ký SIWE",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 8: READ = free eth_call / getLogs through an RPC node. No wallet, no gas. WRITE = giao dịch ví ký và người dùng trả gas.",
      source: "/references/blockchain-session-9-slides.pdf#page=8",
    },
    {
      id: "bc-s9-q07",
      prompt: "Provider khác signer ở điểm nào?",
      options: [
        {
          id: "a",
          text: "Provider giữ khóa và ký; signer chỉ đọc state công khai",
        },
        {
          id: "b",
          text: "Provider gửi giao dịch; signer chỉ ước lượng gas",
        },
        {
          id: "c",
          text: "Provider chỉ đọc state công khai; signer giữ khóa để ký",
        },
        {
          id: "d",
          text: "Provider chạy trong ví; signer chạy trên RPC node",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 8: a provider only reads public state; a signer controls the key. Worksheet Q3: đọc không bao giờ cần signer.",
      source: "/references/blockchain-session-9-slides.pdf#page=8",
    },
    {
      id: "bc-s9-q08",
      prompt: "Trong viem, hai client nào phản ánh sự phân đôi đọc và ghi?",
      options: [
        {
          id: "a",
          text: "wallet client để đọc, public client để gửi giao dịch",
        },
        {
          id: "b",
          text: "public client để đọc, wallet client để ghi và ký",
        },
        {
          id: "c",
          text: "http client để đọc, websocket client để ghi",
        },
        {
          id: "d",
          text: "test client để đọc, public client để ghi",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 8: Two viem clients mirror this: public client (read) vs wallet client (write/sign).",
      source: "/references/blockchain-session-9-slides.pdf#page=8",
    },
    {
      id: "bc-s9-q09",
      prompt: "Vì sao lab định nghĩa TrustKeys bằng defineChain?",
      options: [
        {
          id: "a",
          text: "viem/wagmi chưa có sẵn TrustKeys, nên định nghĩa một lần rồi dùng lại khắp nơi",
        },
        {
          id: "b",
          text: "Để viem bỏ qua kiểm tra chainId khi ví ký giao dịch trên mạng thử",
        },
        {
          id: "c",
          text: "Vì TrustKeys yêu cầu mỗi app tự chạy một RPC node riêng thay vì dùng RPC chung",
        },
        {
          id: "d",
          text: "Để mỗi trang có chain object riêng, tránh xung đột giữa các tab",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 10: viem/wagmi don't ship TrustKeys → defineChain once, import it everywhere (Node, browser, wagmi).",
      source: "/references/blockchain-session-9-slides.pdf#page=10",
    },
    {
      id: "bc-s9-q10",
      prompt: "Trong đoạn code viem ở slide, hai client dùng transport nào?",
      options: [
        {
          id: "a",
          text: "public client dùng custom(window.ethereum); wallet client dùng http()",
        },
        {
          id: "b",
          text: "public client dùng http(); wallet client dùng custom(window.ethereum)",
        },
        {
          id: "c",
          text: "Cả hai dùng http() tới RPC của TrustKeys, ví ký qua cùng kênh",
        },
        {
          id: "d",
          text: "Cả hai dùng custom(window.ethereum) để mọi thao tác đi qua ví",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 10: createPublicClient({ transport: http() }) để ĐỌC qua RPC; createWalletClient({ transport: custom(window.ethereum) }) để GHI qua ví trong trình duyệt.",
      source: "/references/blockchain-session-9-slides.pdf#page=10",
    },
    {
      id: "bc-s9-q11",
      prompt: "Chain object TrustKeys trong lab có chainId và native coin nào?",
      options: [
        {
          id: "a",
          text: "chainId 11968, coin CTK (18 decimals)",
        },
        {
          id: "b",
          text: "chainId 1, coin ETH (18 decimals)",
        },
        {
          id: "c",
          text: "chainId 11968, coin TKC (18 decimals)",
        },
        {
          id: "d",
          text: "chainId 97, coin TKC (9 decimals)",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 10: id: 11968, nativeCurrency TrustKeys Coin, symbol TKC, decimals 18. CTK là ClassToken bạn deploy ở Session 7, không phải native coin.",
      source: "/references/blockchain-session-9-slides.pdf#page=10",
    },
    {
      id: "bc-s9-q12",
      prompt: "Gọi readContract(balanceOf) qua public client thực chất là gì?",
      options: [
        {
          id: "a",
          text: "Một giao dịch có gas bằng 0 nên được validator ưu tiên",
        },
        {
          id: "b",
          text: "Một chữ ký personal_sign gửi tới node để xin số dư",
        },
        {
          id: "c",
          text: "Một eth_call: node tính rồi trả kết quả, không gas, không chữ ký",
        },
        {
          id: "d",
          text: "Một getLogs quét event Transfer từ block 0 rồi cộng dồn thành số dư",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 11: a view call off-chain = an eth_call: the node computes, returns, charges nothing.",
      source: "/references/blockchain-session-9-slides.pdf#page=11",
    },
    {
      id: "bc-s9-q65",
      prompt: "Hàm nào của viem dùng để đọc balanceOf của một token ERC-20?",
      options: [
        {
          id: "a",
          text: "writeContract với functionName: \"balanceOf\"",
        },
        {
          id: "b",
          text: "readContract qua public client, functionName: \"balanceOf\"",
        },
        {
          id: "c",
          text: "simulateContract rồi đọc kết quả từ receipt",
        },
        {
          id: "d",
          text: "getContractEvents lọc mọi event Transfer của địa chỉ đó rồi cộng dồn",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 11: publicClient.readContract({ address: token, abi: erc20Abi, functionName: \"balanceOf\", args: [user] }), tức một eth_call. writeContract là để ghi; simulateContract để thử trước khi ghi.",
      source: "/references/blockchain-session-9-slides.pdf#page=11",
    },
    {
      id: "bc-s9-q13",
      prompt: "Giá trị bal trả về từ readContract có kiểu gì?",
      options: [
        {
          id: "a",
          text: "number của JavaScript, đã chia decimals",
        },
        {
          id: "b",
          text: "string thập phân để hiển thị ngay",
        },
        {
          id: "c",
          text: "hex string thô, phải tự decode",
        },
        {
          id: "d",
          text: "bigint, viem tự giải mã theo ABI",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 11: viem infers types from the ABI, bal is a bigint, decoded for you. uint256 có thể vượt giới hạn number của JavaScript.",
      source: "/references/blockchain-session-9-slides.pdf#page=11",
    },
    {
      id: "bc-s9-q14",
      prompt: "read.js in ra extraData bytes: 97. Điều đó cho biết gì, và vì sao viem vẫn đọc được block?",
      options: [
        {
          id: "a",
          text: "TrustKeys là PoA (clique); viem đọc trong suốt, còn web3.py thô cần middleware PoA",
        },
        {
          id: "b",
          text: "TrustKeys dùng PoS; viem phải cài thêm middleware PoS riêng thì mới đọc được block",
        },
        {
          id: "c",
          text: "Header bị hỏng; viem tự cắt bớt về 32 byte còn web3.py thì không",
        },
        {
          id: "d",
          text: "extraData chứa chữ ký của ví; viem dùng ecrecover để kiểm rồi bỏ qua",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 11 và worksheet Q2: extraData > 32 byte nghĩa là chain Proof-of-Authority (clique). viem, ethers, MetaMask đọc bình thường; web3.py thô cần ExtraDataToPOAMiddleware.",
      source: "/references/blockchain-session-9-slides.pdf#page=11",
    },
    {
      id: "bc-s9-q15",
      prompt: "EIP-1193 chuẩn hóa điều gì?",
      options: [
        {
          id: "a",
          text: "Cách nhiều ví tự thông báo sự hiện diện qua sự kiện của trình duyệt",
        },
        {
          id: "b",
          text: "Thông điệp đăng nhập có domain, nonce và thời gian",
        },
        {
          id: "c",
          text: "Đối tượng provider của ví với hàm request({ method, params })",
        },
        {
          id: "d",
          text: "Kênh relay mã hóa để ví điện thoại ký qua mã QR",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 12: mọi ví trình duyệt phơi ra provider chuẩn provider.request({ method, params }). Các phương án còn lại là EIP-6963, EIP-4361 (SIWE) và WalletConnect.",
      source: "/references/blockchain-session-9-slides.pdf#page=12",
    },
    {
      id: "bc-s9-q16",
      prompt: "Method EIP-1193 nào dùng để xin kết nối tài khoản?",
      options: [
        {
          id: "a",
          text: "wallet_switchEthereumChain",
        },
        {
          id: "b",
          text: "eth_requestAccounts",
        },
        {
          id: "c",
          text: "eth_sendTransaction",
        },
        {
          id: "d",
          text: "personal_sign",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 12: eth_requestAccounts (connect), eth_sendTransaction (gửi tx), wallet_switchEthereumChain (đổi mạng), personal_sign (ký thông điệp).",
      source: "/references/blockchain-session-9-slides.pdf#page=12",
    },
    {
      id: "bc-s9-q66",
      prompt: "Method EIP-1193 wallet_switchEthereumChain dùng để làm gì?",
      options: [
        {
          id: "a",
          text: "Chuyển token sang một chain khác qua bridge có sẵn trong ví",
        },
        {
          id: "b",
          text: "Đổi tài khoản đang chọn trong ví sang một tài khoản khác",
        },
        {
          id: "c",
          text: "Thêm một RPC node dự phòng cho chain hiện tại của dApp",
        },
        {
          id: "d",
          text: "Yêu cầu ví chuyển sang mạng (chain) mà dApp đang cần",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 12 liệt kê wallet_switchEthereumChain trong các method chuẩn (đổi mạng). Lab 9: app đề nghị thêm hoặc chuyển MetaMask sang TrustKeys (chainId 11968).",
      source: "/references/blockchain-session-9-slides.pdf#page=12",
    },
    {
      id: "bc-s9-q17",
      prompt: "EIP-6963 giải quyết vấn đề gì?",
      options: [
        {
          id: "a",
          text: "Ví điện thoại không kết nối được với dApp đang mở trên máy tính",
        },
        {
          id: "b",
          text: "Nhiều extension cùng chiếm window.ethereum và tranh nhau",
        },
        {
          id: "c",
          text: "dApp phải gửi giao dịch trả gas mới đăng nhập được",
        },
        {
          id: "d",
          text: "getLogs từ block 0 bị timeout trên chain đông",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 13: old problem: several extensions all set window.ethereum → they fight over it. EIP-6963 = multi-wallet discovery.",
      source: "/references/blockchain-session-9-slides.pdf#page=13",
    },
    {
      id: "bc-s9-q18",
      prompt: "Theo EIP-6963, dApp phát hiện các ví đã cài bằng cách nào?",
      options: [
        {
          id: "a",
          text: "Đọc window.ethereum; ví nào được cài sau cùng sẽ thắng và được dùng",
        },
        {
          id: "b",
          text: "Phát eip6963:requestProvider và nghe eip6963:announceProvider",
        },
        {
          id: "c",
          text: "Gọi eth_requestAccounts lần lượt tới từng ví đã cài",
        },
        {
          id: "d",
          text: "Quét mã QR để relay trả về danh sách ví đã cài",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 13: ví tự thông báo qua sự kiện announceProvider; dApp liệt kê mọi ví và để người dùng CHỌN, hết tranh chấp.",
      source: "/references/blockchain-session-9-slides.pdf#page=13",
    },
    {
      id: "bc-s9-q19",
      prompt: "WalletConnect v2 kết nối ví điện thoại với dApp trên máy tính thế nào?",
      options: [
        {
          id: "a",
          text: "Quét QR; ví gửi private key đã mã hóa sang dApp để dApp ký hộ",
        },
        {
          id: "b",
          text: "dApp mở RPC riêng trên điện thoại rồi ký bằng khóa của chính dApp thay người dùng",
        },
        {
          id: "c",
          text: "Ví đồng bộ seed phrase lên relay để máy tính có thể ký thay",
        },
        {
          id: "d",
          text: "Quét QR; relay mã hóa chuyển yêu cầu ký sang điện thoại, khóa không rời ví",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 14: an encrypted relay carries sign requests to the phone; the key never leaves the wallet. WalletConnect (nay là Reown) v2 đứng sau hầu hết luồng QR \"Connect Wallet\".",
      source: "/references/blockchain-session-9-slides.pdf#page=14",
    },
    {
      id: "bc-s9-q20",
      prompt: "SIWE (EIP-4361) đăng nhập bằng cách nào?",
      options: [
        {
          id: "a",
          text: "Gửi giao dịch 0 ETH tới hợp đồng đăng nhập của dApp, chỉ phải trả gas một lần duy nhất",
        },
        {
          id: "b",
          text: "Ví mã hóa password bằng khóa công khai rồi gửi cho server lưu lại",
        },
        {
          id: "c",
          text: "Ký một thông điệp dễ đọc (domain, nonce, thời gian); server kiểm bằng ecrecover",
        },
        {
          id: "d",
          text: "Server phát event chứa mã OTP; ví đọc rồi gửi lại cho server",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 15: log in by signing a message, not by sending a transaction; server verifies via ecrecover (nối Session 3).",
      source: "/references/blockchain-session-9-slides.pdf#page=15",
    },
    {
      id: "bc-s9-q21",
      prompt: "Ưu điểm của SIWE theo slide là gì?",
      options: [
        {
          id: "a",
          text: "Không tốn gas, chứng minh làm chủ địa chỉ, không có password để lộ",
        },
        {
          id: "b",
          text: "Ẩn địa chỉ ví khỏi server để tăng quyền riêng tư cho người dùng khi đăng nhập",
        },
        {
          id: "c",
          text: "Không cần ví, chỉ cần RPC node là đăng nhập được",
        },
        {
          id: "d",
          text: "Lưu phiên đăng nhập on-chain nên không ai giả mạo được",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 15: Free (no gas), proves control of the address, no password to leak. Server vẫn biết địa chỉ vì nó khôi phục địa chỉ từ chữ ký.",
      source: "/references/blockchain-session-9-slides.pdf#page=15",
    },
    {
      id: "bc-s9-q67",
      prompt: "Trong thông điệp SIWE, nonce có vai trò gì?",
      options: [
        {
          id: "a",
          text: "Làm mỗi thông điệp chỉ dùng một lần, chống dùng lại chữ ký cũ (replay)",
        },
        {
          id: "b",
          text: "Đếm số giao dịch đã gửi từ địa chỉ để tính phí gas cho lần đăng nhập",
        },
        {
          id: "c",
          text: "Cho biết chainId để ví chọn đúng mạng trước khi ký thông điệp",
        },
        {
          id: "d",
          text: "Là số ngẫu nhiên k của ECDSA để chữ ký không làm lộ khóa bí mật",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 15: thông điệp SIWE có domain, nonce và thời gian. Theo EIP-4361, server cấp nonce mới cho mỗi lần đăng nhập và chỉ chấp nhận một lần, nên chữ ký bị bắt được không dùng lại được. Cùng ý chống replay như chainId + nonce ở Session 3. Slide không giải thích riêng vai trò này.",
      source: "/references/blockchain-session-9-slides.pdf#page=15",
    },
    {
      id: "bc-s9-q22",
      prompt: "Lệnh nào slide dùng để dựng nhanh dự án wagmi, và công cụ nào lo modal kết nối ví?",
      options: [
        {
          id: "a",
          text: "npm create wagmi@latest; TanStack Query",
        },
        {
          id: "b",
          text: "npx hardhat init; RainbowKit hoặc ConnectKit làm modal ví",
        },
        {
          id: "c",
          text: "npm create wagmi@latest; RainbowKit hoặc ConnectKit",
        },
        {
          id: "d",
          text: "npm install viem; The Graph hoặc Ponder",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 18: Connect UI = RainbowKit / ConnectKit (multi-wallet modal, QR); scaffold với npm create wagmi@latest. TanStack Query là lớp cache của wagmi.",
      source: "/references/blockchain-session-9-slides.pdf#page=18",
    },
    {
      id: "bc-s9-q68",
      prompt: "Thư viện nào cung cấp React hooks, cache và wallet connector trên nền viem?",
      options: [
        {
          id: "a",
          text: "RainbowKit",
        },
        {
          id: "b",
          text: "TanStack Query",
        },
        {
          id: "c",
          text: "wagmi",
        },
        {
          id: "d",
          text: "ethers.js",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 18: wagmi wraps viem, same clients, plus React state, caching, connectors. RainbowKit/ConnectKit là modal chọn ví; TanStack Query là lớp cache mà wagmi dùng; ethers.js là thư viện khác, không chạy trên nền viem.",
      source: "/references/blockchain-session-9-slides.pdf#page=18",
    },
    {
      id: "bc-s9-q23",
      prompt: "Hook wagmi nào bật popup ví để ký?",
      options: [
        {
          id: "a",
          text: "useWriteContract",
        },
        {
          id: "b",
          text: "useReadContract",
        },
        {
          id: "c",
          text: "useWaitForTransactionReceipt",
        },
        {
          id: "d",
          text: "useWatchContractEvent",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 19: useWriteContract triggers the wallet popup và trả về hash; useWaitForTransactionReceipt chờ receipt của hash đó.",
      source: "/references/blockchain-session-9-slides.pdf#page=19",
    },
    {
      id: "bc-s9-q69",
      prompt: "Hook wagmi nào dùng để đọc dữ liệu từ smart contract?",
      options: [
        {
          id: "a",
          text: "useWriteContract",
        },
        {
          id: "b",
          text: "useReadContract",
        },
        {
          id: "c",
          text: "useSimulateContract",
        },
        {
          id: "d",
          text: "useWatchContractEvent",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 19: useReadContract({ address, abi, functionName: \"balanceOf\", args }) đọc và tự cache. useSimulateContract chỉ thử trước một thao tác ghi; useWatchContractEvent nghe event.",
      source: "/references/blockchain-session-9-slides.pdf#page=19",
    },
    {
      id: "bc-s9-q70",
      prompt: "Hook wagmi nào theo dõi một giao dịch tới khi có receipt?",
      options: [
        {
          id: "a",
          text: "useWriteContract",
        },
        {
          id: "b",
          text: "useWatchContractEvent",
        },
        {
          id: "c",
          text: "useWaitForTransactionReceipt",
        },
        {
          id: "d",
          text: "useReadContract",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 19: const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash }), với hash lấy từ useWriteContract.",
      source: "/references/blockchain-session-9-slides.pdf#page=19",
    },
    {
      id: "bc-s9-q24",
      prompt: "useReadContract khác gọi readContract bằng tay ở điểm nào?",
      options: [
        {
          id: "a",
          text: "Gửi giao dịch nên kết quả được xác nhận on-chain và đáng tin hơn",
        },
        {
          id: "b",
          text: "Tự tải lại, cache kết quả và re-render khi giá trị đổi",
        },
        {
          id: "c",
          text: "Cần ví kết nối thì mới đọc được dữ liệu",
        },
        {
          id: "d",
          text: "Đọc từ indexer thay vì gọi RPC node",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 19: useReadContract auto-refetches and caches (TanStack Query). Nó vẫn là eth_call, không cần ví.",
      source: "/references/blockchain-session-9-slides.pdf#page=19",
    },
    {
      id: "bc-s9-q25",
      prompt: "useWatchContractEvent dùng để làm gì?",
      options: [
        {
          id: "a",
          text: "Chờ receipt của giao dịch vừa gửi rồi báo thành công",
        },
        {
          id: "b",
          text: "Nghe event (như Transfer) theo thời gian thực",
        },
        {
          id: "c",
          text: "Quét toàn bộ lịch sử event từ block 0",
        },
        {
          id: "d",
          text: "Mô phỏng giao dịch trước khi ký",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 19: useWatchContractEvent streams indexed events (nối event Transfer / Registered của Session 7). Lịch sử dài vẫn cần getLogs hoặc indexer.",
      source: "/references/blockchain-session-9-slides.pdf#page=19",
    },
    {
      id: "bc-s9-q26",
      prompt: "Worksheet Q7: wagmi thêm gì so với gọi viem bằng tay, và dùng lại nguyên vẹn gì?",
      options: [
        {
          id: "a",
          text: "Thêm private key được quản lý sẵn trong trình duyệt; dùng lại RPC node riêng và ABI của dự án",
        },
        {
          id: "b",
          text: "Thêm React state, cache TanStack Query, connector; dùng lại viem client, chain object, ABI",
        },
        {
          id: "c",
          text: "Thêm indexer GraphQL cho lịch sử event; dùng lại chain object và ví MetaMask",
        },
        {
          id: "d",
          text: "Thêm bundler cho UserOperation; dùng lại EntryPoint, paymaster và viem client",
        },
      ],
      correctOptionId: "b",
      explanation: "Worksheet Q7 (và slide 18): wagmi bọc chính các viem client, thêm state, cache (auto-refetch, dedupe, cờ loading/error) và connector; chain object và ABI giữ nguyên.",
      source: "/references/blockchain-session-9-worksheet.pdf#page=6",
    },
    {
      id: "bc-s9-q27",
      prompt: "Thứ tự chuẩn ngành của một thao tác GHI trong viem là gì?",
      options: [
        {
          id: "a",
          text: "simulateContract → writeContract → waitForTransactionReceipt",
        },
        {
          id: "b",
          text: "writeContract → simulateContract → waitForTransactionReceipt",
        },
        {
          id: "c",
          text: "waitForTransactionReceipt → simulateContract → writeContract",
        },
        {
          id: "d",
          text: "estimateGas → signMessage → getContractEvents",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 21 và slide 40: simulate → sign → wait là đường ghi chuẩn ngành.",
      source: "/references/blockchain-session-9-slides.pdf#page=21",
    },
    {
      id: "bc-s9-q28",
      prompt: "Vì sao gọi simulateContract trước writeContract?",
      options: [
        {
          id: "a",
          text: "Để ví ký sẵn trước, giao dịch được đưa vào mempool nhanh hơn",
        },
        {
          id: "b",
          text: "Để bắt revert cục bộ trước khi bật popup ví, không tốn gas",
        },
        {
          id: "c",
          text: "Để trả trước một phần gas, tránh bị validator bỏ qua",
        },
        {
          id: "d",
          text: "Để lấy receipt sớm mà không phải chờ block mới",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 21: simulate first: a static call that reverts locally before the popup, no wasted gas. Worksheet Q4 nói cùng ý.",
      source: "/references/blockchain-session-9-slides.pdf#page=21",
    },
    {
      id: "bc-s9-q29",
      prompt: "Sau writeContract, dApp nhận lại gì?",
      options: [
        {
          id: "a",
          text: "Receipt có status = 1, nghĩa là giao dịch đã thành công",
        },
        {
          id: "b",
          text: "Số dư mới đã được cập nhật trên chain",
        },
        {
          id: "c",
          text: "Một private key tạm để ký các giao dịch sau",
        },
        {
          id: "d",
          text: "txHash của giao dịch đang PENDING; khóa không rời ví",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 21: the key never leaves the wallet; you only ever get a signature / txHash. Receipt chỉ có sau waitForTransactionReceipt.",
      source: "/references/blockchain-session-9-slides.pdf#page=21",
    },
    {
      id: "bc-s9-q30",
      prompt: "Receipt có status = 0 nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "PENDING: vẫn còn trong mempool, chưa được đưa vào block nào",
        },
        {
          id: "b",
          text: "REVERTED: đã vào block, vẫn mất gas, cần giải thích lỗi",
        },
        {
          id: "c",
          text: "Thành công nhưng chưa đủ 6 xác nhận để chắc chắn",
        },
        {
          id: "d",
          text: "Người dùng từ chối ký nên không tốn đồng gas nào",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 22: REVERTED, receipt status = 0; the tx still cost gas; explain the failure. SUCCESS là status = 1.",
      source: "/references/blockchain-session-9-slides.pdf#page=22",
    },
    {
      id: "bc-s9-q31",
      prompt: "Khi giao dịch đang PENDING, UI nên hiện gì?",
      options: [
        {
          id: "a",
          text: "Spinner và txHash để người dùng tự kiểm",
        },
        {
          id: "b",
          text: "Số dư mới, vì giao dịch gần như chắc thành công",
        },
        {
          id: "c",
          text: "Thông báo \"done\" rồi tải lại số dư",
        },
        {
          id: "d",
          text: "Lỗi UserRejectedRequestError kèm nút gửi lại",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 22: PENDING = broadcast, in the mempool, not yet mined; show a spinner + the txHash. Cập nhật số dư chỉ sau receipt (slide 23).",
      source: "/references/blockchain-session-9-slides.pdf#page=22",
    },
    {
      id: "bc-s9-q32",
      prompt: "Vì sao luôn hiển thị txHash cho người dùng?",
      options: [
        {
          id: "a",
          text: "Để ví ký lại nếu giao dịch bị kẹt trong mempool",
        },
        {
          id: "b",
          text: "Vì txHash là bằng chứng đăng nhập SIWE của họ",
        },
        {
          id: "c",
          text: "Để họ tự kiểm độc lập qua explorer, cast hoặc RPC",
        },
        {
          id: "d",
          text: "Vì txHash dùng để hủy giao dịch đã gửi đi",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 22: always surface the txHash so the user can verify independently (cast / explorer / RPC).",
      source: "/references/blockchain-session-9-slides.pdf#page=22",
    },
    {
      id: "bc-s9-q33",
      prompt: "Vì sao không cập nhật số dư \"lạc quan\" trước khi có receipt?",
      options: [
        {
          id: "a",
          text: "Vì eth_call chỉ trả về số dư mới sau khi có đủ 6 block xác nhận",
        },
        {
          id: "b",
          text: "Vì wagmi cấm ghi state trước khi có txHash từ ví",
        },
        {
          id: "c",
          text: "Giao dịch có thể revert hoặc bị reorg, khiến UI hiển thị sai",
        },
        {
          id: "d",
          text: "Vì số dư chỉ đọc được qua indexer sau khi giao dịch xong",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 23: don't optimistic-update balances before the receipt, a revert or re-org makes the UI lie. Worksheet Q4: receipt là nguồn sự thật.",
      source: "/references/blockchain-session-9-slides.pdf#page=23",
    },
    {
      id: "bc-s9-q34",
      prompt: "Khi người dùng bấm Reject trong ví, app nên làm gì?",
      options: [
        {
          id: "a",
          text: "Bắt UserRejectedRequestError và báo lỗi, không để giao diện treo",
        },
        {
          id: "b",
          text: "Gửi lại yêu cầu ký liên tục cho tới khi người dùng đồng ý ký mới thôi",
        },
        {
          id: "c",
          text: "Tiếp tục chờ receipt vì giao dịch vẫn có thể vào block",
        },
        {
          id: "d",
          text: "Hiện nguyên stack trace để người dùng tự tìm nguyên nhân",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 23: catch the rejection: UserRejectedRequestError, don't hang. Lỗi hiển thị nên dùng error.shortMessage thay vì stack trace thô.",
      source: "/references/blockchain-session-9-slides.pdf#page=23",
    },
    {
      id: "bc-s9-q35",
      prompt: "Ước lượng gas thất bại thường báo hiệu điều gì?",
      options: [
        {
          id: "a",
          text: "RPC đang quá tải; chỉ cần tăng gas limit lên gấp đôi rồi gửi lại",
        },
        {
          id: "b",
          text: "Giao dịch sẽ revert; nên cảnh báo trước khi người dùng ký",
        },
        {
          id: "c",
          text: "Ví chưa kết nối; cần gọi lại eth_requestAccounts",
        },
        {
          id: "d",
          text: "Block đã hết gas; phải chờ block sau rồi gửi lại",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 23: a failed gas estimate → the tx would revert, warn before the user signs.",
      source: "/references/blockchain-session-9-slides.pdf#page=23",
    },
    {
      id: "bc-s9-q36",
      prompt: "Vì sao không thể viết hàm getAllTransfers() on-chain để liệt kê lịch sử?",
      options: [
        {
          id: "a",
          text: "Vì event tự bị xóa khỏi chain sau 5000 block nên không còn gì để lặp",
        },
        {
          id: "b",
          text: "Vì Solidity cấm hàm view trả về một mảng",
        },
        {
          id: "c",
          text: "Vì chỉ indexer mới có quyền đọc và ghi event",
        },
        {
          id: "d",
          text: "Lặp qua event cũ trong hợp đồng là bất khả thi hoặc quá đắt",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 24: on-chain there is no getAllTransfers(); looping past events in a contract is impossible/too costly. 5000 block là cửa sổ getLogs của lab, không phải giới hạn lưu event.",
      source: "/references/blockchain-session-9-slides.pdf#page=24",
    },
    {
      id: "bc-s9-q37",
      prompt: "Worksheet Q5: gọi getLogs với fromBlock: 0 trên chain đông thì sao, và cách sửa thật là gì?",
      options: [
        {
          id: "a",
          text: "Chạy chậm nhưng luôn đúng; chỉ cần cache lại kết quả ở phía frontend là đủ",
        },
        {
          id: "b",
          text: "Trả về rỗng vì event chỉ lưu 5000 block; phải đọc storage",
        },
        {
          id: "c",
          text: "Tốn gas theo số block quét; nên đổi sang eth_call cho rẻ",
        },
        {
          id: "d",
          text: "Bị timeout hoặc rate-limit; dùng cửa sổ block giới hạn hoặc indexer",
        },
      ],
      correctOptionId: "d",
      explanation: "Worksheet Q5 và slide 24: getLogs(fromBlock: 0) on a busy chain will time out. Sửa bằng cửa sổ giới hạn hoặc phân trang, hoặc indexer (The Graph, Ponder) có GraphQL.",
      source: "/references/blockchain-session-9-worksheet.pdf#page=3",
    },
    {
      id: "bc-s9-q38",
      prompt: "Theo bảng indexer, The Graph khác Ponder ở điểm nào?",
      options: [
        {
          id: "a",
          text: "The Graph là một hàm getLogs có sẵn trong thư viện viem; Ponder là mạng indexer phi tập trung",
        },
        {
          id: "b",
          text: "The Graph lưu dữ liệu event trên IPFS; Ponder lưu toàn bộ dữ liệu trên Arweave",
        },
        {
          id: "c",
          text: "The Graph chỉ chạy trên máy local; Ponder là dịch vụ GraphQL công khai dùng chung",
        },
        {
          id: "d",
          text: "The Graph: subgraph phi tập trung, query GraphQL; Ponder: indexer TypeScript có DB và API riêng",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 25: The Graph = decentralized subgraphs, query via GraphQL; Ponder = TypeScript indexer, your own DB + API; Subsquid = high-throughput archive; viem getLogs = không hạ tầng, hợp khoảng nhỏ.",
      source: "/references/blockchain-session-9-slides.pdf#page=25",
    },
    {
      id: "bc-s9-q71",
      prompt: "Theo bảng indexer, công cụ nào được giới thiệu cho archive indexing thông lượng cao?",
      options: [
        {
          id: "a",
          text: "Subsquid",
        },
        {
          id: "b",
          text: "The Graph",
        },
        {
          id: "c",
          text: "Ponder",
        },
        {
          id: "d",
          text: "viem getLogs",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 25: Subsquid = high-throughput archive indexing. The Graph = subgraph phi tập trung qua GraphQL; Ponder = indexer TypeScript có DB và API riêng; viem getLogs = không hạ tầng, hợp khoảng block nhỏ.",
      source: "/references/blockchain-session-9-slides.pdf#page=25",
    },
    {
      id: "bc-s9-q39",
      prompt: "Indexer thay đổi cách dApp đọc lịch sử thế nào?",
      options: [
        {
          id: "a",
          text: "Cho phép chính hợp đồng tự lặp qua các event cũ với chi phí gas thấp hơn nhiều",
        },
        {
          id: "b",
          text: "Ghi event vào storage của hợp đồng để ai cũng đọc miễn phí",
        },
        {
          id: "c",
          text: "Thay RPC node, nên dApp không cần kết nối chain nữa",
        },
        {
          id: "d",
          text: "Biến \"quét chain\" thành \"truy vấn database\", như explorer và analytics",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 25: an indexer turns \"scan the chain\" into \"query a database\", cách explorer và analytics hoạt động. Indexer vẫn nghe event từ node.",
      source: "/references/blockchain-session-9-slides.pdf#page=25",
    },
    {
      id: "bc-s9-q40",
      prompt: "IPFS định địa chỉ dữ liệu thế nào, và rủi ro chính là gì?",
      options: [
        {
          id: "a",
          text: "Theo hash nội dung (CID); không ai pin thì dữ liệu biến mất",
        },
        {
          id: "b",
          text: "Theo URL của server lưu file; server tắt thì dữ liệu mất",
        },
        {
          id: "c",
          text: "Theo địa chỉ ví người upload; mất ví thì mất dữ liệu",
        },
        {
          id: "d",
          text: "Theo số block lúc upload; reorg làm CID bị đổi",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 26: IPFS, content addressed by hash (ipfs://CID); a node must pin it or it vanishes; browsers load via an HTTPS gateway.",
      source: "/references/blockchain-session-9-slides.pdf#page=26",
    },
    {
      id: "bc-s9-q41",
      prompt: "Arweave khác IPFS ở điểm nào theo slide?",
      options: [
        {
          id: "a",
          text: "Trả phí một lần để lưu vĩnh viễn (ar://...)",
        },
        {
          id: "b",
          text: "Miễn phí nhưng dữ liệu tự xóa sau một năm",
        },
        {
          id: "c",
          text: "Lưu trực tiếp trong storage của hợp đồng EVM",
        },
        {
          id: "d",
          text: "Cần gateway HTTPS, còn IPFS thì không cần",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 26: Arweave, pay once for permanent storage (ar://...). IPFS mới là thứ cần pin và gateway HTTPS.",
      source: "/references/blockchain-session-9-slides.pdf#page=26",
    },
    {
      id: "bc-s9-q42",
      prompt: "Câu \"A CID is an address, not a storage promise\" nghĩa là gì?",
      options: [
        {
          id: "a",
          text: "CID có thể đổi khi file được chép sang node khác",
        },
        {
          id: "b",
          text: "CID chỉ hợp lệ trên mạng mà hợp đồng được deploy",
        },
        {
          id: "c",
          text: "CID là địa chỉ ví của người đang lưu trữ file",
        },
        {
          id: "d",
          text: "Có CID không bảo đảm còn dữ liệu; không pin là mất",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 26: unpinned data disappears. CID tính từ nội dung nên không đổi khi chép sang node khác.",
      source: "/references/blockchain-session-9-slides.pdf#page=26",
    },
    {
      id: "bc-s9-q43",
      prompt: "Khi tokenURI trả ipfs://CID, frontend xử lý thế nào?",
      options: [
        {
          id: "a",
          text: "Đổi sang https://<gateway>/ipfs/CID để trình duyệt tải",
        },
        {
          id: "b",
          text: "Gọi eth_call tới CID như gọi một hợp đồng để lấy JSON metadata",
        },
        {
          id: "c",
          text: "Giải mã base64 của CID ngay trong trình duyệt",
        },
        {
          id: "d",
          text: "Gửi CID cho ví ký rồi mới được phép tải",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 27: tokenURI may return ipfs://CID → the frontend rewrites to https://<gateway>/ipfs/CID.",
      source: "/references/blockchain-session-9-slides.pdf#page=27",
    },
    {
      id: "bc-s9-q44",
      prompt: "Worksheet Q6: ClassBadge trả tokenURI dạng data:application/json;base64 kèm ảnh SVG. Vì sao trình duyệt hiển thị được mà không cần gateway?",
      options: [
        {
          id: "a",
          text: "Vì TrustKeys tự vận hành một gateway IPFS ẩn phục vụ mọi hợp đồng trên mạng thử",
        },
        {
          id: "b",
          text: "Vì ví MetaMask tải ảnh hộ rồi chuyển lại cho trang web",
        },
        {
          id: "c",
          text: "data: URI tự chứa dữ liệu; trình duyệt tự giải mã base64, không cần fetch",
        },
        {
          id: "d",
          text: "Vì ảnh SVG được lưu trên Arweave nên luôn có sẵn",
        },
      ],
      correctOptionId: "c",
      explanation: "Worksheet Q6 và slide 27: data: URI là dữ liệu tự mô tả; JSON và ảnh SVG (cũng là data: URI) được giải mã cục bộ, không fetch ra ngoài.",
      source: "/references/blockchain-session-9-worksheet.pdf#page=4",
    },
    {
      id: "bc-s9-q45",
      prompt: "Theo slide \"onboarding pain\", ví EOA thuần gây khó khăn gì?",
      options: [
        {
          id: "a",
          text: "Seed 12 từ, phải mua coin trước để trả gas, mỗi thao tác một chữ ký",
        },
        {
          id: "b",
          text: "Không ký được thông điệp SIWE nên không đăng nhập được dApp",
        },
        {
          id: "c",
          text: "Không đọc được số dư khi chưa trả gas cho RPC node",
        },
        {
          id: "d",
          text: "Chỉ dùng được trên Ethereum mainnet, không dùng được trên các chain EVM khác",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 30: 12-word seed, phải mua native coin trước để trả gas, một chữ ký cho mỗi thao tác (approve rồi swap = hai popup), không hạn mức, không khôi phục, không gộp.",
      source: "/references/blockchain-session-9-slides.pdf#page=30",
    },
    {
      id: "bc-s9-q46",
      prompt: "Account abstraction thay đổi điều cốt lõi nào?",
      options: [
        {
          id: "a",
          text: "Bỏ chữ ký số, thay bằng password lưu on-chain",
        },
        {
          id: "b",
          text: "Gộp mọi ví vào một tài khoản chung do chính dApp quản lý hộ người dùng",
        },
        {
          id: "c",
          text: "Biến chính tài khoản thành smart contract lập trình được",
        },
        {
          id: "d",
          text: "Chuyển khóa riêng lên server để có thể khôi phục",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 30: account abstraction makes the account itself programmable, a smart contract.",
      source: "/references/blockchain-session-9-slides.pdf#page=30",
    },
    {
      id: "bc-s9-q47",
      prompt: "Trong ERC-4337, UserOperation là gì?",
      options: [
        {
          id: "a",
          text: "Một intent object người dùng ký, không phải giao dịch thường",
        },
        {
          id: "b",
          text: "Một giao dịch loại 0x04 được gửi thẳng vào mempool thường của chain",
        },
        {
          id: "c",
          text: "Hợp đồng chung toàn mạng kiểm và chạy từng op",
        },
        {
          id: "d",
          text: "Hợp đồng tài trợ gas thay cho người dùng",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 32: UserOperation = an intent object the user signs (not a normal tx). EntryPoint là hợp đồng chung; paymaster tài trợ gas; 0x04 là của EIP-7702.",
      source: "/references/blockchain-session-9-slides.pdf#page=32",
    },
    {
      id: "bc-s9-q48",
      prompt: "EntryPoint trong ERC-4337 là gì?",
      options: [
        {
          id: "a",
          text: "Ví trình duyệt nhận UserOp qua provider EIP-1193",
        },
        {
          id: "b",
          text: "Alt-mempool riêng do từng dApp tự vận hành",
        },
        {
          id: "c",
          text: "Một hợp đồng chung toàn mạng, kiểm và thực thi từng UserOp",
        },
        {
          id: "d",
          text: "Server off-chain gom nhiều UserOp thành một giao dịch thật rồi gửi lên chain",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 32: EntryPoint = one network-wide contract: validates + executes each op. Gom UserOp là việc của bundler.",
      source: "/references/blockchain-session-9-slides.pdf#page=32",
    },
    {
      id: "bc-s9-q49",
      prompt: "Vai trò của bundler là gì?",
      options: [
        {
          id: "a",
          text: "Ký UserOperation thay người dùng bằng passkey của họ",
        },
        {
          id: "b",
          text: "Kiểm và thực thi từng op trong một hợp đồng chung toàn mạng",
        },
        {
          id: "c",
          text: "Trả gas thay người dùng hoặc nhận phí bằng USDC",
        },
        {
          id: "d",
          text: "Gom nhiều UserOp vào một giao dịch thật và ứng trước gas",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 32: Bundler packs many UserOps into one real tx, fronts the gas.",
      source: "/references/blockchain-session-9-slides.pdf#page=32",
    },
    {
      id: "bc-s9-q50",
      prompt: "Smart Account trong ERC-4337 có hai hàm chính nào?",
      options: [
        {
          id: "a",
          text: "handleOps (gom op) và paymasterAndData (trả gas)",
        },
        {
          id: "b",
          text: "approve (cấp quyền) và transferFrom (chuyển hộ)",
        },
        {
          id: "c",
          text: "validateUserOp (passkey/multisig) và execute (batch)",
        },
        {
          id: "d",
          text: "eth_call (đọc state) và getLogs (lịch sử event)",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 32: Smart Account, the account = a contract: validateUserOp (passkey/multisig), execute (batch). handleOps là hàm của EntryPoint.",
      source: "/references/blockchain-session-9-slides.pdf#page=32",
    },
    {
      id: "bc-s9-q51",
      prompt: "Paymaster trong ERC-4337 làm gì?",
      options: [
        {
          id: "a",
          text: "Gom các UserOp lại rồi gửi một giao dịch thật lên chain và ứng trước gas",
        },
        {
          id: "b",
          text: "Tài trợ gas: dApp trả, hoặc người dùng trả bằng ERC-20 như USDC",
        },
        {
          id: "c",
          text: "Kiểm chữ ký passkey trong validateUserOp của tài khoản",
        },
        {
          id: "d",
          text: "Lưu seed phrase để người dùng khôi phục tài khoản",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 32: Paymaster sponsors gas, dApp pays, or user pays in ERC-20 (USDC).",
      source: "/references/blockchain-session-9-slides.pdf#page=32",
    },
    {
      id: "bc-s9-q52",
      prompt: "Vì sao ERC-4337 chạy được trên mọi chain EVM?",
      options: [
        {
          id: "a",
          text: "Vì nó là hard fork bắt buộc được kích hoạt từ bản nâng cấp Pectra",
        },
        {
          id: "b",
          text: "Vì mọi EOA đã có sẵn code hợp đồng ngay từ đầu",
        },
        {
          id: "c",
          text: "Không đổi giao thức; chỉ là hợp đồng và hạ tầng off-chain",
        },
        {
          id: "d",
          text: "Vì nó chạy trên một L2 riêng của Ethereum Foundation",
        },
      ],
      correctOptionId: "c",
      explanation: "Slide 32: no protocol change, it's just contracts + off-chain infra (works on any EVM chain). Pectra là bản mang EIP-7702.",
      source: "/references/blockchain-session-9-slides.pdf#page=32",
    },
    {
      id: "bc-s9-q53",
      prompt: "Trong UserOperation, chữ ký phải theo scheme nào?",
      options: [
        {
          id: "a",
          text: "Luôn là ECDSA trên secp256k1, giống hệt chữ ký của một EOA thông thường",
        },
        {
          id: "b",
          text: "Do tài khoản quyết định: passkey/WebAuthn, multisig, session key",
        },
        {
          id: "c",
          text: "Luôn là chữ ký BLS để bundler gộp được",
        },
        {
          id: "d",
          text: "Do EntryPoint quy định chung cho mọi tài khoản",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 33: the signature scheme is up to the account, passkey/WebAuthn, multisig, session key; NOT necessarily secp256k1.",
      source: "/references/blockchain-session-9-slides.pdf#page=33",
    },
    {
      id: "bc-s9-q54",
      prompt: "UserOperation được gửi đi đâu và được thực thi thế nào?",
      options: [
        {
          id: "a",
          text: "Vào alt-mempool; bundler gọi EntryPoint.handleOps([userOp])",
        },
        {
          id: "b",
          text: "Vào mempool thường; validator gọi execute trực tiếp trên EOA của người dùng",
        },
        {
          id: "c",
          text: "Vào RPC qua eth_call; node thực thi miễn phí",
        },
        {
          id: "d",
          text: "Vào paymaster; paymaster gọi validateUserOp",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 33: sent to an alt-mempool → a bundler calls EntryPoint.handleOps([userOp]).",
      source: "/references/blockchain-session-9-slides.pdf#page=33",
    },
    {
      id: "bc-s9-q55",
      prompt: "EIP-7702 cho phép điều gì?",
      options: [
        {
          id: "a",
          text: "Tạo smart account ở một địa chỉ mới rồi chuyển toàn bộ tài sản cũ sang đó",
        },
        {
          id: "b",
          text: "EOA ủy quyền cho code hợp đồng qua tx 0x04 kèm authorization list",
        },
        {
          id: "c",
          text: "Thay chữ ký ECDSA của EOA bằng passkey ở cấp giao thức",
        },
        {
          id: "d",
          text: "Gộp nhiều EOA thành một multisig mà không cần hợp đồng nào",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 34: an EOA can delegate to contract code via a 0x04 tx + authorization list.",
      source: "/references/blockchain-session-9-slides.pdf#page=34",
    },
    {
      id: "bc-s9-q56",
      prompt: "Sau khi dùng EIP-7702, địa chỉ của người dùng thế nào?",
      options: [
        {
          id: "a",
          text: "Giữ nguyên địa chỉ cũ, có thêm batching, tài trợ gas, session key",
        },
        {
          id: "b",
          text: "Đổi sang một địa chỉ hợp đồng mới do EntryPoint cấp riêng cho tài khoản",
        },
        {
          id: "c",
          text: "Giữ địa chỉ nhưng khóa cũ mất quyền ký mọi giao dịch",
        },
        {
          id: "d",
          text: "Phải chuyển hết tài sản sang địa chỉ smart account mới",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 34: same address you've always had, it gains batching, sponsorship, session keys in place; dùng lại ngăn xếp 4337 (EntryPoint, paymaster).",
      source: "/references/blockchain-session-9-slides.pdf#page=34",
    },
    {
      id: "bc-s9-q57",
      prompt: "EIP-7702 ra mắt trong bản nâng cấp nào và thêm loại giao dịch gì?",
      options: [
        {
          id: "a",
          text: "Pectra (5/2025), loại 0x02",
        },
        {
          id: "b",
          text: "Dencun (3/2024), loại 0x03",
        },
        {
          id: "c",
          text: "The Merge (9/2022), loại 0x02",
        },
        {
          id: "d",
          text: "Pectra (5/2025), loại 0x04",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 34: new in Pectra (May 2025); nối Session 5: các loại giao dịch 0x0/0x2, 7702 thêm loại 0x04.",
      source: "/references/blockchain-session-9-slides.pdf#page=34",
    },
    {
      id: "bc-s9-q58",
      prompt: "Session key trong AA là gì?",
      options: [
        {
          id: "a",
          text: "Khóa chính thay cho seed phrase, được lưu sau Face ID hoặc vân tay của thiết bị",
        },
        {
          id: "b",
          text: "Khóa của paymaster, dùng để trả gas thay cho người dùng",
        },
        {
          id: "c",
          text: "Khóa của guardian, dùng để khôi phục quyền truy cập tài khoản",
        },
        {
          id: "d",
          text: "Khóa tạm thời có phạm vi giới hạn, như một nước đi game hoặc hạn mức chi",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 36: session keys, a temporary key with limited scope (a game move, a spend cap). Passkey thay seed; guardian là social recovery; paymaster lo gas.",
      source: "/references/blockchain-session-9-slides.pdf#page=36",
    },
    {
      id: "bc-s9-q59",
      prompt: "Tính năng AA nào giúp \"approve + swap\" chỉ cần một lần xác nhận?",
      options: [
        {
          id: "a",
          text: "Sponsored gas",
        },
        {
          id: "b",
          text: "Social recovery",
        },
        {
          id: "c",
          text: "Session keys",
        },
        {
          id: "d",
          text: "Batching",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 36: batching, approve + swap in one confirmation.",
      source: "/references/blockchain-session-9-slides.pdf#page=36",
    },
    {
      id: "bc-s9-q60",
      prompt: "Rủi ro của EIP-7702 mà slide cảnh báo là gì?",
      options: [
        {
          id: "a",
          text: "Ký ủy quyền 0x04 cho hợp đồng độc hại có thể bị rút sạch ví",
        },
        {
          id: "b",
          text: "Khóa EOA bị vô hiệu sau khi ủy quyền nên không rút được tiền",
        },
        {
          id: "c",
          text: "Paymaster có thể tự ý tiêu tài sản còn lại trong ví",
        },
        {
          id: "d",
          text: "Bundler có thể sửa calldata của UserOp trước khi gửi",
        },
      ],
      correctOptionId: "a",
      explanation: "Slide 37: with EIP-7702 your key is still supreme; signing a 0x04 delegation to a malicious contract can drain the wallet. Đã có phishing kiểu này năm 2025.",
      source: "/references/blockchain-session-9-slides.pdf#page=37",
    },
    {
      id: "bc-s9-q61",
      prompt: "Câu \"AA moves the risk, it doesn't delete it\" ý nói gì?",
      options: [
        {
          id: "a",
          text: "AA chuyển toàn bộ rủi ro sang paymaster và bundler, người dùng không còn chịu",
        },
        {
          id: "b",
          text: "Smart account thêm rủi ro hợp đồng; vẫn phải đọc kỹ thứ mình ký",
        },
        {
          id: "c",
          text: "AA chỉ an toàn trên L2, còn trên L1 thì không an toàn",
        },
        {
          id: "d",
          text: "AA loại bỏ phishing vì người dùng không còn seed phrase",
        },
      ],
      correctOptionId: "b",
      explanation: "Slide 37: smart accounts add contract-risk, a bug in the account = a new attack surface (Session 8). Read what you sign.",
      source: "/references/blockchain-session-9-slides.pdf#page=37",
    },
    {
      id: "bc-s9-q62",
      prompt: "Bước đầu tiên của Lab 9 (node read.js) chứng minh điều gì?",
      options: [
        {
          id: "a",
          text: "Đọc cũng cần private key test lưu trong file .env",
        },
        {
          id: "b",
          text: "Phải deploy lại ClassToken trước khi đọc được",
        },
        {
          id: "c",
          text: "viem chỉ chạy trong trình duyệt, không chạy trên Node",
        },
        {
          id: "d",
          text: "Đọc chỉ cần RPC: không khóa, không ví, không gas",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 39 và 40: read.js runs live against TrustKeys with no key, prove reads are free. Khóa test trong .env chỉ dùng cho send-tx.js (ghi).",
      source: "/references/blockchain-session-9-slides.pdf#page=39",
    },
    {
      id: "bc-s9-q63",
      prompt: "Theo \"lab focus points\", đối tượng nào được dùng chung giữa Node, browser và wagmi?",
      options: [
        {
          id: "a",
          text: "Private key test lưu trong file .env",
        },
        {
          id: "b",
          text: "Một indexer Ponder cho lịch sử event",
        },
        {
          id: "c",
          text: "Một provider window.ethereum duy nhất",
        },
        {
          id: "d",
          text: "Chain object defineChain với id 11968",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 40: one custom chain object (defineChain id 11968) is reused by Node, browser and wagmi.",
      source: "/references/blockchain-session-9-slides.pdf#page=40",
    },
    {
      id: "bc-s9-q64",
      prompt: "Điểm giữa kỳ được tính thế nào và Phần B diễn ra khi nào?",
      options: [
        {
          id: "a",
          text: "$0.6A + 0.4B$; seminar ở Session 10",
        },
        {
          id: "b",
          text: "$0.4A + 0.6B$; seminar ở Session 12–13",
        },
        {
          id: "c",
          text: "$0.5A + 0.5B$; seminar ở Session 12–13",
        },
        {
          id: "d",
          text: "$0.6A + 0.4B$; seminar ở Session 12–13",
        },
      ],
      correctOptionId: "d",
      explanation: "Slide 41: midterm score = 0.6 × A + 0.4 × B; Part B seminar là Session 12–13. Session 10 là hạn bản thiết kế 2 trang của đồ án.",
      source: "/references/blockchain-session-9-slides.pdf#page=41",
    },
  ],
};
