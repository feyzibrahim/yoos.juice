import type { Metadata } from "next";
import { Archivo_Black, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo-black",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YOOS — Fresh-Pressed Sugarcane Juice",
  description:
    "Crisp, cold-pressed raw sugarcane juice paired with bright citrus, fresh ginger, and botanicals. Pressed to order, zero shortcuts.",
  openGraph: {
    title: "YOOS — Fresh-Pressed Sugarcane Juice",
    description:
      "Crisp, cold-pressed raw sugarcane juice paired with bright citrus, fresh ginger, and botanicals.",
    type: "website",
    siteName: "YOOS",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-gallery text-mulberry font-sans antialiased selection:bg-mulberry selection:text-tidal">
        {children}
      </body>
    </html>
  );
}
