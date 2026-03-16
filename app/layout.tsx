import type { Metadata } from "next";
import {Poppins} from "next/font/google";
import "./globals.css";

const font =Poppins({
  subsets: ['latin'],
  weight: ['400', '700', '900'],

})

export const metadata: Metadata = {
  title: "Quiosco Next.js con App Router y Prisma",
  description: "Quiosco Next.js con App Router y Prisma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${font.className} bg-gray-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
