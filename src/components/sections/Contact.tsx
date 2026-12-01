"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { m } from "framer-motion";
import PrivacyPolicy from "@/components/ui/PrivacyPolicy";

type RequiredField = "name" | "email" | "message";
type FieldErrors = Partial<Record<RequiredField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

{/* Checks the required fields and returns a specific message for each problem */}
function validateFields(data: { name: string; email: string; message: string }): FieldErrors {
    const errors: FieldErrors = {};

    if (!data.name.trim()) {
        errors.name = "Please enter your name.";
    }

    if (!data.email.trim()) {
        errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
        errors.email = "Please enter a valid email address, like name@example.com.";
    }

    if (!data.message.trim()) {
        errors.message = "Please enter a message.";
    }

    return errors;
}

{/* Error text shown under a field. Its id is linked to the field with aria-describedby. */}
function FieldError({ id, message }: { id: string; message?: string }) {
    if (!message) return null;

    return (
        <p
            id={id}
            className="
                flex items-center gap-1.5 mt-2
                font-body font-semibold text-highlight text-xs
                md:text-sm
            "
        >
            <FontAwesomeIcon icon={faCircleExclamation} aria-hidden="true" />
            {message}
        </p>
    );
}

{/* "(required)" marker added to the end of a field's label */}
function RequiredMark() {
    return (
        <span className="ms-1 font-body font-normal text-textMuted text-xs md:text-sm">
            (required)
        </span>
    );
}

