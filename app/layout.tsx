import { AuthProvider } from "@/context/AuthContext";
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Mini Eventify | Discover & Book Events",
    template: "%s | Mini Eventify",
  },
  description:
    "Mini Eventify helps you discover, explore, and book events like conferences, meetups, and workshops.",
  keywords: [
    "events",
    "event booking",
    "conferences",
    "meetups",
    "workshops",
    "Mini Eventify",
  ],
  authors: [{ name: "Mini Eventify" }],
  metadataBase: new URL("http://localhost:3000"),

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Mini Eventify",
    description: "Discover and book amazing events",
    url: "http://localhost:3000",
    siteName: "Mini Eventify",
    images: [
      {
        url: "/event-placeholder.jpg",
        width: 1200,
        height: 630,
        alt: "Mini Eventify Events",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Mini Eventify",
    description: "Discover and book amazing events",
    images: ["/event-placeholder.jpg"],
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <AuthProvider>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">{children}</main>
        <Footer />
      </body>
      </AuthProvider>
    </html>
  );
}



// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body>
//         <AuthProvider>
//           {children}
//         </AuthProvider>
//       </body>
//     </html>
//   );
// }
