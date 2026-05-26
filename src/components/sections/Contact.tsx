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
                        <div>

                            {/* Contact Symbol */}
                            <div>

                            </div>

                            {/* Contact Header */}
                            <div>

                            </div>
                        </div>

                        {/* Horizontal Divider */}
                        <div>

                        </div>

                        {/* Get In Touch Text */}
                        <div>

                        </div>

                        {/* Contact Links */}
                        <div>

                            {/* Email */}
                            <button>

                                {/* Icon */}
                                <img
                                />

                                {/* Email Address */}
                                <div>

                                </div>
                            </button>

                            {/* LinkedIn */}
                            <button>

                                {/* Icon */}
                                <img
                                />

                                {/* LinkedIn URL */}
                                <div>

                                </div>
                            </button>

                            {/* Git Hub */}
                            <button>

                                {/* Icon */}
                                <img
                                />

                                {/* Git Hub URL */}
                                <div>

                                </div>
                            </button>

                            {/* Location */}
                            <button>

                                {/* Icon */}
                                <img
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