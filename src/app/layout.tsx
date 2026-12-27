import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const MadaniArabicDEMO = localFont({
  src: [
    {
      path: "../../public/fonts/MadaniArabicDEMO-Thin.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/MadaniArabicDEMO-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/MadaniArabicDEMO-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/MadaniArabicDEMO-Black.otf",
      weight: "800",
      style: "normal",
    },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Birthday",
  description: "birthday celebration",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${MadaniArabicDEMO.className} antialiased h-[100vh] w-full p-0 m-0`}
      >
        {modal}
        {children}
      </body>
    </html>
  );
}
