import Link from 'next/link'
import categories from './data/categories'

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-r from-pink-50 to-white p-8 rounded-lg mb-8">
        <h1 className="text-4xl font-extrabold text-pink-600">SheWorks</h1>
        <p className="mt-2 text-slate-700">A platform to showcase, connect, and book women-run home businesses.</p>
        <div className="mt-6">
          <Link href="/categories" className="inline-block bg-pink-600 text-white px-4 py-2 rounded">Browse Services</Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Popular Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.slice(0,6).map(cat => (
            <Link key={cat.id} href={`/categories/${cat.id}`} className="block bg-white p-4 rounded shadow hover:shadow-md">
              <h3 className="font-semibold text-lg text-pink-600">{cat.name}</h3>
              <p className="text-sm text-slate-600 mt-1">{cat.items.slice(0,3).join(', ')}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
