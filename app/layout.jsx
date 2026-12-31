import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
//components
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"]
});

export const metadata = {
  title: "Ravindu Sasanka | Portfolio",
  description: "Personal portfolio website built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className={`${jetbrainsMono.variable} min-h-full flex flex-col`}>
        <div aria-hidden="true" className="hidden xl:block pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-[400px] h-[400px] rounded-full bg-accent/20 blur-[120px]" />
          <div className="absolute -bottom-20 -left-20 w-[450px] h-[450px] rounded-full bg-indigo-500/20 blur-[140px]" />
        </div>
        <Header />

        <main className="flex-1">
          <StairTransition />
          <PageTransition>
            {children}
          </PageTransition>
        </main>
      </body>
    </html>
  );
}
