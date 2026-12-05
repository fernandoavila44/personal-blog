'use client';

import { useState } from 'react';
import styles from './page.module.scss';

/*
 * Formulario de contacto con validación
 *
 * - Client Component ('use client')
 * - useState para cada campo, errores y estados de envío
 * - Inputs controlados
 * - Validación al enviar y en tiempo real (después del primer intento)
 * - Loading state simulado mientras se "envía"
 */

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

function validate(name: string, email: string, message: string): FormErrors {
    const errors: FormErrors = {};

    if (!name.trim() || name.trim().length < 2) {
        errors.name = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
        errors.email = 'Por favor ingresa un email válido';
    }

    if (!message.trim() || message.trim().length < 10) {
        errors.message = 'El mensaje debe tener al menos 10 caracteres';
    }

    return errors;
}

export default function ContactPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const [hasTriedSubmit, setHasTriedSubmit] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // BONUS: validación en tiempo real una vez que el usuario intentó enviar
    const revalidate = (n: string, e: string, m: string) => {
        if (hasTriedSubmit) setErrors(validate(n, e, m));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setHasTriedSubmit(true);

        const newErrors = validate(name, email, message);
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

        // Simular envío
        setIsSending(true);
        setTimeout(() => {
            setIsSending(false);
            setIsSubmitted(true);
            setName('');
            setEmail('');
            setMessage('');
            setHasTriedSubmit(false);

            // Ocultar el mensaje de éxito después de 3 segundos
            setTimeout(() => setIsSubmitted(false), 3000);
        }, 800);
    };

    return (
        <div className={styles.contactPage}>
            <div className={styles.container}>
                <h1>Contacto</h1>
                <p>¿Tienes alguna pregunta o comentario? ¡Escríbeme!</p>

                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                    <div className={styles.field}>
                        <label htmlFor="name">Nombre</label>
                        <input
                            id="name"
                            type="text"
                            className={errors.name ? styles.invalid : ''}
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                revalidate(e.target.value, email, message);
                            }}
                            aria-invalid={!!errors.name}
                            aria-describedby={errors.name ? 'name-error' : undefined}
                        />
                        {errors.name && (
                            <span id="name-error" className={styles.error}>
                                {errors.name}
                            </span>
                        )}
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            className={errors.email ? styles.invalid : ''}
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                revalidate(name, e.target.value, message);
                            }}
                            aria-invalid={!!errors.email}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        {errors.email && (
                            <span id="email-error" className={styles.error}>
                                {errors.email}
                            </span>
                        )}
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="message">Mensaje</label>
                        <textarea
                            id="message"
                            rows={5}
                            className={errors.message ? styles.invalid : ''}
                            value={message}
                            onChange={(e) => {
                                setMessage(e.target.value);
                                revalidate(name, email, e.target.value);
                            }}
                            aria-invalid={!!errors.message}
                            aria-describedby={errors.message ? 'message-error' : undefined}
                        />
                        <span className={styles.counter}>{message.trim().length} / 10 mín.</span>
                        {errors.message && (
                            <span id="message-error" className={styles.error}>
                                {errors.message}
                            </span>
                        )}
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={isSending}>
                        {isSending ? 'Enviando...' : 'Enviar mensaje'}
                    </button>

                    {isSubmitted && (
                        <div className={styles.success} role="status">
                            ¡Mensaje enviado exitosamente! Te responderé pronto.
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}

/* PREGUNTAS PARA REFLEXIONAR:
 *
 * 1. ¿Por qué usar inputs controlados (controlled inputs)?
 *    Respuesta: Para que React maneje el estado del formulario, permitiendo
 *    validación en tiempo real y mejor control sobre los datos.
 *
 * 2. ¿Qué es e.preventDefault() y por qué lo usamos?
 *    Respuesta: Previene el comportamiento por defecto del formulario (recargar
 *    la página), permitiéndonos manejar el submit con JavaScript.
 *
 * 3. ¿Cómo mejorarías este formulario en producción?
 *    Respuesta: Conectarlo a una API real (API Routes), usar una librería
 *    como react-hook-form y validación con Zod.
 */
