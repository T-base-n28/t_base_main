import "./globals.css";

// Passthrough root layout. The real <html>/<body> is rendered by
// src/app/[locale]/layout.tsx so the lang attribute can follow the locale.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
