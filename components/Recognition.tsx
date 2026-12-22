import Link from 'next/link';
import Board from './Board';
import styles from './Recognition.module.css';

type Item = { year: string; title: string; detail: string; links?: { label: string; href: string }[] };
type Props = { groups: { heading: string; items: Item[] }[]; signature: string };

/** Awards and publications in two columns, each with its links. */
export default function Recognition({ groups, signature }: Props) {
  return (
    <Board id="recognition" marks={{ topLeft: 'About', topRight: 'Awards & Publications', signature }}>
      <div className={styles.columns}>
        {groups.map((g) => (
          <section key={g.heading} className={styles.group}>
            <h2 className={`t-label ${styles.heading}`}>{g.heading}</h2>
            <ol className={styles.list}>
              {g.items.map((it) => (
                <li key={it.title} className={styles.item}>
                  <span className={styles.year}>{it.year}</span>
                  <div className={styles.text}>
                    <p className={styles.title}>{it.title}</p>
                    <p className={`t-note ${styles.detail}`}>{it.detail}</p>
                    {it.links && (
                      <p className={styles.links}>
                        {it.links.map((l) =>
                          l.href.startsWith('/') ? (
                            <Link key={l.href} href={l.href} className={styles.link}>{l.label} →</Link>
                          ) : (
                            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={styles.link}>{l.label} ↗</a>
                          ),
                        )}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </Board>
  );
}
