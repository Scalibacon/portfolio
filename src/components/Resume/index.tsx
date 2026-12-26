import type { ReactNode } from 'react';
import { FiEye } from 'react-icons/fi';
import NewTetheusSombra from '../../assets/new-tetheus-bombado-shadow.png';
import NewTetheusBombado from '../../assets/new-tetheus-bombado.png';
import WantedStamp from '../../assets/wanted-stamp.png';
import styles from '../../styles/Resume.module.scss';

type Field = {
  label: string;
  value: ReactNode;
};

const FIELDS: Field[] = [
  { label: 'Nome', value: 'Matheus F. Nascimento' },
  { label: 'Apelido', value: 'Scali | Scalibacon' },
  { label: 'Profissão', value: 'Full-Stack Developer' },
  { label: 'Stack', value: 'TypeScript | React | Next.js | Node.js' },
  { label: 'Desde', value: '2015' },
  {
    label: 'Altura',
    value: (
      <>
        <s className={styles.struck}>1,65m</s> 3,70m
      </>
    ),
  },
];

const Resume = () => {
  return (
    <div className={styles.card}>
      <div className={styles.photoColumn}>
        <figure className={styles.photo} tabIndex={0}>
          <img
            className={styles.photoMain}
            src={NewTetheusBombado}
            alt="Matheus caracterizado como um fora da lei, em uma foto estilo cartaz de procurado"
          />
          <img className={styles.photoAlt} src={NewTetheusSombra} alt="" aria-hidden="true" />
          <img className={styles.stamp} src={WantedStamp} alt="" aria-hidden="true" />

          <figcaption className={styles.hint}>
            <FiEye aria-hidden="true" />
            passe o mouse
          </figcaption>
        </figure>

        <p className={styles.disclaimer}>* 50% de chances de a foto ter sido adulterada</p>
      </div>

      <div className={styles.info}>
        <dl className={styles.fields}>
          {FIELDS.map(field => (
            <div className={styles.field} key={field.label}>
              <dt>{field.label}</dt>
              <dd>{field.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.about}>
        <h3>Sobre mim</h3>
        <p>
          É formado em Análise e Desenvolvimento de Sistemas pela FATEC Zona Leste. Trabalha com
          programação desde 2021, mas desenvolve coisas desde 2015. Já participou de diversos
          tipos de projetos, de dashboards até jogos de cartas online. Curte desenvolver coisas
          fora do CRUD padrão, preferindo programar jogos simples, clones de outras aplicações ou
          qualquer doideira que traga algum conhecimento novo. Gosta de jogar e assistir animes.
          Costuma ser bem animado e <span className={styles.struck}>preguiçoso</span>.
        </p>
      </div>
    </div>
  );
};

export default Resume;
