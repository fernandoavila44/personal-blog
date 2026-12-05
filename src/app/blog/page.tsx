'use client';

import { useState } from 'react';
import BlogCard from '@/components/BlogCard';
import postsData from '@/data/posts.json';
import styles from './page.module.scss';

/*
 * Página de blog (Client Component)
 *
 * - Filtrado por categoría con useState
 * - Búsqueda por título o extracto (opcional - avanzado)
 * - Paginación: 6 posts por página
 * - Filtros, búsqueda y paginación funcionan juntos
 */

const POSTS_PER_PAGE = 6;
const ALL = 'Todos';

// Categorías obtenidas automáticamente de los datos
const categories = [ALL, ...Array.from(new Set(postsData.map((post) => post.category)))];

export default function BlogPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>(ALL);
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    // 1. Filtrar por categoría
    const byCategory =
        selectedCategory === ALL
            ? postsData
            : postsData.filter((post) => post.category === selectedCategory);

    // 2. Filtrar por búsqueda
    const query = search.trim().toLowerCase();
    const filteredPosts = query
        ? byCategory.filter(
                (post) =>
                    post.title.toLowerCase().includes(query) ||
                    post.excerpt.toLowerCase().includes(query)
            )
        : byCategory;

    // 3. Paginación
    const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
    const page = Math.min(currentPage, totalPages);
    const indexOfLastPost = page * POSTS_PER_PAGE;
    const indexOfFirstPost = indexOfLastPost - POSTS_PER_PAGE;
    const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

    const handleCategory = (category: string) => {
        setSelectedCategory(category);
        setCurrentPage(1); // volver a la primera página al cambiar el filtro
    };

    const handleSearch = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    return (
        <div className={styles.blogPage}>
            <div className="container">
                <header className={styles.header}>
                    <h1>Blog</h1>
                    <p>Artículos sobre desarrollo web, Next.js, React y más</p>
                </header>

                <div className={styles.toolbar}>
                    <input
                        type="search"
                        className={styles.search}
                        placeholder="Buscar posts..."
                        aria-label="Buscar posts"
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                    />

                    <div className={styles.filters} role="group" aria-label="Filtrar por categoría">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                className={`${styles.filterButton} ${
                                    selectedCategory === category ? styles.active : ''
                                }`}
                                aria-pressed={selectedCategory === category}
                                onClick={() => handleCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <p className={styles.results}>
                    {filteredPosts.length} {filteredPosts.length === 1 ? 'post encontrado' : 'posts encontrados'}
                </p>

                {currentPosts.length === 0 ? (
                    <p className={styles.empty}>No se encontraron posts con esos criterios.</p>
                ) : (
                    <div className={styles.postsGrid}>
                        {currentPosts.map((post) => (
                            <BlogCard
                                key={post.id}
                                title={post.title}
                                excerpt={post.excerpt}
                                slug={post.slug}
                                date={post.date}
                                category={post.category}
                                readTime={post.readTime}
                                author={post.author}
                            />
                        ))}
                    </div>
                )}

                <nav className={styles.pagination} aria-label="Paginación">
                    <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setCurrentPage(page - 1)}
                        disabled={page === 1}
                    >
                        ← Anterior
                    </button>
                    <span>
                        Página {page} de {totalPages}
                    </span>
                    <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setCurrentPage(page + 1)}
                        disabled={page === totalPages}
                    >
                        Siguiente →
                    </button>
                </nav>
            </div>
        </div>
    );
}
