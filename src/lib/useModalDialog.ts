"use client";

import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "textarea:not([disabled])",
    "select:not([disabled])",
    "video[controls]",
    '[tabindex]:not([tabindex="-1"])',
].join(", ");

{/* Keyboard and focus behavior for a modal dialog while it is open:
    - locks background scrolling
    - moves focus into the dialog (initialFocusRef, or the dialog itself)
    - keeps Tab / Shift+Tab inside the dialog
    - closes on Escape
    - returns focus to whatever opened the dialog when it closes */}
export function useModalDialog({
    isOpen,
    onClose,
    dialogRef,
    initialFocusRef,
}: {
    isOpen: boolean;
    onClose: () => void;
    dialogRef: RefObject<HTMLElement | null>;
    initialFocusRef?: RefObject<HTMLElement | null>;
}) {
    {/* Latest onClose without re-running the effect (which would move focus again) */}
    const onCloseRef = useRef(onClose);
    useEffect(() => {
        onCloseRef.current = onClose;
    });

    useEffect(() => {
        if (!isOpen) return;

        const opener = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        (initialFocusRef?.current ?? dialogRef.current)?.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                e.preventDefault();
                onCloseRef.current();
                return;
            }

            const dialog = dialogRef.current;
            if (e.key !== "Tab" || !dialog) return;

            const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            const active = document.activeElement;

            if (!first || !last) {
                e.preventDefault();
                return;
            }

            if (!dialog.contains(active)) {
                e.preventDefault();
                first.focus();
            } else if (e.shiftKey && active === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && active === last) {
                e.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
            opener?.focus();
        };
    }, [isOpen, dialogRef, initialFocusRef]);
}
