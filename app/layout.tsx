import "./globals.css";

export const metadata = {
  title: "Publishing by 4aCe – Coming Soon",
  description: "4aCe wird neu gedacht. Mehr Story. Mehr Emotion.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
