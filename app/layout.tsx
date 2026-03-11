import type { Metadata } from "next";
import { Montserrat, Fraunces } from "next/font/google";
import "./globals.css";

const MontserratFont = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const FrauncesFont = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Starry Product Card",
  description: "Simple Product Card Component",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${MontserratFont.variable} ${FrauncesFont.variable} bg-[#f2ebe3] antialiased px-4`}
      >
        <main className="pt-20">{children}</main>

        <footer className="py-10 max-w-97.5 sm:max-w-155 mx-auto">
          <div className="flex text-xs font-montserrat">
            <div className="rounded-sm border border-emerald-500 bg-emerald-50/40 py-1 px-2">
              <p>
                Built By :{" "}
                <span className="text-emerald-800 font-bold">Jhon</span>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
