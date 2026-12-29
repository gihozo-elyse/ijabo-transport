import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "IJABO TRANSPORT | Smart Mobility Solutions in Rwanda",
  description:
    "IJABO TRANSPORT COMPANY delivers safe, reliable and innovative transport solutions in Rwanda — motorcycle monitoring, rider training, driver on demand and more.",
  keywords:
    "transport Rwanda, motorcycle tracking Rwanda, driver on demand Kigali, smart mobility Rwanda, moto taxi Rwanda, IJABO TRANSPORT",
  openGraph: {
    title: "IJABO TRANSPORT | Smart Mobility Solutions in Rwanda",
    description:
      "Smart mobility solutions that empower motorcycle owners, create employment opportunities and transform transportation across Rwanda.",
    type: "website",
    locale: "en_RW",
    siteName: "IJABO TRANSPORT",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
