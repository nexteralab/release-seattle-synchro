import { Link } from "@tanstack/react-router";
import { paragraphs, Rich } from "#/features/site-blocks/rich";

interface Props {
    title: string
    /** Botón a la derecha del título; sin texto = oculto. */
    button: { label: string; href: string }
    /** Párrafos separados por una línea en blanco. */
    text: string
}

export function PrivateLessonsOverview({ title, button, text }: Props) {
    return (
        <section className="p-6 md:px-12 md:py-24 bg-white" aria-labelledby="private-lessons-heading">
            <div className="max-w-screen-lg mx-auto space-y-6">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <h1
                        id="private-lessons-heading"
                        className="font-bold text-secondary text-[48px] tracking-[-2.4px] uppercase"
                    >
                        <Rich text={title} />
                    </h1>
                    {button.label && (
                        <Link
                            to={button.href}
                            className="bg-secondary text-primary rounded-full px-10 py-4 font-bold text-[14px] tracking-[1.4px] uppercase hover:bg-secondary hover:text-white transition-colors"
                        >
                            {button.label}
                        </Link>
                    )}
                </div>
                {paragraphs(text).map((p, i) => (
                    <p key={i} className="text-[#171717] text-[16px] md:text-[18px] leading-[26px]">
                        {p}
                    </p>
                ))}
            </div>
        </section>
    )
}
