import { useState, type ReactNode } from 'react';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import styles from '../../styles/Project.module.scss';

type ProjectProps = {
  title: string;
  repository: string;
  imgUrl: string;
  techs: string[];
  index: number;
  children: ReactNode;
};

const Project = ({ title, repository, imgUrl, techs, index, children }: ProjectProps) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className={styles.card}>
      <a
        className={styles.media}
        href={repository}
        target="_blank"
        rel="noreferrer"
        aria-label={`Abrir o repositório de ${title} no GitHub`}
      >
        {imageFailed ? (
          <span className={styles.fallback} aria-hidden="true">
            {title}
          </span>
        ) : (
          <img
            src={imgUrl}
            alt={`Prévia do projeto ${title}`}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}

        <span className={styles.openIcon} aria-hidden="true">
          <FiArrowUpRight />
        </span>
      </a>

      <div className={styles.body}>
        <span className={styles.number}>{String(index).padStart(2, '0')}</span>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{children}</p>

        <ul className={styles.techs} aria-label="Tecnologias utilizadas">
          {techs.map(tech => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <a className={styles.link} href={repository} target="_blank" rel="noreferrer">
          <FiGithub aria-hidden="true" />
          Ver no GitHub
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

export default Project;
