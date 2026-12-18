import { useEffect, useRef } from "react";

export default function Modal({ className, onClose, children, label }) {
    const dialog = useRef(null);
    useEffect(() => {
        const element = dialog.current;
        const previousOverflow = document.body.style.overflow;
        element.showModal();
        document.body.style.overflow = "hidden";
        return () => {
            element.close();
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    return (
        <dialog ref={dialog} className={className} aria-label={label}
            onCancel={event => { event.preventDefault(); onClose(); }}
            onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
            {children}
        </dialog>
    );
}
