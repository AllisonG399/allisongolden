import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@/styles/globals.css";
import { Caudex, Hind_Vadodara, Raleway } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import MobileNavbar from "@/components/layout/MobileNavbar";
import Footer from "@/components/layout/Footer";
import Background from "@/components/background/Background";
import ScrollToTop from "@/components/layout/ScrollToTop";
import MotionProvider from "@/components/layout/MotionProvider";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;

// Fonts
const caudex = Caudex({
  variable: "--font-caudex",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const hindVadodara = Hind_Vadodara({
  variable: "--font-hind-vadodara",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});


// Website metadata
export const metadata: Metadata = {
  title: "Allison Golden",
  description: "Allison Golden, software developer building Android, desktop and web apps with Kotlin, Java, React and Next.js",
  icons: {
     icon: [
      { url: "/favicons/favicon_32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicons/favicon_16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicons/favicon_96x96.png", sizes: "96x96", type: "image/png" },
    ],
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${caudex.variable} ${hindVadodara.variable} ${raleway.variable} h-full antialiased`}>
      
      <body className="min-h-screen bg-background antialiased overflow-x-hidden w-full relative flex flex-col">

        <MotionProvider>
          <Background />

          <div className="relative z-10 flex-1">

            <Navbar />
            <MobileNavbar />

            <main className="flex-1">
              <ScrollToTop />
              {children}
            </main>

            <Footer />
          </div>
        </MotionProvider>

        <Analytics />

      </body>
    </html>
  );
}
