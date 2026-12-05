'use client';

import { useEffect } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import styles from './ThemeToggle.module.scss';

/*
 * Toggle de tema claro/oscuro
 *
 * - useLocalStorage (custom hook): guarda la preferencia y la recupera al recargar
 * - useEffect: aplica/remueve la clase 'dark' en el <body> cuando cambia el tema
 * - Los colores cambian gracias a las CSS variables definidas en globals.scss
 */

type Theme = 'light' | 'dark';

export default function ThemeToggle() {
    const [theme, setTheme] = useLocalStorage<Theme>('theme', 'light');

    // Aplicar el tema al body cada vez que cambia
    useEffect(() => {
        document.body.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const label = theme === 'light' ? 'Activar tema oscuro' : 'Activar tema claro';

    return (
        <button
            type="button"
            className={styles.toggle}
            onClick={toggleTheme}
            aria-label={label}
            title={label}
        >
            <span className={styles.icon} key={theme}>
                {theme === 'light' ? '🌙' : '☀️'}
            </span>
        </button>
    );
}

/* PREGUNTAS PARA REFLEXIONAR:
 *
 * 1. ¿Por qué necesitamos useEffect para aplicar el tema?
 *    Respuesta: useState solo maneja el estado de React; modificar document.body
 *    es un efecto secundario sobre el DOM, y debe hacerse en un useEffect.
 *
 * 2. ¿Por qué guardar en localStorage?
 *    Respuesta: Para recordar la preferencia del usuario entre sesiones.
 */
