import { Button } from "./Button";

interface DeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export const DeleteModal = ({
    isOpen,
    onClose,
    onConfirm,
}: DeleteModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-2xl w-[660px] max-w-[90%] shadow-lg shadow-lg animate-fade-in">
                <h2 className="text-xl font-bold mb-8">
                    Are you sure you want to delete this item?
                </h2>

                <div className="flex justify-end gap-4">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={onConfirm}>
                        Delete
                    </Button>
                </div>
            </div>
        </div>
    );
};
