import Link from 'next/link';
import styles from './BlogCard.module.scss';

interface BlogCardProps {
    title: string;
    excerpt: string;
    slug: string;
    date: string;
    category: string;
    readTime: string;
    author?: string;
}

export default function BlogCard({ title, excerpt, slug, date, category, readTime, author }: BlogCardProps) {
    return (
        <article className={styles.card}>
            <div className={styles.header}>
                <span className={styles.category}>{category}</span>
                <span className={styles.readTime}>{readTime}</span>
            </div>

            <h3 className={styles.title}>
                <Link href={`/blog/${slug}`}>
                    {title}
                </Link>
            </h3>

            <p className={styles.excerpt}>{excerpt}</p>

            {author && <p className={styles.author}>Por {author}</p>}

            <div className={styles.footer}>
                <time className={styles.date} dateTime={date}>{new Date(date).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'UTC',
                })}</time>

                <Link href={`/blog/${slug}`} className={styles.readMore}>
                    Leer más →
                </Link>
            </div>
        </article>
    );
}

/* Mejoras implementadas:
 * - Prop opcional para el autor
 * - Animación de entrada y hover mejorado (ver BlogCard.module.scss)
 *
 * Pendiente: imagen con next/image (las imágenes de posts.json aún no existen en /public)
 */
