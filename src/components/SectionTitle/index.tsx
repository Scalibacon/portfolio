import type { ReactNode } from 'react';
import styles from '../../styles/SectionTitle.module.scss';

type SectionTitleProps = {
  index: string;
  kicker: string;
  title: string;
  icon: ReactNode;
  description?: string;
};

const SectionTitle = ({ index, kicker, title, icon, description }: SectionTitleProps) => {
  return (
    <header className={styles.header}>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>

      <div className={styles.text}>
        <span className={styles.kicker}>
          {index} — {kicker}
        </span>
        <h2 className={styles.title}>{title}</h2>
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </header>
  );
};

export default SectionTitle;
