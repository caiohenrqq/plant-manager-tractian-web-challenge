import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "@/styles/globals.css";
import { Footer } from "@/components/footer/footer";
import { Navbar } from "@/components/Navbar/navbar";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const interTight = Inter_Tight({
    subsets: ["latin"],
    variable: "--font-inter-tight",
});

export const metadata: Metadata = {
    title: "For the Plant Manager Who Wants to Lead with Confidence",
    description:
        "Make smarter decisions, faster. Tractian gives you clarity, control, and confidence - so you can lead the plant and prove the ROI. Get a Demo.",
    icons: {
        icon: "/favicon.svg",
    },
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
    const dictionary = await getDictionary(localeLang);

    return (
        <html
            lang={localeLang}
            className={`${inter.variable} ${interTight.variable}`}
        >
            <head>
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
            </head>
            <body className={inter.className}>
                <Navbar dictionary={dictionary.plantManager.navbar} />
                <main>{children}</main>
                <Footer lang={localeLang} />
            </body>
        </html>
    );
}
