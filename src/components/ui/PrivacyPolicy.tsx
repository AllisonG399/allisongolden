"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import {
    privacySections,
    PRIVACY_CONTACT_EMAIL,
    PRIVACY_LAST_UPDATED,
} from "@/data/privacy";

{/* True only in the browser (false during server render), without a hydration mismatch */}
const subscribeNoop = () => () => {};
const useIsClient = () => useSyncExternalStore(subscribeNoop, () => true, () => false);

{/* Privacy notice: a text button that opens a popup in the same style
    as the Education course details popup. The popup is rendered on
    document.body so parent transforms/animations can't affect its position. */}
export default function PrivacyPolicy({
    triggerLabel = "Privacy Policy",
    triggerClassName = "",
}: {
    triggerLabel?: string;
    triggerClassName?: string;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const mounted = useIsClient();

    const triggerRef = useRef<HTMLButtonElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    const titleId = useId();
    const descriptionId = useId();

    const close = useCallback(() => {
        setIsOpen(false);
        // Return focus to the button that opened the popup
        triggerRef.current?.focus();
    }, []);

    {/* Lock background scroll, move focus in, and handle keyboard */}
    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                e.preventDefault();
                close();
                return;
            }

            // Keep Tab focus inside the popup
            if (e.key === "Tab" && modalRef.current) {
                const focusable = modalRef.current.querySelectorAll<HTMLElement>(
                    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                );
                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (!first || !last) return;

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, close]);

    return (
        <>
            {/* Trigger */}
            <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsOpen(true)}
                aria-haspopup="dialog"
                className={`
                    underline underline-offset-2
                    transition-colors duration-300
                    md:hover:text-highlight
                    ${triggerClassName}
                `}
            >
                {triggerLabel}
            </button>

            {mounted && createPortal(
                <AnimatePresence>
                    {isOpen && (
                        <m.div
                            key="privacy-backdrop"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby={titleId}
                            aria-describedby={descriptionId}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="
                                fixed inset-0 z-50 px-4
                                bg-cardDark/40
                                backdrop-blur-sm
                                flex items-center justify-center
                                cursor-default
                            "
                            onClick={close}
                        >

                            {/* Modal */}
                            <m.div
                                ref={modalRef}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3 }}
                                className="
                                    relative z-10 overflow-hidden
                                    flex flex-col
                                    w-full max-w-2xl min-h-[50vh] max-h-[75vh]
                                    bg-surface rounded-2xl
                                    border border-border/20
                                    shadow-2xl
                                    text-left
                                "
                                onClick={(e) => e.stopPropagation()}
                            >

                                {/* Scrollable Content */}
                                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">

                                    {/* Header */}
                                    <div className="flex items-start justify-between gap-4">
                                        <h2
                                            id={titleId}
                                            className="
                                                font-heading2 text-primaryText text-lg font-bold
                                                md:text-xl
                                                lg:text-2xl
                                            "
                                        >
                                            Privacy Policy
                                        </h2>

                                        {/* Close Button */}
                                        <button
                                            ref={closeButtonRef}
                                            type="button"
                                            aria-label="Close privacy policy"
                                            onClick={close}
                                            className="
                                                text-highlight text-xl
                                                transition-colors ease-in-out duration-300
                                                md:hover:text-hover
                                                md:text-2xl
                                                lg:text-3xl
                                            "
                                        >
                                            ✕
                                        </button>
                                    </div>

                                    {/* Animated Divider */}
                                    <div
                                        aria-hidden="true"
                                        className="
                                            relative w-full h-[2.5px] mt-2 overflow-hidden
                                            md:h-[3.5px]
                                        "
                                    >
                                        {/* Base Line */}
                                        <div className="absolute inset-0 bg-border/20" />

                                        {/* Moving Shine */}
                                        <div
                                            className="
                                                absolute top-0 left-[-30%]
                                                h-full w-1/2
                                                bg-gradient-to-r from-transparent via-accent/40 to-transparent blur-[1px]
                                                animate-[dividerSlide_2.5s_ease-in-out_infinite_alternate]
                                                md:animate-[dividerSlide_4s_ease-in-out_infinite_alternate]
                                            "
                                        />
                                    </div>

                                    {/* Intro */}
                                    <p
                                        id={descriptionId}
                                        className="
                                            mt-4
                                            font-body text-textMuted leading-relaxed text-sm
                                            md:text-base
                                        "
                                    >
                                        This is a personal portfolio. The only personal information
                                        it collects is what you choose to send through the contact form.
                                    </p>

                                    {/* Last Updated */}
                                    <p
                                        className="
                                            mt-3 inline-block
                                            py-1 px-3 rounded-full
                                            bg-hover/5 border border-border/20
                                            text-xs text-primaryText font-body
                                            md:text-sm
                                        "
                                    >
                                        Last updated: {PRIVACY_LAST_UPDATED}
                                    </p>

                                    {/* Sections */}
                                    <div className="mt-6 flex flex-col gap-5">
                                        {privacySections.map((section) => (
                                            <section key={section.heading}>
                                                <h3 className="dropdown-section-header">
                                                    {section.heading}
                                                </h3>

                                                {section.paragraphs?.map((paragraph, idx) => (
                                                    <p
                                                        key={idx}
                                                        className="
                                                            mt-1
                                                            font-body text-textMuted leading-relaxed text-sm
                                                            md:text-base
                                                        "
                                                    >
                                                        {paragraph}
                                                    </p>
                                                ))}

                                                {section.items && (
                                                    <ul className="mt-1 flex flex-col gap-1 list-disc ps-5">
                                                        {section.items.map((entry) => (
                                                            <li
                                                                key={entry.label}
                                                                className="
                                                                    font-body text-textMuted leading-relaxed text-sm
                                                                    marker:text-accent
                                                                    md:text-base
                                                                "
                                                            >
                                                                <span className="font-semibold text-primaryText">
                                                                    {entry.label}
                                                                </span>{" "}
                                                                {entry.text}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </section>
                                        ))}

                                        {/* Contact */}
                                        <section>
                                            <h3 className="dropdown-section-header">
                                                Contact
                                            </h3>
                                            <p
                                                className="
                                                    mt-1
                                                    font-body text-textMuted leading-relaxed text-sm
                                                    md:text-base
                                                "
                                            >
                                                Questions or requests? Email me at{" "}
                                                <a
                                                    href={`mailto:${PRIVACY_CONTACT_EMAIL}`}
                                                    className="
                                                        text-highlight underline underline-offset-2
                                                        transition-colors duration-300
                                                        md:hover:text-accent
                                                    "
                                                >
                                                    {PRIVACY_CONTACT_EMAIL}
                                                </a>
                                                .
                                            </p>
                                        </section>
                                    </div>
                                </div>
                            </m.div>
                        </m.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
}
