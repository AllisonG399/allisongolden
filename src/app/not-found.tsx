import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import GrowingPlant from "@/components/ui/GrowingPlant";

/* Plain <a> links on purpose: a full page load lets the navbar's section
   tracker start fresh on the home page. */
/* eslint-disable @next/next/no-html-link-for-pages */

export const metadata: Metadata = {
    // Next.js adds a noindex robots tag to 404 pages automatically
    title: "Page Not Found | Allison Golden",
};

export default function NotFound() {
    return (

        // 404 Section
        <section
            aria-labelledby="not-found-heading"
            className="
                flex justify-center
                px-4 pt-[130px] pb-10 min-h-[80vh]
                md:pt-[150px]
            "
        >
            <div
                className="
                    flex flex-col-reverse items-center gap-10 w-full max-w-5xl
                    md:flex-row md:justify-between md:gap-16
                "
            >

                {/* Text Column */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left md:max-w-md">

                    {/* Header Divider */}
                    <div className="flex flex-row items-center">
                        <div className="h-0.5 w-10 bg-accent/50 rounded-full" aria-hidden="true" />
                        <p className="section-subheader">
                            Error 404
                        </p>
                    </div>

                    {/* Header */}
                    <h1 id="not-found-heading" className="section-header">
                        This page hasn&apos;t sprouted yet.
                    </h1>

                    {/* Description */}
                    <p className="mt-4 body-text">
                        The link may be broken, or the page may have moved.
                        While you&apos;re here, give the little guy some water,
                        or head back to familiar ground.
                    </p>

                    {/* Links */}
                    <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                        <a href="/" className="link-button link-button-primary">
                            <FontAwesomeIcon icon={faHouse} className="link-button-icon" aria-hidden="true" />
                            Back to Home
                        </a>

                        <a href="/#projects" className="link-button link-button-secondary">
                            View Projects
                        </a>

                        <a href="/#contact" className="link-button link-button-secondary">
                            Get in Touch
                        </a>
                    </div>
                </div>

                {/* Plant Column */}
                <GrowingPlant />
            </div>
        </section>
    );
}
