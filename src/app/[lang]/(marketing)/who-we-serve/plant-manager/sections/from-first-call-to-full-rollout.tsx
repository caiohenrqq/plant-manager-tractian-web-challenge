export const FromFirstCallToFullRollout = () => {
    const steps = [
        {
            number: 1,
            title: "We’ll get to know your plant",
            description:
                "Schedule a quick call so we can understand your processes, challenges, and team structure. We’ll walk you through how Tractian fits into your day-to-day and highlight where you’ll see the fastest wins and ROI.",
        },
        {
            number: 2,
            title: "We’ll deliver a tailored demo",
            description:
                "Bring in your key stakeholders for a hands-on demo aligned with your priorities. We’ll share relevant use cases from similar operations and show exactly how your team can benefit.",
        },
        {
            number: 3,
            title: "We’ll build a business case and ROI analysis",
            description:
                "We’ll outline ROI projections and cost justification based on your goals. Meanwhile, our engineers will ensure seamless connectivity, security, and integration with your current systems.",
        },
        {
            number: 4,
            title: "We’ll deploy, train, and go live",
            description:
                "Our engineers will roll out Tractian to your team with white-glove support, field training, and no disruption to operations. From day one, you’ll start tracking value and scaling adoption without friction.",
        },
    ];

    return (
        <section className="bg-slate-100 px-4 py-12 lg:py-16">
            <div className="mx-auto flex w-full max-w-2xl flex-col items-start gap-8 lg:max-w-6xl lg:items-center lg:gap-12">
                <h2 className="text-left font-bold! text-slate-700 text-title-md lg:mb-4 lg:text-center">
                    From first call to full rollout - we’ve got you covered
                </h2>

                <div className="flex w-full flex-col gap-8 lg:flex-row lg:justify-between lg:gap-12 xl:gap-16 text-slate-700">
                    {steps.map((step) => (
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
