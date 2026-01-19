import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "健身知识问答",
  description: "健身理论知识学习平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
        {children}
      </body>
    </html>
  );
}
