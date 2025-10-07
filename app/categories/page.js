import Link from 'next/link'
import categories from '../data/categories'

export default function CategoriesPage(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Service Categories</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(cat => (
          <div key={cat.id} className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-semibold text-pink-600">{cat.name}</h2>
            <p className="text-sm text-slate-600 mt-1">{cat.description}</p>
            <div className="mt-3">
              <Link href={`/categories/${cat.id}`} className="text-pink-600 hover:underline">View subservices →</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
