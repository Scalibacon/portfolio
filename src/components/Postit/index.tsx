import type { CSSProperties } from 'react';
import { FaHeart } from 'react-icons/fa';
import { FiCheck, FiClock } from 'react-icons/fi';
import styles from '../../styles/Postit.module.scss';

export type Skill = {
  label: string;
  learned?: boolean;
  favorite?: boolean;
};

export type PostitTone = 'yellow' | 'lilac' | 'mint' | 'peach' | 'sky';

type PostitProps = {
  title: string;
  items: Skill[];
  tone?: PostitTone;
  rotation?: number;
};

const Postit = ({ title, items, tone = 'yellow', rotation = 0 }: PostitProps) => {
  return (
    <article
      className={`${styles.note} ${styles[tone]}`}
      style={{ '--rotation': `${rotation}deg` } as CSSProperties}
    >
      <span className={styles.tape} aria-hidden="true" />

      <header className={styles.head}>
        <h3 className={styles.title}>{title}</h3>
      </header>

      <ul className={styles.list}>
        {items.map(item => {
          const state = item.favorite ? 'favorite' : item.learned ? 'learned' : 'planned';

          return (
            <li key={item.label} className={`${styles.item} ${styles[state]}`}>
              <span className={styles.marker} aria-hidden="true">
                {item.favorite ? <FaHeart /> : item.learned ? <FiCheck /> : <FiClock />}
              </span>

              <span>
                {item.label}
              </span>
            </li>
          );
        })}
      </ul>
    </article>
  );
};

export default Postit;
