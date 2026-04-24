import "../styles/globals.css";

export const metadata = {
  title: "Handmade Marketplace",
  description: "Buy and sell handmade products",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}