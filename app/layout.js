import "./globals.css";

const siteUrl = "https://keanujamesgrecia.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Keanu James Grecia | Developer",
    template: "%s | Keanu James Grecia",
  },
  description:
    "Keanu James Grecia, Developer. Portfolio of projects, skills and experience.",
  keywords: ["Keanu James Grecia", "Developer", "portfolio"],
  authors: [{ name: "Keanu James Grecia" }],
  alternates: { canonical: "/" },
  verification: {
    google: "pHPWJKQGVMBFxuOeBz5sdM6e6xVSmX44tjdMCf5XGzA",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Keanu James Grecia Portfolio",
    title: "Keanu James Grecia | Developer",
    description: "Portfolio of projects, skills and experience.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Keanu James Grecia | Developer",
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