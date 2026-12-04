'use client'
import { useEffect, useRef, useState } from 'react'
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
  const navRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Dashboard', href: '/', icon: <LayoutGrid /> },
    { name: 'Candidates', href: '/Candidates', icon: <UserGroup /> },
    { name: 'Jobs', href: '/Jobs', icon: <Briefcase /> },
    { name: 'Interviews', href: '/Interviews', icon: <Calendar /> },
    { name: 'Settings', href: '/Settings', icon: <Settings /> },
  ]

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (window.innerWidth > 768) return

      const target = e.target as Node
      const clickedInsideNav = navRef.current?.contains(target)
      const clickedButton = buttonRef.current?.contains(target)

      if (!clickedInsideNav && !clickedButton) {
        setIsOpen(false)
      }
    }

    document.addEventListener('click', handleClickOutside)

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [isOpen])

  const handleMenuToggle = () => {
    setIsOpen((prev) => !prev)
  }

  return (
    <header className="flex relative items-center py-2 px-2 justify-between bg-background border-b border-border z-50">
      <Link
        href="/"
        className="flex items-baseline space-x-2 bg-foreground/60 p-2 rounded-md hover:bg-foreground/80 transition-colors duration-200"
      >
        <Image src="/logo.webp" alt="Logo" width={50} height={50} />
        <h1 className="text-lg font-bold text-background">Talent Flow</h1>
      </Link>

      <button
        ref={buttonRef}
        className="block md:hidden"
        onClick={handleMenuToggle}
        aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      <nav
        ref={navRef}
        className={`${isOpen ? 'bg-background/80 flex justify-center translate-y-30 animate-dropdown-up duration-300' : 'animate-dropdown flex duration-300 -translate-y-100'} absolute right-0 w-full md:block md:relative md:right-auto md:w-auto md:translate-y-0`}
      >
        <ul className="md:flex items-center space-x-4 text-foreground z-40">
          {navLinks.map((link) => (
            <li key={link.name} className="space-y-4 my-2 md:space-y-0 md:my-0">
              <Link
                href={link.href}
                className="flex space-x-2 md:block"
                onClick={() => setIsOpen(false)}
              >
                <span className="md:hidden">{link.icon}</span>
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
