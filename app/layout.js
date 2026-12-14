import "./globals.css";
import Sidebar from "@/components/Sidebar";

const siteUrl = "https://keanujamesgrecia.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Keanu James Grecia | Developer",
    template: "%s | Keanu James Grecia",
  },
  description:
    "Keanu James Grecia,  Full Stack Junior Developer. I'm a junior developer passionate about creating functional, user-friendly digital solutions. I specialize in web development, database management, and system development, while continuously exploring new technologies and turning ideas into reality..",
  keywords: ["Keanu James Grecia", "Developer", "portfolio"],
  authors: [{ name: "Keanu James Grecia" }],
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

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-[#F4F4ED] text-stone-900 antialiased dark:bg-stone-950 dark:text-stone-100">
        <Sidebar />
        <main className="lg:pl-72">
          <div className="mx-auto max-w-6xl px-4 py-8 lg:px-10 lg:py-12">
            {children}
            <footer className="mt-10 text-center text-sm text-stone-500">
              &copy; 2026 Keanu James Grecia
            </footer>
          </div>
        </main>
      </body>
    </html>
  );
}