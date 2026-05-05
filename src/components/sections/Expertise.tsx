"use client";

export default function Expertise() {

    return (

        // Expertise Section
        <section id="expertise" className="flex flex-col md:items-center md:justify-center min-h-screen md:mt-16 mt-24">

            {/* Outer Container */}
            <div className="px-2 md:px-4 w-full max-w-6xl">

                {/* Rows Container */}
                <div className="flex flex-col items-center gap-10 w-full">

                    {/* Row 1 - Header */}
                    <div className="flex flex-col items-start w-full">

                        {/* Header Divider */}
                        <div className="flex flex-row items-center">
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full"/>
                            <span className="text-textMuted font-heading1 text-base md:text-lg lg:text-xl uppercase pl-4">Capabilities</span>
                        </div>

                        {/* Header */}
                        <span className="text-primaryText font-heading2 text-4xl md:text-5xl lg:text-6xl  font-bold mt-2">
                            Expertise
                        </span>
                    </div>

                    {/* Row 2 - At a Glance */}
                    <div className="w-full">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">

                            {/* Item 1 */}
                            <div className="at-a-glance-card">

                            </div>

                            {/* Item 2 */}
                            <div className="at-a-glance-card">

                            </div>

                            {/* Item 3 */}
                            <div className="at-a-glance-card">

                            </div>
                        </div>
                    </div>

                    {/* Row 3 - Core Stack */}
                    <div className="w-full bg-surface px-6 py-6 rounded-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                            {/* Item 1 */}
                            <div className="core-stack-card">
                                <span className="core-stack-title">Frontend</span>
                                <div className="core-stack-content">
                                    {/* tech pills here */}
                                </div>
                            </div>

                            {/* Item 2 */}
                            <div className="core-stack-card">
                                <span className="core-stack-title">Backend</span>
                                <div className="core-stack-content"></div>
                            </div>

                            {/* Item 3 */}
                            <div className="core-stack-card">
                                <span className="core-stack-title">Mobile</span>
                                <div className="core-stack-content"></div>
                            </div>

                            {/* Item 4 */}
                            <div className="core-stack-card">
                                <span className="core-stack-title">Database</span>
                                <div className="core-stack-content"></div>
                            </div>

                            {/* Item 5 */}
                            <div className="core-stack-card">
                                <span className="core-stack-title">DevOps</span>
                                <div className="core-stack-content"></div>
                            </div>

                            {/* Item 6 */}
                            <div className="core-stack-card">
                                <span className="core-stack-title">Tools</span>
                                <div className="core-stack-content"></div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}