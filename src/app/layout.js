import "./globals.css";

export const metadata = {
  title: "Gotong Royong Lingkungan Sekitar — Game Edukasi SD",
  description:
    "Game edukasi interaktif untuk anak SD kelas 1-3 tentang kerja sama tim, saling membantu, dan menjaga kebersihan lingkungan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="relative min-h-screen antialiased text-slate-800 overflow-x-hidden">
        {/* Latar belakang ceria ramah anak */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-playful-dots"
        >
          {/* Matahari & Awan */}
          <div className="absolute top-6 right-8 text-5xl md:text-6xl opacity-80 animate-float-slow">
            ☀️
          </div>
          <div className="absolute top-10 left-8 text-4xl md:text-5xl opacity-75 animate-drift-slow">
            ☁️
          </div>
          <div className="hidden md:block absolute top-24 left-1/3 text-4xl opacity-60 animate-drift-slow">
            ☁️
          </div>

          {/* Bukit hijau lembut di bagian bawah */}
          <div className="absolute -bottom-24 -left-16 h-56 w-[65%] rounded-[100%] bg-emerald-200/60 blur-[1px]" />
          <div className="absolute -bottom-28 -right-16 h-64 w-[65%] rounded-[100%] bg-lime-200/60 blur-[1px]" />

          {/* Dekorasi alam kecil di sudut bawah */}
          <div className="absolute bottom-3 left-6 text-4xl md:text-5xl opacity-70">
            🌳
          </div>
          <div className="absolute bottom-4 right-8 text-3xl md:text-4xl opacity-75">
            🌻
          </div>
        </div>

        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
