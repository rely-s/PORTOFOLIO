import "./globals.css";
import Header from "./header";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { github } from "./data";
export const metadata = {
  title: {
    default: "Rely Maryani — rely.studio",
    template: "%s — rely.studio",
  },
  description: "Software, data and applied research by Rely Maryani.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="sr-only focus:not-sr-only" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" className="wrap">
          {children}
        </main>
        <footer>
          <div className="wrap flex flex-wrap justify-between items-center gap-6">
            <Link href="/" className="brand">
              rely.studio
            </Link>
            <small>© Rely Maryani</small>
            <a href={github}>
              GitHub <ArrowUpRight />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
