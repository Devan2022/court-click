import type { Metadata } from "next";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, App as AntApp } from "antd";
import { theme } from "@/lib/theme";
import "./globals.css";

// Using next/font/google (e.g. Geist) requires network access at build time.
// Swap this for the actual Figma typeface (e.g. via next/font/local, or
// next/font/google once you have internet access) — see README.

export const metadata: Metadata = {
  title: "Court Click",
  description: "Book sports courts in a few clicks",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="page-container">
        {/* AntdRegistry handles SSR style extraction so there's no
            flash-of-unstyled-content on first paint (App Router requirement) */}
        <AntdRegistry>
          <ConfigProvider theme={theme}>
            {/* AntApp gives access to contextual message/notification/modal
                hooks anywhere via App.useApp() without prop drilling */}
            <AntApp>{children}</AntApp>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
