import "./globals.css";

export const metadata = {
  title: "MLC Horizon Superannuation Fund",
  description: "MLC Horizon secure client portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}