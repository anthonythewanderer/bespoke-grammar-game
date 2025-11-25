import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import GameLayout from "@/components/layout/GameLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "French Tense Quest",
    description: "Master French tenses with interactive exercises",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <Providers>
                    <GameLayout>
                        {children}
                    </GameLayout>
                </Providers>
            </body>
        </html>
    );
}
