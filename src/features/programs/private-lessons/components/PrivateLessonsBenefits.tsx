interface Props {
    title: string
    benefits: string[]
    /** Imagen decorativa de la esquina; vacía = sin imagen. */
    image: string
    imageAlt: string
}

export function PrivateLessonsBenefits({ title, benefits, image, imageAlt }: Props) {
    return (
        <section className="p-6 md:px-12 md:py-24 bg-white" aria-labelledby="benefits-heading">
            <div className="relative bg-[#0A0A67] rounded-3xl p-6 md:p-8 text-white max-w-screen-lg mx-auto overflow-hidden">
                <div className="relative z-10 flex flex-col gap-4 md:w-[55%]">
                    <h2
                        id="benefits-heading"
                        className="font-bold text-white text-[20px] tracking-[-1px] uppercase mb-4"
                    >
                        {title}
                    </h2>
                    <ul className="space-y-2 text-white/90 text-[16px] md:text-[18px]">
                        {benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-2">
                                <div
                                    className="bg-primary text-secondary size-6 flex items-center justify-center font-bold shrink-0 rounded-full"
                                    aria-hidden="true"
                                >
                                    ✓
                                </div>
                                <span>{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                {image && <img
                    src={image}
                    alt={imageAlt}
                    aria-hidden={imageAlt ? undefined : true}
                    className="absolute right-0 bottom-[-40px] md:bottom-[-80px] w-1/2 md:w-[48%] h-full object-contain object-right-bottom pointer-events-none"
                />}
            </div>
        </section>
    )
}
