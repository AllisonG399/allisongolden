"use client";

export default function Contact() {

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
                                text-primaryText text-xs font-body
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
                                flex flex-row justify-start items-center
                                w-full p-2 rounded-lg
                                bg-surface border border-border/40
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
                            <button>

                                {/* Icon */}
                                <img
                                    src="/Icons/linkedin_link_sym.png"
                                    alt="LinkedIn Icon"
                                    className=" 
                                        w-6 h-6
                                    "
                                />

                                {/* LinkedIn URL */}
                                <div>

                                </div>
                            </button>

                            {/* Git Hub */}
                            <button>

                                {/* Icon */}
                                <img
                                    src="/Icons/github_link_sym.png"
                                    alt="GitHub Icon"
                                    className=" 
                                        w-6 h-6
                                    "
                                />

                                {/* Git Hub URL */}
                                <div>

                                </div>
                            </button>

                            {/* Location */}
                            <button>

                                {/* Icon */}
                                <img
                                    src="/Icons/location_link_sym.png"
                                    alt="Location Icon"
                                    className=" 
                                        w-6 h-6
                                    "
                                />

                                {/* Location */}
                                <div>

                                </div>
                            </button>
                        </div>

                    </div>

                    {/* Contact Vertical Divider */}
                    <div>

                    </div>

                    {/* Contact Form - Column 2 */}
                    <div>

                    </div>

                </div>
            </div>  
        </section>
    )
}