'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href="/">FoodExpress</Link>
      </div>
      <nav className={styles.nav}>
        {[
          { href: '/', label: 'Home' },
          { href: '/menu', label: 'Menu' },
          { href: '/about', label: 'About' },
          { href: '/contact', label: 'Contact' },
          { href: '/login', label: 'Login' },
          { href: '/signup', label: 'Sign Up' },
        ].map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`${styles.link} ${pathname === href ? styles.active : ''}`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
