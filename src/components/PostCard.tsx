import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { FaTrash, FaRegEdit } from "react-icons/fa";
import { formatDistanceToNow } from "date-fns";

export interface Post {
    id: number;
    username: string;
    created_datetime: string | number;
    title: string;
    content: string;
}

interface PostCardProps {
    post: Post;
    onDelete: (id: number) => void;
    onEdit: (post: Post) => void;
}

export const PostCard = ({ post, onDelete, onEdit }: PostCardProps) => {
    const currentUser = useSelector((state: RootState) => state.user.username);
    const isMyPost = currentUser === post.username;

    // Hack that creates better reading dates
    const rawDate = post.created_datetime;
    const dateValue =
        typeof rawDate === "number" && rawDate < 10000000000
            ? rawDate * 1000
            : rawDate;

    const time = formatDistanceToNow(new Date(dateValue), {
        addSuffix: true,
    });

    return (
        <div className="bg-white border border-gray-300 rounded-2xl mb-6 overflow-hidden shadow-sm animate-slide-up">
            <div className="bg-primary p-6 flex justify-between items-center text-white">
                <h3 className="font-bold text-xl truncate w-[80%]">
                    {post.title}
                </h3>
                {isMyPost && (
                    <div className="flex gap-5">
                        <button
                            onClick={() => onDelete(post.id)}
                            className="hover:text-red-200 transition-colors"
                            title="Delete"
                        >
                            <FaTrash size={20} />
                        </button>

                        <button
                            onClick={() => onEdit(post)}
                            className="hover:text-green-200 transition-colors"
                            title="Edit"
                        >
                            <FaRegEdit size={22} />
                        </button>
                    </div>
                )}
            </div>
            <div className="p-6">
                <div className="flex justify-between text-gray-400 mb-4 text-sm">
                    <span className="font-bold text-gray-500">
                        @{post.username}
                    </span>
                    <span>{time}</span>
                </div>
                <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                    {post.content}
                </p>
            </div>
        </div>
    );
};
