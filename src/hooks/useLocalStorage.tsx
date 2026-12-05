'use client';

import { useCallback, useEffect, useState } from 'react';

/*
 * Custom hook useLocalStorage
 *
 * Funciona como useState, pero persiste el valor en localStorage.
 *
 * Compatible con SSR: en el servidor (y en el primer render del cliente)
 * se usa `initialValue`, y después de montar se lee el valor guardado.
 * Así el HTML del servidor y el del cliente coinciden (sin errores de hidratación).
 *
 * Bonus implementados:
 * - Soporte SSR (verifica typeof window)
 * - Sincronización entre pestañas con el evento `storage`
 * - Función para remover el item de localStorage
 * - Acepta un valor o una función (prev => next), igual que useState
 */

type SetValue<T> = (value: T | ((prev: T) => T)) => void;

function readValue<T>(key: string, fallback: T): T {
    if (typeof window === 'undefined') return fallback;
    try {
        const item = window.localStorage.getItem(key);
        return item !== null ? (JSON.parse(item) as T) : fallback;
    } catch (error) {
        console.error(`Error leyendo localStorage["${key}"]:`, error);
        return fallback;
    }
}

export function useLocalStorage<T>(
    key: string,
    initialValue: T
): [T, SetValue<T>, () => void] {
    const [storedValue, setStoredValue] = useState<T>(initialValue);

    // Cargar el valor guardado después de montar (solo en el cliente)
    useEffect(() => {
        setStoredValue(readValue(key, initialValue));
        // initialValue se omite a propósito: solo importa en el primer render
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    // Sincronizar entre pestañas
    useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
            if (event.key !== key) return;
            setStoredValue(
                event.newValue !== null ? (JSON.parse(event.newValue) as T) : initialValue
            );
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    const setValue: SetValue<T> = useCallback(
        (value) => {
            setStoredValue((prev) => {
                const next = value instanceof Function ? value(prev) : value;
                try {
                    window.localStorage.setItem(key, JSON.stringify(next));
                } catch (error) {
                    console.error(`Error guardando localStorage["${key}"]:`, error);
                }
                return next;
            });
        },
        [key]
    );

    const removeValue = useCallback(() => {
        try {
            window.localStorage.removeItem(key);
        } catch (error) {
            console.error(error);
        }
        setStoredValue(initialValue);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    return [storedValue, setValue, removeValue];
}

/* PREGUNTAS PARA REFLEXIONAR:
 *
 * 1. ¿Por qué no leemos localStorage directamente en useState(() => ...)?
 *    Respuesta: En Next.js el componente también se renderiza en el servidor, donde
 *    no existe window. Si el cliente renderizara un valor distinto al del servidor
 *    habría un error de hidratación. Por eso leemos el valor en un useEffect.
 *
 * 2. ¿Por qué usar generics <T>?
 *    Respuesta: Para que el hook sea type-safe y funcione con cualquier tipo
 *    de dato, manteniendo la inferencia de tipos de TypeScript.
 */
