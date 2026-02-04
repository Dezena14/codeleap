import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../redux/store";
import { logout } from "../../redux/userSlice";
import { api } from "../../services/api";
import { PostCard, type Post } from "../../components/PostCard";
import { DeleteModal } from "../../components/DeleteModal";
import { EditModal } from "../../components/EditModal";
import { Button } from "../../components/Button";
import { usePosts } from "../../hooks/usePosts";
import { Input } from "../../components/Input";
import { TextArea } from "../../components/TextArea";

export const MainScreen = () => {
    const username = useSelector((state: RootState) => state.user.username);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { posts, refresh, fetchNextPage, isLoading } = usePosts();
    const loaderRef = useRef(null);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [postToDelete, setPostToDelete] = useState<number | null>(null);
    const [postToEdit, setPostToEdit] = useState<Post | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            const target = entries[0];
            if (target.isIntersecting) {
                fetchNextPage();
            }
        });

        if (loaderRef.current) {
            observer.observe(loaderRef.current);
        }

        return () => observer.disconnect();
    }, [fetchNextPage]);

    useEffect(() => {
        if (!username) {
            navigate("/");
        }
    }, [username, navigate]);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    const handleCreatePost = async () => {
        if (!title || !content) return;
        try {
            await api.post("/", { username, title, content });
            setTitle("");
            setContent("");
            refresh();
        } catch (error) {
            console.error(error);
            alert("Erro ao criar post");
        }
    };

    const confirmDelete = async () => {
        if (postToDelete) {
            try {
                await api.delete(`/${postToDelete}/`);
                setPostToDelete(null);
                refresh();
            } catch (error) {
                console.error(error);
                alert("Erro ao deletar");
            }
        }
    };

    const confirmEdit = async (newTitle: string, newContent: string) => {
        if (postToEdit) {
            try {
                await api.patch(`/${postToEdit.id}/`, {
                    title: newTitle,
                    content: newContent,
                });
                setPostToEdit(null);
                refresh();
            } catch (error) {
                console.error(error);
                alert("Erro ao editar");
            }
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col pb-10">
            <header className="bg-primary w-full h-20 flex justify-between items-center px-9 fixed top-0 left-0 z-10">
                <h1 className="text-white font-bold text-2xl">
                    CodeLeap Network
                </h1>
                <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="text-white border-white text-primary px-4 py-1"
                >
                    LOGOUT
                </Button>
            </header>
            <main className="flex-1 w-[800px] max-w-[95%] mx-auto mt-28">
                <div className="bg-white p-6 rounded-2xl border border-gray-300 mb-6 shadow-sm">
                    <h2 className="text-2xl font-bold mb-6">
                        What's on your mind?
                    </h2>

                    <Input
                        label="Title"
                        placeholder="Hello world"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <TextArea
                        label="Content"
                        placeholder="Content here"
                        rows={4}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />

                    <div className="flex justify-end mt-2">
                        <Button
                            onClick={handleCreatePost}
                            disabled={!title || !content}
                        >
                            Create
                        </Button>
                    </div>
                </div>
                <div className="posts-list space-y-6">
                    {posts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            onDelete={(id) => setPostToDelete(id)}
                            onEdit={(p) => setPostToEdit(p)}
                        />
                    ))}
                    <div
                        ref={loaderRef}
                        className="h-10 flex justify-center items-center"
                    >
                        {isLoading && (
                            <span className="text-gray-500 animate-pulse">
                                Loading more posts...
                            </span>
                        )}
                    </div>
                </div>
            </main>
            <DeleteModal
                isOpen={!!postToDelete}
                onClose={() => setPostToDelete(null)}
                onConfirm={confirmDelete}
            />
            <EditModal
                key={postToEdit?.id}
                isOpen={!!postToEdit}
                initialTitle={postToEdit?.title || ""}
                initialContent={postToEdit?.content || ""}
                onClose={() => setPostToEdit(null)}
                onSave={confirmEdit}
            />
        </div>
    );
};
