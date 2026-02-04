import { useState, useEffect, useCallback } from "react";
import { api } from "../services/api";
import type { Post } from "../components/PostCard";

export const usePosts = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [nextUrl, setNextUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const refresh = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await api.get("/?limit=10&offset=0");
            setPosts(response.data.results);
            setNextUrl(response.data.next);
        } catch (error) {
            console.error("Erro ao recarregar:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const fetchNextPage = useCallback(async () => {
        if (!nextUrl || isLoading) return;

        setIsLoading(true);
        try {
            const response = await api.get(nextUrl);
            setPosts((prev) => [...prev, ...response.data.results]);
            setNextUrl(response.data.next);
        } catch (error) {
            console.error("Erro ao buscar mais posts:", error);
        } finally {
            setIsLoading(false);
        }
    }, [nextUrl, isLoading]);

    useEffect(() => {
        refresh();
    }, [refresh]);

    return { posts, refresh, fetchNextPage, isLoading };
};
