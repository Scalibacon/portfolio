import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';
import logo from '../../assets/updated-tetheus.png';
import styles from '../../styles/Footer.module.scss';

const LINKS = [
  { id: 'intro', label: 'Início' },
  { id: 'resume', label: 'Resumão' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'projects', label: 'Projetos' },
  { id: 'contact', label: 'Contato' },
];

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Scalibacon', icon: <FaGithub /> },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/matheus-f-nascimento/',
    icon: <FaLinkedin />,
  },
  {
    label: 'WhatsApp',
    href: 'https://api.whatsapp.com/send?phone=5511981116773',
    icon: <FaWhatsapp />,
  },
];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <a href="#intro" className={styles.brand}>
          <img src={logo} alt="" />
          <span>
            <strong>ScaliDev</strong>
            <small>Feito com React, TypeScript e sono.</small>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Links do rodapé">
          <ul>
            {LINKS.map(link => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.socials}>
          {SOCIALS.map(social => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              title={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} Matheus Nascimento. Todos os direitos reservados.</span>

        <a href="#intro" className={styles.top}>
          <FiArrowUp aria-hidden="true" />
          Voltar ao topo
        </a>
      </div>
    </footer>
  );
};

export default Footer;
