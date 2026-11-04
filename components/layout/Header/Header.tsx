import Image from 'next/image'
import Link from 'next/link'

const Header = () => {
  const navLinks = [
    { name: 'Dashboard', href: '/', icon: 'dashboard' },
    { name: 'Candidates', href: '/Candidates', icon: 'candidates' },
    { name: 'Jobs', href: '/Jobs', icon: 'jobs' },
    { name: 'Interviews', href: '/Interviews', icon: 'interviews' },
    { name: 'Settings', href: '/Settings', icon: 'settings' },
  ]
  return (
    <header className="flex items-center justify-between p-4 bg-background border-b border-border">
      <Link
        href="/"
        className="flex items-baseline space-x-2 bg-foreground/60 p-2 rounded-md hover:bg-foreground/80 transition-colors duration-200"
      >
        <Image src="/logo.webp" alt="Logo" width={50} height={50} />
        <h1 className="text-lg font-bold text-background">Talent Flow</h1>
      </Link>
      <nav>
        <ul>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.href}>
                <span>{link.icon}</span>
                <p>{link.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
