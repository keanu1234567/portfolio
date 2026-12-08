import "./globals.css";

const siteUrl = "https://Keanu James Grecia.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Keanu James Grecia | Developer",
    template: "%s | Your Name",
  },
  description:
    "Your Name, Your Job Title. Portfolio of projects, skills and experience.",
  keywords: ["Your Name", "Your Job Title", "portfolio", "your city"],
  authors: [{ name: "Your Name" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Your Name Portfolio",
    title: "Your Name | Your Job Title",
    description: "Portfolio of projects, skills and experience.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name | Your Job Title",
    description: "Portfolio of projects, skills and experience.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}