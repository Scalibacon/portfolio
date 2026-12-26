import { useEffect, useState } from 'react';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import logo from '../../assets/updated-tetheus.png';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useTheme } from '../../hooks/useTheme';
import styles from '../../styles/Header.module.scss';

const SECTIONS = [
  { id: 'intro', label: 'Início' },
  { id: 'resume', label: 'Resumão' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'projects', label: 'Projetos' },
  { id: 'contact', label: 'Contato' },
] as const;

const SECTION_IDS = SECTIONS.map(section => section.id);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const { theme, toggleTheme } = useTheme();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 801px)');
    const onDesktop = () => {
      if (desktopQuery.matches) {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onDesktop);
    };
  }, [menuOpen]);

  const nextTheme = theme === 'dark' ? 'claro' : 'escuro';

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <a
            href="#intro"
            className={styles.brand}
            onClick={closeMenu}
            aria-label="ScaliDev — voltar ao início"
          >
            <img src={logo} alt="" />
            <span>
              scali<em>dev</em>
            </span>
          </a>

          <nav
            id="main-nav"
            className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
            aria-label="Navegação principal"
          >
            <ul>
              {SECTIONS.map(section => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={`${styles.link} ${
                      activeSection === section.id ? styles.linkActive : ''
                    }`}
                    aria-current={activeSection === section.id ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.themeButton}
              onClick={toggleTheme}
              aria-label={`Ativar tema ${nextTheme}`}
              title={`Ativar tema ${nextTheme}`}
            >
              {theme === 'dark' ? (
                <FiSun aria-hidden="true" />
              ) : (
                <FiMoon aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setMenuOpen(current => !current)}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <button
          type="button"
          className={styles.backdrop}
          onClick={closeMenu}
          aria-label="Fechar menu"
          tabIndex={-1}
        />
      )}
    </>
  );
};

export default Header;
