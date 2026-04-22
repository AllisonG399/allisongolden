"use client";

export default function Navbar() {
  return (
    // Navigation bar - fixed at the top of the page, with a transparent background and hidden on small screens (visible on medium and larger screens).
    <nav className="fixed top-0 left-0 right-0 z-50 safe-top transition-all duration-500 hidden md:block bg-transparent">

        {/* Container for the navigation links, centered horizontally with padding on the sides. It uses flexbox to space the items evenly and align them vertically. */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center relative z-50">

            {/*Main Navigation Link - "Meet Allison" - styled with a larger font size, bold weight, and a custom font. It also has a hover effect that underlines the text with a transition.*/}
            <a className="relative group min-h-[48px] flex items-center">
                <span className="text-xl font-bold tracking-tight text-primaryText font-heading1">Meet Allison</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-hover transition-all duration-300 group-hover:w-full"></span>
            </a>

            {/*Set of Navigation Links - */}
            <div className="flex items-center gap-3">

                {/* Secondary Container - contains item spacing and styling for the navigation links. It has a rounded border and a semi-transparent background, with padding around the items. */}
                <div className="nav-container">
                
                    {/* Individual Navigation Link - "Home" - styled as a pill-shaped button with a semi-transparent background and a shadow. It has a hover effect that changes the background color and adds a shadow, with a transition for smoothness. */}
                    <a className="nav-pill nav-pill-active">
                        <div className="absolute inset-0 bg-highlight/5 rounded-full shadow-soft"></div>
                        <span className="relative z-10">Home</span>
                    </a>

                    {/* Individual Navigation Link - "Expertise" - styled similarly to the "Home" link, but without the shadow and with a different hover effect that changes the text color. */}
                    <a className="nav-pill nav-pill-inactive">
                        <span className="relative z-10">Expertise</span>
                    </a>

                    {/* Individual Navigation Link - "Education" - styled similarly to the "Expertise" link, with the same hover effect. */}
                    <a className="nav-pill nav-pill-inactive">
                        <span className="relative z-10">Education</span>
                    </a>

                    {/* Individual Navigation Link - "Projects" - styled similarly to the "Expertise" link, with the same hover effect. */}
                    <a className="nav-pill nav-pill-inactive">
                        <span className="relative z-10">Projects</span>
                    </a>

                    {/* Individual Navigation Link - "Resume" - styled similarly to the "Expertise" link, with the same hover effect. */}
                    <a className="nav-pill nav-pill-inactive">
                        <span className="relative z-10">Resume</span>
                    </a>
                </div>

                {/* Call-to-Action Button - "Contact" - styled as a pill-shaped button with a semi-transparent background and a shadow. It has a hover effect that changes the background color, adds a shadow, and slightly scales the button up, with a transition for smoothness. */}
                <a className="group relative ml-1 inline-flex h-11 items-center justify-center overflow-hidden rounded-full px-6 text-sm font-heading1 text-surface font-bold transform transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:shadow-lg hover:text-primaryText" tabIndex={0}>
                    <span className="absolute inset-0 bg-highlight rounded-full transition-all duration-300 group-hover:bg-hover/40"></span>
                    <span className="shimmer"></span>
                    <span className="relative z-10">Contact</span>
                </a>
            </div>
        </div>
    </nav>
    
  );
}