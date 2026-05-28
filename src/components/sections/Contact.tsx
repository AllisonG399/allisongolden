"use client";
import React, { useState  } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
        honeypot: "", // Honey Pot
    });

    const [isSending, setIsSending] = useState(false);

    const isFormValid =
        formData.name.trim() &&
        formData.email.trim() &&
        formData.message.trim()
    ;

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

        // Checking HoneyPot
        if (formData.honeypot) {
            return;
        }

        // Verifying the form is filled out and valid
        const isValidEmail = (email: string) => {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        };

        const isFormValid =
            formData.name.trim().length > 0 &&
            formData.email.trim().length > 0 &&
            formData.message.trim().length > 0 &&
            isValidEmail(formData.email) &&
            formData.message.trim().length <= 1000
        ;

        if (!isFormValid) {
            alert("Please enter a valid name, email, and message (max 1000 characters).");
            return;
        }

        // Rate Limiter
        const COOLDOWN = 10000; // 10 seconds

        if (lastSentTime && Date.now() - lastSentTime < COOLDOWN) {
            alert("Please wait a few seconds before sending another message.");
            return;
        }

        setIsSending(true);

        try {
            await emailjs.send(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                },
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
            );

            setLastSentTime(Date.now());

            alert("Message sent!");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
                honeypot: "",
            });

        } catch (error) {
            console.error(error);
            alert("Failed to send message.");
        } finally {
            setIsSending(false);
        }
    };


    return (

        // Contact Section
        <section id="contact" 
            className="
                flex flex-col 
                min-h-screen mt-24
                md:items-center md:justify-center md:mt-16
                cursor-default
            "
        >

            {/* Outer Container */}
            <div className="px-2 md:px-4 w-full max-w-6xl">

                {/* Contact Card */}
                <div className="
                    w-full px-2 py-2 
                    bg-surface rounded-2xl 
                    border border-border/30
                    shadow-2xl shadow-hover/60
                    "
                >

                    {/* Contact Info & Links - Column 1 */}
                    <div>

                        {/* Contact Header */}
                        <div className="
                            p-3
                            flex flex-row
                            "
                        >

                            {/* Contact Symbol */}
                            <div className="shrink-0">
                                <img
                                    src="/Icons/contact_sym.png"
                                    alt="Contact Symbol"
                                    className="w-12 h-12
                                        "
                                />
                            </div>

                            {/* Contact Header */}
                            <div className="
                                ms-4
                                "
                            >

                                <span className="
                                    text-primaryText text-3xl font-heading2 font-bold
                                    md:text-4xl lg:text-5xl
                                    "
                                >
                                    Contact Me
                                </span>

                                <p className="
                                    mt-2
                                    text-textMuted text-sm font-body
                                    "
                                >
                                    Let's connect! I'm always open to discussing new opportunities,
                                    collaborating on exciting projects, or just having a chat.
                                </p>

                            </div>
                        </div>

                        {/* Horizontal Divider */}
                         <div
                            className={`
                                relative w-full h-[1.5px] md:h-[2.5px] overflow-hidden
                                transition-opacity duration-100
                                mt-4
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

                        </div>

                        {/* Get In Touch Text */}
                        <div className="mt-1 p-3 w-[85%]">

                            <span className="
                                text-primaryText text-base font-heading1 font-bold
                                "
                            >
                                Get in Touch
                            </span>

                            <p className="
                                mt-1
                                text-textMuted text-xs font-body
                                "
                            >
                                I'm currently seeking opportunities in software engineering and open to internships, full-time roles, and collaborative projects.
                            </p>

                        </div>

                        {/* Contact Links */}
                        <div className="
                            flex flex-col
                            gap-3 p-3 w-full
                            "
                        >

                            {/* Email */}
                            <button className="
                                contact-card
                                "
                            >

                                {/* Icon */}
                                <img
                                    src="/Icons/email_link_sym.png"
                                    alt="Email Icon"
                                    className=" 
                                        w-7 h-7
                                    "
                                />

                                {/* Email Address */}
                                <div className="
                                    flex flex-col items-start
                                    ms-4 w-full
                                    "
                                >
                                    <span className="
                                        text-primaryText text-xs font-heading1 font-bold
                                        "
                                    >
                                        Email
                                    </span>

                                    <span className="
                                        text-highlight text-xs font-body font-semibold
                                        "
                                    >
                                        adgolden301@gmail.com
                                    </span>

                                </div>
                            </button>

                            {/* LinkedIn */}
                            <button className="
                                contact-card
                                "
                            >

                                {/* Icon */}
                                <img
                                    src="/Icons/linkedin_link_sym.png"
                                    alt="LinkedIn Icon"
                                    className=" 
                                        w-7 h-7
                                    "
                                />

                                {/* LinkedIn URL */}
                                <div className="
                                    flex flex-col items-start
                                    ms-4 w-full
                                    "
                                >

                                    <span className="
                                        text-primaryText text-xs font-heading1 font-bold
                                        "
                                    >
                                        LinkedIn
                                    </span>

                                    <span className="
                                        text-highlight text-xs font-body font-semibold
                                        "
                                    >
                                        www.linkedin.com/in/allison-golden301
                                    </span>

                                </div>
                            </button>

                            {/* Git Hub */}
                            <button className="
                                contact-card
                                "
                            >

                                {/* Icon */}
                                <img
                                    src="/Icons/github_link_sym.png"
                                    alt="GitHub Icon"
                                    className=" 
                                        w-7 h-7
                                    "
                                />

                                {/* Git Hub URL */}
                                <div className="
                                    flex flex-col items-start
                                    ms-4 w-full
                                    "
                                >

                                    <span className="
                                        text-primaryText text-xs font-heading1 font-bold
                                        "
                                    >
                                        GitHub
                                    </span>

                                    <span className="
                                        text-highlight text-xs font-body font-semibold
                                        "
                                    >
                                        https://github.com/AllisonG399
                                    </span>
                                </div>
                            </button>

                            {/* Location */}
                            <button className="
                                contact-card
                                "
                            >

                                {/* Icon */}
                                <img
                                    src="/Icons/location_link_sym.png"
                                    alt="Location Icon"
                                    className=" 
                                        w-7 h-7
                                    "
                                />

                                {/* Location */}
                                <div className="
                                    flex flex-col items-start
                                    ms-4 w-full
                                    "
                                >

                                    <span className="
                                        text-primaryText text-xs font-heading1 font-bold
                                        "
                                    >
                                        Located
                                    </span>

                                    <span className="
                                        text-highlight text-xs font-body font-semibold
                                        "
                                    >
                                        Saint Robert, Missouri
                                    </span>

                                </div>
                            </button>
                        </div>

                    </div>

                    {/* Contact Vertical Divider */}
                    <div className="hidden md:block w-0.5 h-10 bg-accent/50 rounded-full" />

                    {/* Contact Form - Column 2 */}
                    <div
                        className="
                            w-full
                            rounded-2xl
                            border border-border/20
                            bg-surface
                            p-6 md:p-8
                        "
                    >

                        {/* Header */}
                        <div>
                            <h2
                                className="
                                    text-primaryText text-base font-heading1 font-bold
                                "
                            >
                                Send a Message
                            </h2>

                            <p
                                className="
                                    mt-1
                                    text-textMuted text-xs font-body
                                "
                            >
                                Fill out the form below and I’ll get back to you shortly.
                            </p>
                        </div>

                        {/* Form */}
                        <form
                            onSubmit={sendEmail}
                            className="mt-8 flex flex-col gap-6"
                        >

                            {/* Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                {/* Name */}
                                <div>
                                    <label className="contact-label">
                                        Name
                                    </label>

                                    <div className="contact-input-container">

                                        <img
                                            src="/Icons/person_sym.png"
                                            alt="Name Icon"
                                            className="contact-input-icon"
                                        />

                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your name"
                                            className="contact-input"
                                            required
                                            maxLength={100}
                                        />

                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="contact-label">
                                        Email
                                    </label>

                                    <div className="contact-input-container">

                                        <img
                                            src="/Icons/email_link_sym.png"
                                            alt="Email Icon"
                                            className="contact-input-icon"
                                        />

                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Your email"
                                            className="contact-input"
                                            required
                                            maxLength={255}
                                        />

                                    </div>
                                </div>

                            </div>

                            {/* Subject */}
                            <div>

                                <label className="contact-label">
                                    Subject
                                </label>

                                <div className="contact-input-container">

                                    <img
                                        src="/Icons/tag_sym.png"
                                        alt="Subject Icon"
                                        className="contact-input-icon"
                                    />

                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="Subject"
                                        className="contact-input"
                                        maxLength={150}
                                    />

                                </div>

                            </div>

                            {/* Message */}
                            <div>

                                <label className="contact-label">
                                    Message
                                </label>

                                <div
                                    className="
                                        flex items-start
                                        rounded-2xl
                                        border border-border/20
                                        bg-hover/5
                                        px-4 py-4
                                        transition-all duration-300
                                        focus-within:border-accent
                                        focus-within:shadow-lg
                                        focus-within:shadow-accent/10
                                    "
                                >

                                    <img
                                        src="/Icons/message_sym.png"
                                        alt="Message Icon"
                                        className="contact-input-icon mt-1"
                                    />

                                    <textarea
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
                                            font-body
                                            text-primaryText
                                            placeholder:text-textMuted
                                            ms-3
                                        "
                                        required
                                        maxLength={1000}
                                    />

                                </div>

                            </div>

                            {/* Honey Pot */}
                            <input
                                type="text"
                                name="honeypot"
                                value={formData.honeypot}
                                onChange={handleChange}
                                className="hidden"
                                tabIndex={-1}
                                autoComplete="off"
                            />

                            {/* Bottom Row */}
                            <div
                                className="
                                    flex flex-col gap-4
                                    md:flex-row md:items-center md:justify-between
                                "
                            >

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={isSending || !isFormValid}
                                    className="
                                        flex items-center justify-center gap-3
                                        py-4 px-6
                                        rounded-2xl
                                        bg-highlight
                                        text-surface
                                        font-heading1
                                        font-bold
                                        hover:scale-[1.02]
                                        hover:bg-hover
                                        transition-all duration-300
                                        shadow-lg shadow-accent/20
                                        disabled:opacity-50
                                        disabled:cursor-not-allowed
                                    "
                                >
                                    <img
                                        src="/Icons/send_sym.png"
                                        alt="Send"
                                        className="w-5 h-5"
                                    />

                                    {isSending ? "Sending..." : "Send Message"}
                                </button>

                    

                            </div>

                        </form>

                    </div>

                </div>
            </div>  
        </section>
    )
}