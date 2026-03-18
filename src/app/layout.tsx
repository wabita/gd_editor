import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import GTimer from "@/comp/GTimer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <header className="sticky top-0 z-50 bg-white border-b p-4 shadow-sm">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <span className="font-bold text-xl">GD Editor</span>
            <GTimer />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}