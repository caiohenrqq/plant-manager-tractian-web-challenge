import Link from "next/link";
import "@/styles/globals.css";

export default function NotFound() {
    return (
        <html lang="pt-BR">
            <body>
                <main className="flex min-h-screen min-w-full flex-col items-center justify-center bg-gradient-to-r from-[#172554] to-[#1E3A8A] px-4">
                    <div className="flex max-w-6xl flex-col items-center gap-x-20 gap-y-10 lg:flex-row">
                        <picture className="hidden lg:block">
                            <img
                                alt="Smart Trac sensor de vibração"
                                fetchPriority="high"
                                loading="eager"
                                width={350}
                                height={500}
                                decoding="async"
                                className="object-contain"
                                src="https://imgix.tractian.com/website/pages/404/smart-ultra.png?auto=format%2Ccompress&cs=origin&fit=max&q=75&w=750"
                                srcSet="https://imgix.tractian.com/website/pages/404/smart-ultra.png?auto=format%2Ccompress&cs=origin&fit=max&q=75&w=384 1x, https://imgix.tractian.com/website/pages/404/smart-ultra.png?auto=format%2Ccompress&cs=origin&fit=max&q=75&w=750 2x"
                            />
                        </picture>

                        <picture className="lg:hidden">
                            <img
                                alt="Smart Trac sensor de vibração"
                                fetchPriority="high"
                                loading="eager"
                                width={150}
                                height={193}
                                decoding="async"
                                className="object-contain"
                                src="https://imgix.tractian.com/website/pages/404/smart-trac-sensor-de-vibracao-mobile.png?auto=format%2Ccompress&cs=origin&fit=max&q=75&w=384"
                                srcSet="https://imgix.tractian.com/website/pages/404/smart-trac-sensor-de-vibracao-mobile.png?auto=format%2Ccompress&cs=origin&fit=max&q=75&w=256 1x, https://imgix.tractian.com/website/pages/404/smart-trac-sensor-de-vibracao-mobile.png?auto=format%2Ccompress&cs=origin&fit=max&q=75&w=384 2x"
                            />
                        </picture>

                        <section className="max-w-md text-center text-slate-50 lg:text-left">
                            <h1 className="font-semibold leading-[72px] text-[72px] lg:text-[160px] lg:leading-[160px]">
                                404...
                            </h1>

                            <p className="mb-4">
                                Nossos sensores detectaram um downtime
                                inesperado na página acessada.
                            </p>

                            <p className="mb-8 lg:mb-10">
                                Não se preocupe, estamos trabalhando nisso.
                            </p>

                            <Link
                                className="mx-auto w-full max-w-fit rounded-sm bg-blue-600 px-4 py-2 text-center text-body-md font-medium text-white transition duration-150 ease-in-out hover:bg-blue-900 active:bg-blue-950 disabled:cursor-not-allowed disabled:bg-slate-300 lg:mx-0"
                                href="/"
                            >
                                Voltar à página inicial
                            </Link>
                        </section>
                    </div>
                </main>
            </body>
        </html>
    );
}
