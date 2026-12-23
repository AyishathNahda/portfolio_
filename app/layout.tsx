import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "@fontsource-variable/outfit/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
import "./panels.css";

export const metadata: Metadata = {
  title:
    "Ayishath Nahda | Software Engineer · AI, Data & Full-Stack Development",
  description:
    "Explore Ayishath Nahda’s software and AI projects. Based in Bengaluru, India, and Doha, Qatar, she’s open to internships worldwide, remote work and relocation.",
  icons: { icon: "/byte.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          storageKey="workspace-light"
          defaultTheme="light"
          enableSystem={false}
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
