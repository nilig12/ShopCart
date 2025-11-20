
import type { Metadata } from "next";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClerkProvider } from '@clerk/nextjs'

export const metadata: Metadata = {
  title: {
    template: "ShopCart the online store",
    default: "ShopCart online Store",
  },
  description: "ShopCart online store, Your one stop shop for your needs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">  
      <body>
        <ClerkProvider>
          <div className="flex flex-col min-h-screen">
        <Header />
      <main className="flex-1" >{children}</main>
        <Footer />
        </div>
        </ClerkProvider>
      </body>
    </html>
  );
}
