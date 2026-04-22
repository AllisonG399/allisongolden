import type { Metadata } from "next";
import "../styles/globals.css";
import { Caudex, Hind_Vadodara, Raleway } from "next/font/google";
import Navbar from "@/components/Navbar";
import MobileNavbar from "@/components/MobileNavbar";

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


// Website metadata, including the title and description, which can be used by search engines and when sharing links to the site.
export const metadata: Metadata = {
  title: "Allison Golden",
  description: "Portfolio website for Allison Golden",
};

// Fonts


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${caudex.variable} ${hindVadodara.variable} ${raleway.variable} h-full antialiased`}>
      
      <body className="min-h-full flex flex-col">
        <Navbar />
        <MobileNavbar />

        {children}
      </body>
    </html>
  );
}
