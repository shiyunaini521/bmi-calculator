import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BMI 体重指数计算器 · 诗韵享瘦",
  description: "科学评估你的体重状态，中国成人标准，三胎宝妈诗韵亲身验证减脂方案",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
