import type { Photo as PhotoData } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import styles from './About.module.css';

type Props = {
  id?: string;
  name: string;
  lede: string;
  body: string;
  photo: PhotoData;
  facts: { label: string; value: string }[];
};

/** About: one photo shown whole beside the name, a short lede, the bio and education. */
export default function About({ id, name, lede, body, photo, facts }: Props) {
  return (
    <Board id={id} marks={{ topLeft: 'About', topRight: 'Education', signature: name }}>
      <div className={styles.about}>
        <Photo photo={photo} className={styles.photo} />
        <div className={styles.text}>
          <span className={`t-label ${styles.name}`}>{name}</span>
          <p className={styles.lede}>{lede}</p>
          <p className={`t-body ${styles.body}`}>{body}</p>
          <dl className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label} className={styles.fact}>
                <dt className="t-label">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Board>
  );
}
