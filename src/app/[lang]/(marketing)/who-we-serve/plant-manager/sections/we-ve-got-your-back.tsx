import { BuiltForWholePlantIcon } from "@/components/icons/BuiltForWholePlantIcon/built-for-whole-plant-icon";
import { ExecutionReadyIcon } from "@/components/icons/ExecutionReadyIcon/execution-ready-icon";
import { WhiteGloveSupportIcon } from "@/components/icons/WhiteGloveSupportIcon/white-glove-support-icon";

export const WeVeGotYourBack = () => {
    const items = [
        {
            title: "Built for the whole plant",
            description:
                "Get everyone on the same page - no more silos or scattered systems. Our solutions help you track maintenance, reliability, and execution in one place so your team moves faster.",
            icon: (
                <BuiltForWholePlantIcon className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12" />
            ),
        },
        {
            title: "Execution-ready from day one",
            description:
                "Skip the lengthy training and slow ramp-up. With tools your team actually uses, you’ll see impact quickly - without needing extra headcount, expensive consultants, or complex rollouts.",
            icon: (
                <ExecutionReadyIcon className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12" />
            ),
        },
        {
            title: "White-glove support",
            description:
                "Our expert team works shoulder-to-shoulder with you, from install to scale-up. With hands-on support, we’re on site when it matters - helping you train teams, fine-tune setups, and hit your goals faster.",
            icon: (
                <WhiteGloveSupportIcon className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12" />
            ),
        },
    ];

    return (
        <section className="w-full bg-slate-100 px-4 py-12 lg:py-16">
            <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-8 lg:max-w-6xl lg:gap-12">
                <h2 className="font-bold! text-slate-700 text-title-md lg:text-center">
                    You run the plant. We’ve got your back.
                </h2>

                <div className="flex h-auto w-full text-slate-700 flex-col items-stretch gap-8 lg:flex-row lg:justify-between lg:gap-16">
                    {items.map((item) => {
                        return (
                            <div
                                key={item.title}
                                className="flex w-full flex-row items-start gap-4 lg:flex-col lg:items-center"
                            >
                                <figure className="flex items-center justify-center rounded-sm bg-white p-[14px] lg:h-24 lg:w-24 lg:p-0">
                                    {item.icon}
                                </figure>

                                <article className="flex w-full flex-col sm:gap-1 lg:items-center lg:gap-4">
                                    <h3 className="text-left font-bold! text-body-lg! lg:text-center lg:text-title-xs!">
                                        {item.title}
                                    </h3>

                                    <p className="text-left text-slate-500 text-body-md lg:text-center">
                                        {item.description}
                                    </p>
                                </article>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
