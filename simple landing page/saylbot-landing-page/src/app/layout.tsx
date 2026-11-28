import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Montserrat } from "next/font/google";
import localFont from "next/font/local";
import { Agentation } from "agentation";
import "./globals.css";

const figtree = localFont({
  src: "../fonts/Figtree-VariableFont_wght.ttf",
  variable: "--font-figtree",
  weight: "300 900",
});

const poppins = localFont({
  src: [
    { path: "../fonts/Poppins-Regular.ttf", weight: "400" },
    { path: "../fonts/Poppins-Medium.ttf", weight: "500" },
    { path: "../fonts/Poppins-SemiBold.ttf", weight: "600" },
  ],
  variable: "--font-poppins-local",
});

const stackSansText = localFont({
  src: "../fonts/StackSansText-VariableFont_wght.ttf",
  variable: "--font-stack-local",
  weight: "200 700",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: "italic",
  weight: "400",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saylbot. | Your Business is now, Smarter.",
  description:
    "Let AI understand your business, answer customer questions, and create smarter conversations all from your website.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${poppins.variable} ${stackSansText.variable} ${fraunces.variable} ${montserrat.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
