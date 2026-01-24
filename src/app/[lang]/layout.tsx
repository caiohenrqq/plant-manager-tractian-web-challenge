import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { Footer } from "@/components/footer/footer";
import { Navbar } from "@/components/Navbar/navbar";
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
    const localeLang = lang as Locale;

    return (
        <html lang={localeLang}>
            <head>
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body className={inter.className}>
                <Navbar />
                <main>{children}</main>
                <Footer lang={localeLang} />
            </body>
        </html>
    );
}
