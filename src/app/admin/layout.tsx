export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-brand-beige dark:bg-[#1C120D]">
      <header className="bg-brand-navy dark:bg-[#2A1B12] text-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-wider text-brand-gold">HM CHURCH <span className="text-white font-medium">ADMIN</span></h1>
          </div>
          <nav className="flex gap-4">
            <a href="/" className="text-sm text-brand-grey hover:text-white transition-colors">
              홈페이지로 돌아가기
            </a>
          </nav>
        </div>
      </header>
      <main className="p-6 md:p-12 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}
