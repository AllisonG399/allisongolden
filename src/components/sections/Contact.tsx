"use client";
import React, { useCallback, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { m } from "framer-motion";
import PrivacyPolicy from "@/components/ui/PrivacyPolicy";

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
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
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

        // Basic client-side validation for immediate feedback
        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.message.trim()
        ) {
            showStatus(
                "Please enter your name, email, and message.",
                "error"
            );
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
                                    animate-[dividerSlide_2.5s_ease-in-out_infinite_alternate]
                                    md:animate-[dividerSlide_4s_ease-in-out_infinite_alternate]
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
                                aria-label="Send an email to Allison Golden"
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
                                aria-label="View Allison Golden's LinkedIn profile (opens in a new tab)"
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
                                    </p>
                                </div>
                            </m.a>

                            {/* Git Hub */}
                            <m.a 
                                variants={containerItem}
                                className="contact-card"
                                href="https://github.com/AllisonG399"
                                aria-label="View Allison Golden's GitHub profile (opens in a new tab)"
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
                                    </p>
                                </div>
                            </m.a>

                            {/* Location */}
                            <m.a
                                variants={containerItem} 
                                className="contact-card"
                                href="https://www.google.com/maps/place/St+Robert,+MO/@37.8249831,-92.1443954,12z/data=!3m1!4b1!4m6!3m5!1s0x87dadd7b8de6051b:0xc662e12992dc3554!8m2!3d37.8280961!4d-92.1776664!16zL20vMHd6aG4?entry=ttu&g_ep=EgoyMDI2MDUyNi4wIKXMDSoASAFQAw%3D%3D"
                                aria-label="View St. Robert, Missouri on Google Maps (opens in a new tab)"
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
                                    </label>

                                    <div className="contact-input-container">

                                        <img
                                            src="/icons/ui/name-icon.png"
                                            alt=""
                                            aria-hidden="true"
                                            className="contact-input-icon"
                                        />

                                        <input
                                            id="contact-name"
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
                                    </label>

                                    <div className="contact-input-container">

                                        <img
                                            src="/icons/ui/envelope-icon.png"
                                            alt=""
                                            aria-hidden="true"
                                            className="contact-input-icon"
                                        />

                                        <input
                                            id="contact-email"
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
                                </label>

                                <div
                                    className="
                                        flex items-start
                                        rounded-2xl
                                        border border-border/20
                                        bg-highlight/5
                                        px-3 py-3
                                        transition-all duration-300
                                        focus-within:border-hover
                                        focus-within:bg-hover/5
                                        focus-within:shadow-lg
                                        focus-within:shadow-accent/10
                                    "
                                >

                                    <img
                                        src="/icons/ui/chat-icon.png"
                                        alt=""
                                        aria-hidden="true"
                                        className="contact-input-icon"
                                    />

                                    <textarea
                                        id="contact-message"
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