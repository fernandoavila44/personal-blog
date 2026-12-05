import type { Metadata } from 'next';
import authorData from '@/data/author.json';
import styles from './page.module.scss';

/*
 * Página "Sobre mí" con SSR (Server-Side Rendering)
 *
 * - Server Component (por defecto, sin 'use client')
 * - `dynamic = 'force-dynamic'` obliga a renderizar en cada request (SSR real)
 * - En un caso real, getAuthor() podría ser un fetch a una API o base de datos
 */

export const dynamic = 'force-dynamic';

// Simula la obtención de datos en el servidor
async function getAuthor() {
    return authorData;
}

// BONUS: metadata dinámica para SEO
export async function generateMetadata(): Promise<Metadata> {
    const author = await getAuthor();
    return {
        title: `Sobre ${author.name} | Mi Blog Personal`,
        description: author.bio,
    };
}

export default async function AboutPage() {
    const author = await getAuthor();

    const initials = author.name
        .split(' ')
        .map((word) => word.charAt(0))
        .join('')
        .slice(0, 2)
        .toUpperCase();

    const socialLinks = [
        { label: 'GitHub', href: author.social.github },
        { label: 'LinkedIn', href: author.social.linkedin },
        { label: 'Twitter', href: author.social.twitter },
    ];

    return (
        <div className={styles.aboutPage}>
            <div className="container">
                <section className={styles.hero}>
                    {/* Avatar con iniciales: /images/avatar.jpg aún no existe en /public.
                        Cuando agregues la foto, puedes usar <Image> de next/image aquí. */}
                    <div className={styles.avatar} aria-hidden="true">
                        {initials}
                    </div>
                    <div>
                        <h1 className={styles.name}>{author.name}</h1>
                        <p className={styles.role}>{author.role}</p>
                        <p className={styles.location}>📍 {author.location}</p>
                    </div>
                </section>

                <div className={styles.grid}>
                    <div className={styles.main}>
                        <section className={styles.card}>
                            <h2>Sobre mí</h2>
                            <p>{author.bio}</p>
                        </section>

                        <section className={styles.card}>
                            <h2>Habilidades</h2>
                            <ul className={styles.skills}>
                                {author.skills.map((skill) => (
                                    <li key={skill} className={styles.skill}>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    <aside className={styles.sidebar}>
                        <section className={styles.card}>
                            <h3>Experiencia</h3>
                            <p>{author.experience}</p>
                        </section>

                        <section className={styles.card}>
                            <h3>Educación</h3>
                            <p>{author.education}</p>
                        </section>

                        <section className={styles.card}>
                            <h3>Contacto</h3>
                            <p>
                                <a href={`mailto:${author.email}`}>{author.email}</a>
                            </p>
                            <div className={styles.social}>
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.socialButton}
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        </section>
                    </aside>
                </div>
            </div>
        </div>
    );
}

/* PREGUNTAS PARA REFLEXIONAR:
 *
 * 1. ¿Por qué usar SSR para esta página en lugar de SSG?
 *    Respuesta: Podríamos usar SSG también. SSR es útil si los datos cambian
 *    frecuentemente o necesitas datos en tiempo real.
 *
 * 2. ¿Cuál es la diferencia entre un Server Component y un Client Component?
 *    Respuesta: Server Components se ejecutan en el servidor y no envían JS al cliente.
 *    Client Components ('use client') se ejecutan en el navegador y permiten interactividad.
 *
 * 3. ¿Puedes usar hooks como useState en este componente?
 *    Respuesta: No, porque es un Server Component.
 */
