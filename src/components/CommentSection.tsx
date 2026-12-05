'use client';

import { useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import styles from './CommentSection.module.scss';

/*
 * Sección de comentarios
 *
 * - 'use client': necesario porque usamos hooks y eventos
 * - useState: estado del formulario (autor y texto)
 * - useLocalStorage (BONUS): los comentarios persisten al recargar,
 *   guardados por post usando el slug en la clave
 */

interface Comment {
    id: number;
    author: string;
    text: string;
    date: string;
}

interface CommentSectionProps {
    postSlug: string;
}

export default function CommentSection({ postSlug }: CommentSectionProps) {
    const [comments, setComments] = useLocalStorage<Comment[]>(`comments-${postSlug}`, []);
    const [author, setAuthor] = useState('');
    const [text, setText] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!author.trim() || !text.trim()) {
            setError('Por favor completa tu nombre y tu comentario.');
            return;
        }

        const newComment: Comment = {
            id: Date.now(),
            author: author.trim(),
            text: text.trim(),
            date: new Date().toISOString(),
        };

        setComments((prev) => [...prev, newComment]);
        setAuthor('');
        setText('');
        setError('');
    };

    const handleDelete = (id: number) => {
        setComments((prev) => prev.filter((c) => c.id !== id));
    };

    return (
        <section className={styles.commentSection}>
            <h3 className={styles.title}>
                Comentarios <span className={styles.count}>({comments.length})</span>
            </h3>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Tu nombre"
                    aria-label="Tu nombre"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />
                <textarea
                    className={styles.textarea}
                    placeholder="Escribe tu comentario..."
                    aria-label="Tu comentario"
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                {error && <p className={styles.error}>{error}</p>}
                <button type="submit" className="btn btn-primary">
                    Agregar comentario
                </button>
            </form>

            <div className={styles.list}>
                {comments.length === 0 ? (
                    <p className={styles.empty}>No hay comentarios aún. ¡Sé el primero en comentar!</p>
                ) : (
                    comments.map((comment) => (
                        <article key={comment.id} className={styles.comment}>
                            <div className={styles.commentHeader}>
                                <span className={styles.avatar}>
                                    {comment.author.charAt(0).toUpperCase()}
                                </span>
                                <div>
                                    <strong className={styles.author}>{comment.author}</strong>
                                    <time className={styles.date} dateTime={comment.date}>
                                        {new Date(comment.date).toLocaleString('es-ES', {
                                            dateStyle: 'medium',
                                            timeStyle: 'short',
                                        })}
                                    </time>
                                </div>
                                <button
                                    type="button"
                                    className={styles.delete}
                                    onClick={() => handleDelete(comment.id)}
                                    aria-label={`Eliminar comentario de ${comment.author}`}
                                >
                                    ✕
                                </button>
                            </div>
                            <p className={styles.text}>{comment.text}</p>
                        </article>
                    ))
                )}
            </div>
        </section>
    );
}

/* PREGUNTAS PARA REFLEXIONAR:
 *
 * 1. ¿Por qué necesitamos 'use client' en este archivo?
 *    Respuesta: Porque usamos useState y eventos (onSubmit, onChange),
 *    que solo funcionan en Client Components.
 *
 * 2. ¿Qué pasa con los comentarios si refrescas la página?
 *    Respuesta: Gracias a useLocalStorage se conservan en el navegador.
 *    Con solo useState se perderían.
 *
 * 3. ¿Cómo generas IDs únicos para los comentarios?
 *    Respuesta: Usamos Date.now(), suficiente para este ejercicio.
 */
