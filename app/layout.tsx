import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import StorageBootstrapGate from "@/components/StorageBootstrapGate";
import AuthControl from "@/components/AuthControl";

const nunito = Nunito({
  weight: "variable",
  variable: "--font-nunito",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const baloo = Baloo_2({
  weight: "variable",
  variable: "--font-baloo",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ju Study Hub",
  description: "Website ôn tập theo môn và chapter: quiz, ôn câu sai, câu đã lưu và thi thử.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${nunito.variable} ${baloo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><StorageBootstrapGate><AuthControl />{children}</StorageBootstrapGate>
        <Analytics />
      </body>
    </html>
  );
}
