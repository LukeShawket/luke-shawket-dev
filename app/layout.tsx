import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/app/ui/theme";
import { Nav } from "@/app/ui/nav";
import { Footer } from "@/app/ui/footer";
import "./globals.css";

const literata = localFont({
  variable: "--font-literata",
  src: [
    { path: "./fonts/literata-latin-opsz-normal.woff2", style: "normal", weight: "200 900" },
    { path: "./fonts/literata-latin-opsz-italic.woff2", style: "italic", weight: "200 900" },
  ],
});

const geistMono = localFont({
  variable: "--font-geist-mono",
  src: "./fonts/geist-mono-latin-wght-normal.woff2",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lukeshawket.com"),
  title: {
    default: "Luke Shawket | Developer",
    template: "%s | Luke Shawket",
  },
  description: "The personal website of Luke Shawket: blog posts, software and games.",
  openGraph: { siteName: "Luke Shawket", type: "website", locale: "en_US" },
  verification: {
    google: "google6710fb3401ef1e29", // Extracted from your token
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="scroll-smooth overflow-x-hidden max-w-full"
    >
      <body
        className={`${literata.variable} ${geistMono.variable} min-h-screen w-full max-w-full overflow-x-hidden font-sans antialiased bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--foreground)] selection:text-[var(--background)] transition-colors duration-200 flex flex-col justify-between`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Nav />
          <div className="flex-1 w-full max-w-full overflow-x-hidden sm:pl-20 xl:pl-0">
            {/* The padding gives room for the nav: above on phones, beside from sm on, and from xl on there is room anyway */}
            <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-20 sm:pt-0">
              {children}
            </main>
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}