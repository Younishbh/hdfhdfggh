import Link from 'next/link'

export default function Home() {
  return (
    <div className="glass p-8 rounded-2xl shadow-lg">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold" dir="rtl">Ghaneli — غنيلي</h1>
        <nav className="flex gap-3">
          <Link href="/create" className="px-4 py-2 bg-primary-500 rounded-md">إنشئ رسالتك</Link>
          <a href="#" className="px-4 py-2 bg-transparent border border-white/10 rounded-md">لوحة التحكم</a>
        </nav>
      </header>

      <section className="mt-8">
        <p className="text-white/80">مرحباً! أنشئ رسالة سينمائية مخصصة مع موسيقى وصور وفيديو ووقت فتح— واجهة فاخرة وتفاعلية بالكامل.</p>
      </section>
    </div>
  )
}
