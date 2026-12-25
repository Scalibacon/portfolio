import { useEffect, useState } from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from 'react-icons/fi';
import styles from '../../styles/Testimonials.module.scss';

type Testimonial = {
  author: string;
  role: string;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    author: 'Alguém aleatório',
    role: 'Ser humano aleatório',
    quote: 'Uma frase aleatória me "elogiando".',
  },
  {
    author: 'Mamãe',
    role: 'Mãe orgulhosa',
    quote: 'Não fez mais do que sua obrigação, moleque!',
  },
  {
    author: 'Evandson Cruz',
    role: 'Colega de trabalho',
    quote:
      'Agora eu sei por que sua cabeça é grande... Só assim pra caber tanta coisa nela.',
  },
  {
    author: 'Meu amigo imaginário',
    role: 'Amigo de longa data',
    quote:
      'O Matheus é um cara super divertido, inteligente e manja demais de programação!',
  },
];

const AUTOPLAY_DELAY = 6000;

function getInitials(name: string) {
  const initials = name
    .split(' ')
    .filter(part => part.length > 2)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase();

  return initials || name.slice(0, 2).toUpperCase();
}

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [manuallyPaused, setManuallyPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const paused = hovered || focused || manuallyPaused;
  const active = TESTIMONIALS[activeIndex];

  useEffect(() => {
    if (paused) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveIndex(index => (index + 1) % TESTIMONIALS.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, paused]);

  const goTo = (index: number) => {
    setActiveIndex((index + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      className={styles.testimonials}
      aria-roledescription="carrossel"
      aria-label="O que as pessoas falam sobre mim"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      <header className={styles.header}>
        <span className={styles.label}>
          <FaQuoteLeft className={styles.quoteIcon} aria-hidden="true" />
          O que dizem por aí
        </span>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.control}
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Depoimento anterior"
          >
            <FiChevronLeft aria-hidden="true" />
          </button>

          <button
            type="button"
            className={styles.control}
            onClick={() => setManuallyPaused(current => !current)}
            aria-label={
              manuallyPaused ? 'Retomar passagem automática' : 'Pausar passagem automática'
            }
            aria-pressed={manuallyPaused}
          >
            {manuallyPaused ? (
              <FiPlay aria-hidden="true" />
            ) : (
              <FiPause aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className={styles.control}
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Próximo depoimento"
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className={styles.body} aria-live="polite" aria-atomic="true">
        <blockquote key={activeIndex} className={styles.quote}>
          {active.quote}
        </blockquote>

        <footer className={styles.footer}>
          <span className={styles.avatar} aria-hidden="true">
            {getInitials(active.author)}
          </span>

          <span className={styles.author}>
            <cite className={styles.authorName}>{active.author}</cite>
            <span className={styles.authorRole}>{active.role}</span>
          </span>

          <div className={styles.dots} aria-label="Escolher depoimento">
            {TESTIMONIALS.map((testimonial, index) => (
              <button
                key={testimonial.author}
                type="button"
                className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Depoimento de ${testimonial.author}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Testimonials;
