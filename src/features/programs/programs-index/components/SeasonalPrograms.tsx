import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Rich } from "#/features/site-blocks/rich";

const t = { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] };
const vp = { once: true, margin: "-80px" };

export interface SeasonalProgram {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    to: string;
    badge?: string;
    /** Texto del link al pie de la tarjeta. */
    linkLabel?: string;
}

interface Props {
    eyebrow: string;
    title: string;
    intro: string;
    programs: SeasonalProgram[];
}

export function SeasonalPrograms({ eyebrow, title, intro, programs }: Props) {
    return (
        <section className="bg-[#f5f5f5] p-6 md:px-12 md:py-24" aria-labelledby="seasonal-heading">
            <div className="max-w-screen-lg mx-auto space-y-12">
                <div className="space-y-4 max-w-2xl">
                    {eyebrow && <span className="inline-block rounded-full px-3 py-1 bg-secondary text-white font-bold text-[12px] tracking-[1.4px] uppercase">
                        {eyebrow}
                    </span>}
                    <h2
                        id="seasonal-heading"
                        className="font-bold text-secondary text-[36px] md:text-[56px] tracking-[-2.4px] uppercase leading-[1.05]"
                    >
                        <Rich text={title} />
                    </h2>
                    {intro && <p className="text-[#737373] text-[16px] md:text-[17px] leading-[28px]">
                        {intro}
                    </p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {programs.map((p, idx) => (
                        <motion.article
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={vp}
                            transition={{ ...t, delay: idx * 0.06 }}
                            className="bg-white rounded-3xl overflow-hidden group flex flex-col"
                        >
                            <Link to={p.to} className="block">
                                <figure className="m-0 relative overflow-hidden">
                                    <img
                                        src={p.image}
                                        alt={p.imageAlt}
                                        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                    {p.badge && (
                                        <span className="absolute top-3 left-3 bg-white text-secondary rounded-full px-2.5 py-1 text-[10px] tracking-[1.2px] uppercase font-bold">
                                            {p.badge}
                                        </span>
                                    )}
                                </figure>
                                <div className="p-6 flex flex-col gap-3 flex-1">
                                    <h3 className="font-bold text-secondary text-[22px] tracking-[-1px] uppercase">
                                        {p.title}
                                    </h3>
                                    <p className="text-[#737373] text-[14px] leading-[24px] flex-1">
                                        {p.description}
                                    </p>
                                    <span className="inline-flex items-center gap-2 font-bold text-secondary group-hover:text-primary text-[12px] tracking-[1.2px] uppercase pt-2 group-hover:gap-3 transition-all">
                                        {p.linkLabel ?? "Learn More"}
                                        <ArrowRight size={12} />
                                    </span>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
