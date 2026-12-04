'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  X,
  Menu,
  Briefcase,
  Calendar,
  LayoutGrid,
  Settings,
  UserGroup,
} from 'lucide-react'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navLinks = [
    { name: 'Dashboard', href: '/', icon: <LayoutGrid /> },
    { name: 'Candidates', href: '/Candidates', icon: <UserGroup /> },
    { name: 'Jobs', href: '/Jobs', icon: <Briefcase /> },
    { name: 'Interviews', href: '/Interviews', icon: <Calendar /> },
    { name: 'Settings', href: '/Settings', icon: <Settings /> },
  ]

  const HandleMenuToggle = () => {
    setIsOpen(!isOpen)
  }

  return (
    <header className="flex items-center justify-between p-4 bg-background border-b border-border">
      <Link
        href="/"
        className="flex items-baseline space-x-2 bg-foreground/60 p-2 rounded-md hover:bg-foreground/80 transition-colors duration-200"
      >
        <Image src="/logo.webp" alt="Logo" width={50} height={50} />
        <h1 className="text-lg font-bold text-background">Talent Flow</h1>
      </Link>
      <button onClick={HandleMenuToggle}>{isOpen ? <X /> : <Menu />}</button>
      <nav>
        <ul className="md:flex items-center space-x-4 text-foreground">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.href}>
                <span className="md:hidden">{link.icon}</span>
                <p className="">{link.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
