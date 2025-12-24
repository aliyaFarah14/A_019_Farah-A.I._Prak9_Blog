'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  const linkClass = (path: string) => {
    const isActive =
      pathname === path || pathname.startsWith(path + '/')

    return isActive
      ? 'text-pink-700 font-semibold border-b-2 border-pink-500 pb-1'
      : 'text-gray-700 hover:text-pink-600 transition'
  }

  return (
    <nav className="bg-gradient-to-r from-pink-50 via-pink-100 to-pink-50 border-b border-pink-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-center gap-10">
        <Link href="/" className={linkClass('/')}>
          Home
        </Link>

        <Link href="/blog" className={linkClass('/blog')}>
          Blog
        </Link>

        <Link href="/about" className={linkClass('/about')}>
          About
        </Link>
      </div>
    </nav>
  )
}
