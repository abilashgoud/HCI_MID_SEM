import { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
    message: string;
    onClose: () => void;
}

export default function Toast({ message, onClose }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 2500);
        return () => clearTimeout(timer);
    }, [message, onClose]);

    return (
        <div className="toast-notification">
            <CheckCircle2 size={18} className="success" />
            <span>{message}</span>
        </div>
    );
}
