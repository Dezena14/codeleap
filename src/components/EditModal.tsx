import { useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { TextArea } from "./TextArea";

interface EditModalProps {
    isOpen: boolean;
    initialTitle: string;
    initialContent: string;
    onClose: () => void;
    onSave: (title: string, content: string) => void;
}

export const EditModal = ({
    isOpen,
    initialTitle,
    initialContent,
    onClose,
    onSave,
}: EditModalProps) => {
    const [title, setTitle] = useState(initialTitle);
    const [content, setContent] = useState(initialContent);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-2xl w-[660px] max-w-[90%] shadow-lg shadow-lg animate-fade-in">
                <h2 className="text-xl font-bold mb-6">Edit item</h2>
                <Input
                    label="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <TextArea
                    label="Content"
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
                <div className="flex justify-end gap-4">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button
                        variant="success"
                        onClick={() => onSave(title, content)}
                    >
                        Save
                    </Button>
                </div>
            </div>
        </div>
    );
};
