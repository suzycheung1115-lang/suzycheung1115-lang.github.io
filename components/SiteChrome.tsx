import Link from 'next/link';
import { site } from '@/content/site';
import styles from './SiteChrome.module.css';

export function SiteHeader() {
  return (
    <header className={styles.bar}>
      <Link href="/" className={`t-mark ${styles.logo}`} aria-label={`${site.name} — home`}>
        {site.name}
      </Link>
      <nav aria-label="Main" className={styles.nav}>
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href} className={`t-label ${styles.link}`}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className={`${styles.bar} ${styles.footer}`}>
      <p className={`t-mark ${styles.footerMark}`}>{site.name}</p>
      <div className={styles.nav}>
        {site.social.map((s) => (
          <a key={s.href} href={s.href} target="_blank" rel="noopener" className={`t-label ${styles.link}`}>
            {s.label}
          </a>
        ))}
      </div>
      <p className="t-note">{site.footerNote}</p>
    </footer>
  );
}
