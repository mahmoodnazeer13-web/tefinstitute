import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TEF Institute | Learn Today. Lead Tomorrow.",
  description: "Academic education, professional skills, spoken English, boxing and fitness at TEF Institute, Johar Town, Lahore.",
  metadataBase: new URL("https://tef-institute.vercel.app"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
