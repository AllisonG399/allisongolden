"use client";

export default function Navbar() {
  return (
    // Navigation bar - fixed at the top of the page, with a transparent background and hidden on small screens (visible on medium and larger screens).
    <nav className="fixed top-0 left-0 right-0 z-50 safe-top transition-all duration-500 hidden md:block bg-transparent">

        {/* Container for the navigation links, centered horizontally with padding on the sides. It uses flexbox to space the items evenly and align them vertically. */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center relative z-50">

            {/*Main Navigation Link - "Meet Allison" - styled with a larger font size, bold weight, and a custom font. It also has a hover effect that underlines the text with a transition.*/}
            <a className="relative group min-h-[48px] flex items-center">
                <span className="text-xl font-bold tracking-tight text-charcoal font-[Raleway]">Meet Allison</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-charcoal transition-all duration-300 group-hover:w-full"></span>
            </a>

            {/*Set of Navigation Links - */}
            <div className="flex items-center gap-3">

                {/* Secondary Container - contains item spacing and styling for the navigation links. It has a rounded border and a semi-transparent background, with padding around the items. */}
                <div className="relative flex h-11 items-center gap-1 rounded-full border border-border/60 bg-surface/60 p-1.5">
                
                    {/* Individual Navigation Link - "Expertise" - styled as a pill-shaped button with a semi-transparent background and a shadow. It has a hover effect that changes the background color and adds a shadow, with a transition for smoothness. */}
                    <a className="relative inline-flex h-8 items-center justify-center rounded-full px-4 text-sm font-medium transition-all duration-300 text-charcoal">
                        <div className="absolute inset-0 bg-black/5 rounded-full shadow-soft"></div>
                        <span className="relative z-10">Expertise</span>
                    </a>

                    {/* Individual Navigation Link - "Projects" - styled similarly to the "Expertise" link, but without the shadow and with a different hover effect that changes the text color. */}
                    <a className="relative inline-flex h-8 items-center justify-center rounded-full px-4 text-sm font-medium transition-all duration-300 text-muted hover:text-charcoal">
                        <span className="relative z-10">Projects</span>
                    </a>

                    {/* Individual Navigation Link - "Contact" - styled similarly to the "Projects" link, with the same hover effect. */}
                    <a className="relative inline-flex h-8 items-center justify-center rounded-full px-4 text-sm font-medium transition-all duration-300 text-muted hover:text-charcoal">
                        <span className="relative z-10">Contact</span>
                    </a>

                    {/* Individual Navigation Link - "Resume" - styled similarly to the "Projects" and "Contact" links, with the same hover effect. */}
                    <a className="relative inline-flex h-8 items-center justify-center rounded-full px-4 text-sm font-medium transition-all duration-300 text-muted hover:text-charcoal">
                        <span className="relative z-10">Resume</span>
                    </a>

                </div>
            </div>

        </div>

    </nav>
  );
}