export default function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
        honeypot: "", // Honey Pot
    });

    const [isSending, setIsSending] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const [statusType, setStatusType] = useState<"success" | "error">("success");
    const [showEmailFallback, setShowEmailFallback] = useState(false);

    // Per-field validation errors (shown under each field after a submit attempt)
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);

    // Signed timing token from the server (proves the page was loaded first)
    const [formToken, setFormToken] = useState("");

    const fetchFormToken = useCallback(() => {
        return fetch("/api/contact-token", { cache: "no-store" })
            .then((response) => response.json())
            .then((data) => {
                setFormToken(typeof data?.token === "string" ? data.token : "");
            })
            .catch(() => {
                // Submit still works: the server will ask the visitor to retry
                setFormToken("");
            });
    }, []);

    useEffect(() => {
        void fetchFormToken();
    }, [fetchFormToken]);

    const showStatus = (message: string, type: "success" | "error") => {
        setStatusMessage(message);
        setStatusType(type);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const nextData = {
            ...formData,
            [e.target.name]: e.target.value,
        };
        setFormData(nextData);

        // Once a field has an error, re-check it as the visitor types so the message clears when fixed
        const field = e.target.name as RequiredField;
        if (fieldErrors[field]) {
            setFieldErrors((prev) => ({ ...prev, [field]: validateFields(nextData)[field] }));
        }
    };

    // Rate Limiter for sending an email
    const [lastSentTime, setLastSentTime] = useState<number | null>(null);

    // Sending an email from the contact me form
    const sendEmail = async (e: React.SyntheticEvent) => {
        e.preventDefault();

        // Prevent duplicate submissions while sending
        if (isSending) {
            return;
        }

        // Client-side rate limiter (matches the server's 1 minute window)
        const CLIENT_COOLDOWN = 60_000; // 1 minute

        if (
            lastSentTime !== null &&
            Date.now() - lastSentTime < CLIENT_COOLDOWN
        ) {
            showStatus(
                "Please wait a minute before sending another message.",
                "error"
            );
            return;
        }

        // Client-side validation: show an error under each invalid field and move focus to the first one
        const errors = validateFields(formData);
        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) {
            setStatusMessage("");

            if (errors.name) nameRef.current?.focus();
            else if (errors.email) emailRef.current?.focus();
            else messageRef.current?.focus();

            return;
        }

        setIsSending(true);
        setStatusMessage("");
        setShowEmailFallback(false);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                    honeypot: formData.honeypot,
                    formToken,
                }),
            });

            // Firewall responses may not be JSON, so parse safely
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                if (data.code === "CAP_REACHED") {
                    setShowEmailFallback(true);
                    showStatus(
                        "I'm receiving a lot of messages right now. Please email me directly at",
                        "error"
                    );
                } else if (response.status === 429) {
                    showStatus(
                        data.message || "Too many messages. Please try again in a few minutes.",
                        "error"
                    );
                } else {
                    showStatus(
                        data.message || "Failed to send message.",
                        "error"
                    );
                }
                return;
            }

            // Only start cooldown after a successful request
            setLastSentTime(Date.now());

            showStatus("Message sent successfully!", "success");

            // Clear form after successful submission
            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
                honeypot: "",
            });

        } catch (error) {
            console.error("Failed to contact server:", error);

            showStatus(
                "Unable to send your message. Please try again later.",
                "error"
            );

        } finally {
            setIsSending(false);

            // Tokens are refreshed after every attempt
            fetchFormToken();
        }
    };

    {/* Motion for framer-motion */}
    const container = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            },
        },
    };

    const containerItem = {
        hidden: {
            opacity: 0,
            y: 10
        },
        show: {
            opacity: 1,
            y: 0
        },
    };

    const item = {
        hidden: {
            opacity: 0,
            y: 10,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1.3,
                type: "spring" as const,
                stiffness: 80,
                damping: 12,
            },
        },
    };

    return (

        // Contact Section
        <section 
            aria-labelledby="contact-heading"
            id="contact" 
            className="
                flex flex-col items-center
                pt-[150px] cursor-default
            "
        >

            {/* Outer Container */}
            <div
                className="
                    px-2 w-full max-w-6xl
                    md:px-4
                " 
            >

                {/* Contact Card */}
                <m.div 
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.20 }}
                    className="
                        flex flex-col
                        w-full px-2 py-2 
                        bg-surface rounded-2xl 
                        border border-border/30
                        shadow-2xl shadow-hover/60
                        md:flex-row md:gap-3 md:py-8
                    "
                >

                    {/* Contact Info & Links - Column 1 */}
                    <div className="
                        md:w-[80%] md:px-2
                        "
                    >

                        {/* Contact Header */}
                        <m.div 
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="
                                p-3
                                flex flex-row
                            "
                        >

                            {/* Contact Symbol */}
                            <m.img
                                variants={containerItem}
                                src="/icons/ui/contact-symbol.png"
                                alt=""
                                aria-hidden="true"
                                className="
                                    w-10 h-10
                                    shrink-0
                                    md:w-12 md:h-12
                                "
                            />

                            {/* Contact Header */}
                            <m.div 
                                variants={containerItem}
                                className="ms-4"
                            >

                                <h2 
                                    id="contact-heading"
                                    className="
                                        text-primaryText font-heading2 font-bold text-3xl
                                        md:text-4xl
                                        lg:text-5xl
                                        2xl:text-6xl
                                    "
                                >
                                    Contact Me
                                </h2>

                                <p className="
                                        mt-2
                                        body-text
                                    "
                                >
                                    Let&apos;s connect! I&apos;m always open to discussing new opportunities,
                                    collaborating on exciting projects, or just having a chat.
                                </p>
                            </m.div>
                        </m.div>

                        {/* Horizontal Divider */}
                        <m.div
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            aria-hidden="true"
                            className={`
                                relative w-full h-[1.5px] mt-4 overflow-hidden
                                transition-opacity duration-100 
                                md:h-[2.5px]
                            `}
                        >

                            {/* Base Line */}
                            <div className="absolute inset-0 bg-border/20" />

                            {/* Moving Shine */}
                            <div
                                className="
                                    absolute top-0 left-[-30%]
                                    h-full w-1/2
                                    bg-gradient-to-r
                                    from-transparent
                                    via-accent/40
                                    to-transparent
                                    blur-[1px]
                                    divider-slide
                                "
                            />
                        </m.div>

                        {/* Get In Touch Text */}
                        <m.div 
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="mt-1 p-3 w-[85%]"
                        >

                            <h3 className="card-header">
                                Get in Touch
                            </h3>

                            <p className="secondary-body-text">
                                I&apos;m currently seeking opportunities in software engineering and open to internships, full-time roles, and collaborative projects.
                            </p>
                        </m.div>

                        {/* Contact Links */}
                        <m.div 
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.4 }}
                            className="
                                flex flex-col
                                gap-3 p-3 w-full
                            "
                        >

                            {/* Email */}
                            <m.a 
                                variants={containerItem}
                                className="contact-card"
                                href="mailto:adgolden301@gmail.com"
                            >

                                {/* Icon */}
                                <img
                                    src="/icons/ui/email-link-symbol.png"
                                    alt=""
                                    aria-hidden="true"
                                    className=" 
                                        w-7 h-7
                                        lg:w-9 lg:h-9
                                    "
                                />

                                {/* Email Address */}
                                <div className="
                                    flex flex-col items-start
                                    ms-4 w-full
                                    "
                                >
                                    <p className="contact-label mb-0">
                                        Email
                                    </p>

                                    <p className="
                                        text-highlight text-xs font-body font-semibold
                                        lg:text-base
                                        "
                                    >
                                        adgolden301@gmail.com
                                    </p>
                                </div>
                            </m.a>

                            {/* LinkedIn */}
                            <m.a 
                                variants={containerItem}
                                className="contact-card"
                                href="https://www.linkedin.com/in/allison-golden301"
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                {/* Icon */}
                                <img
                                    src="/icons/ui/linkedin-link-symbol.png"
                                    alt=""
                                    aria-hidden="true"
                                    className=" 
                                        w-7 h-7
                                        lg:w-9 lg:h-9
                                    "
                                />

                                {/* LinkedIn URL */}
                                <div className="
                                    flex flex-col items-start
                                    ms-4 w-full
                                    "
                                >

                                    <p className="contact-label mb-0">
                                        LinkedIn
                                    </p>

                                    <p className="
                                        text-highlight text-xs font-body font-semibold
                                        w-full text-start
                                        lg:text-base
                                        "
                                    >
                                        linkedin.com/in/allison-golden301
                                        <span className="sr-only"> (opens in new tab)</span>
                                    </p>
                                </div>
                            </m.a>

                            {/* Git Hub */}
                            <m.a 
                                variants={containerItem}
                                className="contact-card"
                                href="https://github.com/AllisonG399"
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                {/* Icon */}
                                <img
                                    src="/icons/ui/github-link-symbol.png"
                                    alt=""
                                    aria-hidden="true"
                                    className=" 
                                        w-7 h-7
                                        lg:w-9 lg:h-9
                                    "
                                />

                                {/* Git Hub URL */}
                                <div className="
                                    flex flex-col items-start
                                    ms-4 w-full
                                    "
                                >

                                    <p className="contact-label mb-0">
                                        GitHub
                                    </p>

                                    <p className="
                                        text-highlight text-xs font-body font-semibold
                                        lg:text-base
                                        "
                                    >
                                       github.com/AllisonG399
                                        <span className="sr-only"> (opens in new tab)</span>
                                    </p>
                                </div>
                            </m.a>

                            {/* Location */}
                            <m.a
                                variants={containerItem} 
                                className="contact-card"
                                href="https://www.google.com/maps/place/St+Robert,+MO/@37.8249831,-92.1443954,12z/data=!3m1!4b1!4m6!3m5!1s0x87dadd7b8de6051b:0xc662e12992dc3554!8m2!3d37.8280961!4d-92.1776664!16zL20vMHd6aG4?entry=ttu&g_ep=EgoyMDI2MDUyNi4wIKXMDSoASAFQAw%3D%3D"
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                {/* Icon */}
                                <img
                                    src="/icons/ui/location-link-symbol.png"
                                    alt=""
                                    aria-hidden="true"
                                    className=" 
                                        w-7 h-7
                                        lg:w-9 lg:h-9
                                    "
                                />

                                {/* Location */}
                                <div className="
                                    flex flex-col items-start
                                    ms-4 w-full
                                    "
                                >

                                    <p className="contact-label mb-0">
                                        Located
                                    </p>

                                    <p className="
                                        text-highlight text-xs font-body font-semibold
                                        lg:text-base
                                        "
                                    >
                                        St Robert, Missouri
                                        <span className="sr-only"> (opens in new tab)</span>
                                    </p>
                                </div>
                            </m.a>
                        </m.div>
                    </div>

                    {/* Contact Vertical Divider */}
                    <m.div 
                        variants={item}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="hidden md:block md:shrink-0 w-0.5 h-100 bg-accent/50 rounded-full" 
                        aria-hidden="true"
                    />

                    {/* Contact Form - Column 2 */}
                    <div
                        className="
                            w-full p-4
                            rounded-2xl
                            border border-border/20
                            bg-surface
                            md:border-hidden md:p-3
                        "
                    >

                        {/* Header */}
                        <m.div
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            <h3
                                id="contact-form-heading"
                                className="card-header"
                            >
                                Send a Message
                            </h3>

                            <p
                                className="secondary-body-text"
                            >
                                Fill out the form below and I’ll get back to you shortly.
                            </p>
                        </m.div>

                        {/* Form */}
                        <m.form
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            aria-labelledby="contact-form-heading"
                            aria-busy={isSending}
                            onSubmit={sendEmail}
                            // Our own per-field messages replace the browser's pop-ups so feedback is consistent
                            noValidate
                            className="mt-6 flex flex-col gap-6"
                        >

                            {/* Row */}
                            <m.div 
                                variants={container}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.2 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                            >

                                {/* Name */}
                                <m.div
                                    variants={containerItem}
                                >
                                    <label 
                                        htmlFor="contact-name"
                                        className="contact-label"
                                    >
                                        Name
                                        <RequiredMark />
                                    </label>

                                    <div className={`contact-input-container ${fieldErrors.name ? "border-highlight" : ""}`}>

                                        <img
                                            src="/icons/ui/name-icon.png"
                                            alt=""
                                            aria-hidden="true"
                                            className="contact-input-icon"
                                        />

                                        <input
                                            id="contact-name"
                                            ref={nameRef}
                                            aria-invalid={fieldErrors.name ? true : undefined}
                                            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your name"
                                            className="contact-input"
                                            required
                                            maxLength={100}
                                            autoComplete="name"
                                        />
                                    </div>

                                    <FieldError id="contact-name-error" message={fieldErrors.name} />
                                </m.div>

                                {/* Email */}
                                <m.div
                                    variants={containerItem}
                                >
                                    <label 
                                        htmlFor="contact-email"
                                        className="contact-label"
                                    >
                                        Email
                                        <RequiredMark />
                                    </label>

                                    <div className={`contact-input-container ${fieldErrors.email ? "border-highlight" : ""}`}>

                                        <img
                                            src="/icons/ui/envelope-icon.png"
                                            alt=""
                                            aria-hidden="true"
                                            className="contact-input-icon"
                                        />

                                        <input
                                            id="contact-email"
                                            ref={emailRef}
                                            aria-invalid={fieldErrors.email ? true : undefined}
                                            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Your email"
                                            className="contact-input"
                                            required
                                            maxLength={255}
                                            autoComplete="email"
                                        />
                                    </div>

                                    <FieldError id="contact-email-error" message={fieldErrors.email} />
                                </m.div>
                            </m.div>

                            {/* Subject */}
                            <m.div
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={containerItem}
                            >

                                <label 
                                    htmlFor="contact-subject"
                                    className="contact-label"
                                >
                                    Subject
                                </label>

                                <div className="contact-input-container">

                                    <img
                                        src="/icons/ui/tag-icon.png"
                                        alt=""
                                        aria-hidden="true"
                                        className="contact-input-icon"
                                    />

                                    <input
                                        id="contact-subject"
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="Subject"
                                        className="contact-input"
                                        maxLength={150}
                                        autoComplete="off"
                                        spellCheck
                                    />
                                </div>
                            </m.div>

                            {/* Message */}
                            <m.div
                                variants={containerItem}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.2 }}
                            >

                                <label 
                                    htmlFor="contact-message"
                                    className="contact-label"
                                >
                                    Message
                                    <RequiredMark />
                                </label>

                                <div className={`contact-input-container items-start ${fieldErrors.message ? "border-highlight" : ""}`}>

                                    <img
                                        src="/icons/ui/chat-icon.png"
                                        alt=""
                                        aria-hidden="true"
                                        className="contact-input-icon"
                                    />

                                    <textarea
                                        id="contact-message"
                                        ref={messageRef}
                                        aria-invalid={fieldErrors.message ? true : undefined}
                                        aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Your message"
                                        rows={7}
                                        className="
                                            w-full
                                            bg-transparent
                                            outline-none
                                            resize-none
                                            font-body text-primaryText text-sm font-medium
                                            placeholder:text-textMuted
                                            ms-3
                                            md:text-base
                                        "
                                        required
                                        maxLength={1000}
                                        spellCheck
                                    />
                                </div>

                                <FieldError id="contact-message-error" message={fieldErrors.message} />
                            </m.div>

                            {/* Honey Pot */}
                            <div
                                className="sr-only"
                                aria-hidden="true"
                            >
                                <label htmlFor="website">Website</label>

                                <input
                                    id="website"
                                    type="text"
                                    name="honeypot"
                                    placeholder="Type Here"
                                    value={formData.honeypot}
                                    onChange={handleChange}
                                    tabIndex={-1}
                                    autoComplete="off"
                                />
                            </div>

                            {/* Status Message */}
                            <div
                                role="status"
                                aria-live="polite"
                                className={`
                                    min-h-[1.5rem]
                                    colored-body-text
                                    ${statusType === "success" ? "text-accent" : ""}
                                `}
                            >
                                {statusMessage}

                                {showEmailFallback && (
                                    <>
                                        {" "}
                                        <a
                                            href="mailto:adgolden301@gmail.com"
                                            className="underline"
                                        >
                                            adgolden301@gmail.com
                                        </a>
                                        .
                                    </>
                                )}
                            </div>

                            {/* Bottom Row */}
                            <m.div
                                variants={item}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.2 }}
                                className="
                                    flex flex-col
                                    md:flex-row md:justify-center
                                "
                            >

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={isSending}
                                    className="
                                        flex items-center justify-center gap-3 group
                                        py-4 px-6 rounded-2xl
                                        bg-highlight
                                        text-surface text-sm font-heading1 font-bold
                                        transition-all duration-500 ease-in-out
                                        shadow-lg shadow-accent/20
                                        disabled:opacity-50
                                        disabled:cursor-not-allowed
                                        md:text-base
                                        md:hover:scale-[1.02] md:hover:bg-hover/40 md:hover:text-primaryText md:hover:shadow-xl
                                    "
                                >

                                    <FontAwesomeIcon
                                        icon={faPaperPlane}
                                        aria-hidden="true"
                                        className="
                                            text-surface text-lg
                                            group-hover:text-primaryText
                                            transition-all duration-500 ease-in-out
                                            lg:text-xl
                                        "
                                    />

                                    {isSending ? "Sending..." : "Send Message"}
                                </button>
                            </m.div>

                            {/* Privacy Note */}
                            <p className="secondary-body-text text-center -mt-3">
                                Your name and email are only used to reply to your message.{" "}
                                <PrivacyPolicy triggerLabel="Privacy Policy" />
                            </p>
                        </m.form>
                    </div>
                </m.div>
            </div>  
        </section>
    )
}