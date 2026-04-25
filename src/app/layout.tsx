import type { Metadata } from "next";
import "../styles/globals.css";
import { Caudex, Hind_Vadodara, Raleway } from "next/font/google";
import Navbar from "@/components/Navbar";
import MobileNavbar from "@/components/MobileNavbar";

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
  description: "Portfolio website for Allison Golden",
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
        <Navbar />
        <MobileNavbar />

        {children}

      </body>
    </html>
  );
}
