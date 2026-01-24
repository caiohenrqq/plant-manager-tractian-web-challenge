import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/Navbar/navbar";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "For the Plant Manager Who Wants to Lead with Confidence",
    description:
        "Optimize your plant operations with Tractian's cutting-edge solutions designed for plant managers.",
};

interface RootLayoutProps {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}

export default async function RootLayout({
    children,
    params,
}: RootLayoutProps) {
    const { lang } = await params;
    const dict = await getDictionary(lang as Locale);

    return (
        <html lang={lang}>
            <head>
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body className={inter.className}>
                <Navbar dict={dict} />
                <main>{children}</main>
            </body>
        </html>
    );
}
