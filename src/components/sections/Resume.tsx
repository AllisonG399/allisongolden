"use client";

export default function Resume() {

    return (

        // Resume Section
        <section id="resume" className="flex flex-col md:items-center md:justify-center min-h-screen md:mt-16 mt-24 cursor-default">

            {/* Outer Container */}
            <div className="px-2 md:px-4 w-full max-w-6xl">

                {/* Rows Container */}
                <div className="relative flex flex-col items-center gap-10 w-full">

                    {/* Row 1 - Header */}
                    <div className="flex flex-col items-start w-full">

                        {/* Header Divider */}
                        <div className="flex flex-row items-center">
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full"/>
                            <span className="text-textMuted font-heading1 text-base md:text-lg lg:text-xl uppercase pl-4">
                                Credientials
                            </span>
                        </div>

                        {/* Header */}
                        <span className="text-primaryText font-heading2 text-4xl md:text-5xl lg:text-6xl font-bold mt-2">
                            Resume
                        </span>
                    </div>

                    {/* Resume Viewer */}
                    <div className="
                        w-full rounded-2xl border border-border/20 bg-surface
                        shadow-2xl shadow-accent/10
                        mb-8
                    ">

                        {/* Resume Viewer */}
                        <div
                            className="
                                w-full
                                rounded-2xl
                                overflow-hidden
                                border border-border/20
                                bg-surface
                                shadow-lg shadow-accent/10
                            "
                        >

                            {/* Viewer Toolbar */}
                            <div
                                className="
                                    flex gap-2 flex-row items-center justify-between
                                    px-4 py-3
                                    border-b border-border/20
                                    bg-hover/5
                                "
                            >

                                {/* File Name */}
                                <div className="flex items-center gap-2">

                                    {/* PDF Dot */}
                                    <div className="h-3 w-3 rounded-full bg-accent" />

                                    <span className="font-body text-primaryText text-sm md:text-base font-semibold">
                                        Golden_Allison_Resume.pdf
                                    </span>

                                </div>

                            

                                {/* Download */}
                                <a
                                    href="/resume.pdf"
                                    download="Golden_Allison_Resume.pdf"
                                    className="
                                        py-2 px-4
                                        rounded-2xl
                                        bg-highlight
                                        text-surface text-sm font-semibold font-heading1
                                        shadow-md shadow-accent/20
                                        hover:border hover:border-accent hover:bg-hover hover:scale-[1.02]
                                        transition-all duration-300 ease-in-out
                                    "
                                >
                                    Download
                                </a>


                            </div>

                            {/* PDF Viewer */}
                            <div className="h-[75vh] w-full overflow-hidden bg-[#2b2b31] p-4">

                                <object
                                    data="/resume.pdf#view=FitH"
                                    type="application/pdf"
                                    className="
                                        w-full h-full
                                        rounded-xl
                                        bg-white
                                    "
                                >

                                    {/* Fallback */}
                                    <div className="flex flex-col items-center justify-center h-full text-center p-6">
                                        <p className="text-primaryText mb-4 font-body text-sm 
                                                    md:text-base
                                            "
                                        >
                                            Unable to preview PDF in this browser.
                                        </p>

                                        <a
                                            href="/resume.pdf"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                                                py-2 px-4
                                                rounded-2xl
                                                bg-highlight
                                                text-surface
                                                font-semibold
                                            "
                                        >
                                            Open Resume
                                        </a>
                                    </div>

                                </object>

                            </div>
                        </div>

                    </div>
                    

                </div>
            </div>
        </section>
    )
}