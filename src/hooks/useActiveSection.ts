import { useEffect, useState } from 'react';

/**
 * Marca a seção visível com base na posição de scroll.
 * `sectionIds` precisa ser uma referência estável (definida fora do componente).
 */
export function useActiveSection(sectionIds: readonly string[]) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.35;
      let current = sectionIds[0] ?? '';

      for (const id of sectionIds) {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }

      const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

      if (reachedBottom) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActiveSection(previous => (previous === current ? previous : current));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [sectionIds]);

  return activeSection;
}
