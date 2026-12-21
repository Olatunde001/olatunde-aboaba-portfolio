import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olatunde Aboaba | Public Service, Digital Innovation & Strategy",
  description: "The professional portfolio of Olatunde Aboaba — public-sector professional, educator and digital solutions developer.",
  metadataBase: new URL("https://olatunde-aboaba-portfolio.vercel.app"),
  openGraph: {
    title: "Olatunde Aboaba | Professional Portfolio",
    description: "Public service, digital innovation and strategic solutions.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
