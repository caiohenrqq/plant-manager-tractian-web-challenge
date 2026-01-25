type MoreThanMachinesDictionary = {
    title: string;
    cta: string;
};

interface MoreThanMachinesProps {
    dictionary: MoreThanMachinesDictionary;
}

export const MoreThanMachines = ({ dictionary }: MoreThanMachinesProps) => {
    return (
        <section className="w-full bg-[url('/more-than-machines/more-than-machines.png')] bg-cover bg-right bg-no-repeat 2xl:min-h-[475px] 3xl:min-h-[525px] 4xl:min-h-[560px]">
            <div className="relative z-10 flex w-full max-w-full justify-center bg-blue-950/95 px-4 py-12 md:max-w-[50%] md:justify-end md:bg-blue-950/80 lg:px-12 lg:py-16 xl:px-0 xl:py-20 xl:pl-16 2xl:min-h-[475px] 2xl:items-center 2xl:pl-16 3xl:min-h-[525px] 3xl:pl-12 4xl:min-h-[560px]">
                <div className="flex w-full max-w-full flex-col items-center gap-8 md:max-w-[318px] md:items-start lg:max-w-full xl:max-w-[576px]">
                    <article className="relative z-20 flex w-full flex-col items-center gap-4 md:items-start">
                        <h2
                            className="text-center font-bold text-white text-title-lg md:text-left"
                            // biome-ignore lint/security/noDangerouslySetInnerHtml: <pixel-perfect reason>
                            dangerouslySetInnerHTML={{
                                __html: dictionary.title,
                            }}
                        />
                    </article>
                    <button
                        className="relative z-30 mx-auto w-full max-w-fit rounded-sm bg-blue-600 px-4 py-2 text-center text-body-md font-medium text-white transition duration-150 ease-in-out hover:bg-blue-900 active:bg-blue-950 disabled:cursor-not-allowed disabled:bg-slate-300 md:mx-0"
                        type="button"
                    >
                        {dictionary.cta}
                    </button>
                </div>
            </div>
        </section>
    );
};
