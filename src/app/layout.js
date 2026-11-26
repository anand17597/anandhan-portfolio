import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import { SITE_META } from "@/data/portfolio";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

export const metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
};

/** @type {import("next").Viewport} */
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${sourceSans3.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
