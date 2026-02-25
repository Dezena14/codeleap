import { useState, useEffect, useCallback } from "react";
import { api } from "../services/api";
import type { Post } from "../components/PostCard";

export const usePosts = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const refresh = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await api.get(`?page=1&limit=10&sortBy=created_datetime&order=desc`);
            setPosts(response.data);
            setPage(2);
            setHasMore(response.data.length === 10);
        } catch (error) {
            console.error("Erro ao recarregar:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const fetchNextPage = useCallback(async () => {
        if (!hasMore || isLoading) return;

        setIsLoading(true);
        try {
            const response = await api.get(`?page=${page}&limit=10&sortBy=created_datetime&order=desc`);
            if (response.data.length > 0) {
                setPosts((prev) => {
                    const newPosts = response.data.filter(
                        (p: Post) =>
                            !prev.some((existing) => existing.id === p.id),
                    );
                    return [...prev, ...newPosts];
                });
                setPage((prev) => prev + 1);
            }
            setHasMore(response.data.length === 10);
        } catch (error) {
            console.error("Erro ao buscar mais posts:", error);
        } finally {
            setIsLoading(false);
        }
    }, [page, hasMore, isLoading]);

    useEffect(() => {
        refresh();
    }, [refresh]);

    return { posts, refresh, fetchNextPage, isLoading, hasMore };
};
