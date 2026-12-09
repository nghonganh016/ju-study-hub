// `Question.source` có hai dạng: link mở được (URL http(s) hoặc đường dẫn tuyệt đối tới file
// trong `public/`, ví dụ `/references/session-4-slides.pdf#page=5`) và trích dẫn chữ như
// "Session 1, slide 6". Trích dẫn chữ không được đặt vào `href`: trình duyệt sẽ hiểu nó là
// đường dẫn tương đối (`/quiz/blockchain/Session%201,%20slide%206`) và trả 404.
export function isLinkSource(source: string): boolean {
    return /^https?:\/\//.test(source) || /^\/(?!\/)/.test(source);
}
