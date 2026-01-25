type FromFirstCallStep = {
    number: number;
    title: string;
    description: string;
};

type FromFirstCallDictionary = {
    label: string;
    title: string;
    steps: FromFirstCallStep[];
};

interface FromFirstCallToFullRolloutProps {
    dictionary: FromFirstCallDictionary;
}

export const FromFirstCallToFullRollout = ({
    dictionary,
}: FromFirstCallToFullRolloutProps) => {
    return (
        <section className="bg-slate-100 px-4 py-12 lg:py-16">
            <div className="mx-auto flex w-full max-w-2xl flex-col items-start gap-8 lg:max-w-6xl lg:items-center lg:gap-12">
                <div className="flex w-full flex-col items-start gap-3 lg:items-center">
                    <p className="text-body-md uppercase text-blue-600">
                        {dictionary.label}
                    </p>
                    <h2 className="text-left font-bold! text-slate-700 text-title-md lg:mb-4 lg:text-center">
                        {dictionary.title}
                    </h2>
                </div>

                <div className="flex w-full flex-col gap-8 lg:flex-row lg:justify-between lg:gap-12 xl:gap-16 text-slate-700">
                    {dictionary.steps.map((step) => (
                        <div
                            key={step.number}
                            className="flex h-full w-full flex-col gap-4"
                        >
                            <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-blue-600 text-white text-body-xl lg:h-8 lg:w-8">
                                {step.number}
                            </span>
                            <article className="flex w-full flex-col gap-1 lg:gap-4">
                                <h3 className="font-bold text-title-xs">
                                    {step.title}
                                </h3>
                                <p className="text-slate-500 text-body-md">
                                    {step.description}
                                </p>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
