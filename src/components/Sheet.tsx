import {useEffect, useRef, type ReactNode} from 'react';

/** Bottom sheet on the native dialog element: focus trap and Escape come for free. */
export default function Sheet({label, closeLabel, onClose, children}: {label: string; closeLabel: string; onClose: () => void; children: ReactNode}) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        dialog?.showModal();
        document.body.style.overflow = 'hidden';
        return () => {
            dialog?.close();
            document.body.style.overflow = '';
        };
    }, []);

    return (
        <dialog
            ref={ref}
            className="sheet"
            aria-label={label}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => event.target === ref.current && onClose()}
        >
            <div className="relative p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
                <button type="button" onClick={onClose} aria-label={closeLabel} className="absolute end-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-tile text-xl">
                    <span aria-hidden="true">✕</span>
                </button>
                {children}
            </div>
        </dialog>
    );
}
