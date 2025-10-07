import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'SheWorks',
  description: 'Empowering women service providers',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-slate-900">
        <header className="bg-white shadow">
          <div className="container py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-pink-600">SheWorks</Link>
            <nav className="space-x-4">
              <Link href="/categories" className="text-slate-600 hover:text-pink-600">Categories</Link>
              <Link href="/provider/register" className="text-slate-600 hover:text-pink-600">For Providers</Link>
              <Link href="/client/register" className="text-slate-600 hover:text-pink-600">For Clients</Link>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="bg-white border-t mt-12">
          <div className="container py-6 text-sm text-slate-600">© {new Date().getFullYear()} SheWorks — Empowering women entrepreneurs</div>
        </footer>
      </body>
    </html>
  )
}
