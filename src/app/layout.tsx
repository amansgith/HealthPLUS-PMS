import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider"

const openSans = Open_Sans({
  weight: ["400", "500", "600", "700"],
  variable:"--font-open-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Health Plus",
  description: "A Patient Management System for Healthcare Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="hydrated dark" >
      <body
        className={cn('min-h-screen bg-dark-300 font-sans antialiased', openSans.variable)}
        cz-shortcut-listen="true"
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
      </body>
    </html>
  );
}
