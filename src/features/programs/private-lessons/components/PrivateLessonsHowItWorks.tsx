export interface PrivateLessonStep {
    title: string
    body: string
}

export function PrivateLessonsHowItWorks({ steps }: { steps: PrivateLessonStep[] }) {
    return (
        <section className="p-6 md:px-12 md:py-24 bg-[#f5f5f5]" aria-labelledby="how-it-works-heading">
            <div className="max-w-screen-lg mx-auto space-y-10">
                <ol className="grid gap-6 md:grid-cols-3">
                    {steps.map((step, i) => (
                        <li
                            key={i}
                            className="bg-white p-6 md:p-8 border border-black/[0.06] rounded-3xl flex flex-col gap-3"
                        >
                            <h3 className="font-bold text-secondary text-[18px] md:text-[20px] tracking-[-0.6px]">
                                {step.title}
                            </h3>
                            <p className="text-[#737373] text-[15px] leading-[24px]">{step.body}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
