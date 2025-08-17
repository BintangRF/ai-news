import type { Metadata } from "next";

import "./globals.css";
import { QueryProvider } from "@/lib/QueryProvider";
import { ClientLayout } from "./ClientLayout";

export const metadata: Metadata = {
  title: "Ai News",
  description: "website for AI News and Articles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-custom-ai-bg">
        <link rel="icon" href="/img/icon.png" sizes="any" />
        <QueryProvider>
          <ClientLayout>{children}</ClientLayout>
        </QueryProvider>
      </body>
    </html>
  );
}
