import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { isPreview } from "#/features/site-blocks/preview";
import { Rich } from "#/features/site-blocks/rich";
import { announcementApplies, dismissKey, type SavedAnnouncement } from "#/lib/announcement";
import { cn } from "#/lib/utils";

// Aviso emergente del sitio público. Se edita en Admin › Pop-up (config['announcement']).

/** Vista previa del admin: el borrador llega por localStorage + BroadcastChannel (como preview.ts). */
export const ANNOUNCEMENT_PREVIEW_PARAM = "cms-announcement";
const DRAFT_KEY = "cms-announcement-draft";
const CHANNEL = "cms-announcement";

export function publishAnnouncementDraft(a: SavedAnnouncement) {
    try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(a));
        new BroadcastChannel(CHANNEL).postMessage("draft");
    } catch {
        // sin localStorage: la vista previa no se actualiza
    }
}

const readDraft = () => {
    try {
        return JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null") as SavedAnnouncement | null;
    } catch {
        return null;
    }
};

const localToday = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

/** ¿El visitante ya lo cerró / ya lo vio en esta visita? */
function seen(a: SavedAnnouncement) {
    if (a.frequency === "once") return localStorage.getItem(dismissKey(a.version)) === "1";
    if (a.frequency === "session") return sessionStorage.getItem(dismissKey(a.version)) === "1";
    return false;
}

export function AnnouncementModal({ saved }: { saved: SavedAnnouncement }) {
    const { pathname } = useLocation();
    const [draft, setDraft] = useState<SavedAnnouncement | null>(null);
    const [open, setOpen] = useState(false);
    const shown = useRef(false); // una vez por carga de página
    const preview = typeof window !== "undefined" && new URLSearchParams(window.location.search).has(ANNOUNCEMENT_PREVIEW_PARAM);
    const a = draft ?? saved;

    // Vista previa del admin: abierto siempre, con el borrador.
    useEffect(() => {
        if (!preview) return;
        const read = () => {
            setDraft(readDraft());
            setOpen(true);
        };
        read();
        const ch = new BroadcastChannel(CHANNEL);
        ch.onmessage = read;
        return () => ch.close();
    }, [preview]);

    // Sitio público: según páginas, fechas, frecuencia y retraso.
    useEffect(() => {
        if (preview || isPreview() || shown.current || open) return;
        if (!announcementApplies(saved, pathname, localToday()) || seen(saved)) return;
        const t = window.setTimeout(() => {
            shown.current = true;
            setOpen(true);
            if (saved.frequency === "session") sessionStorage.setItem(dismissKey(saved.version), "1");
        }, saved.delay * 1000);
        return () => window.clearTimeout(t);
    }, [pathname, saved, preview, open]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
        document.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    function dismiss() {
        if (!preview && a.frequency === "once") localStorage.setItem(dismissKey(a.version), "1");
        setOpen(false);
    }

    const hasImage = !!a.image.src;
    const btn = "inline-flex items-center gap-2 bg-primary text-white rounded-full px-7 py-3 font-bold text-[13px] tracking-[1.4px] uppercase hover:bg-primary/90 transition-colors";
    const external = /^https?:/i.test(a.button.href);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="announcement-title"
                    className="fixed inset-0 z-[60] flex items-end md:items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <button type="button" aria-label="Close announcement" onClick={dismiss} className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-default" />

                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.96 }}
                        transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
                        className={cn(
                            "relative z-10 mx-3 mb-3 md:mb-0 md:mx-6 bg-white overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.25)]",
                            hasImage ? "w-[min(100%,920px)]" : "w-[min(100%,560px)]",
                        )}
                    >
                        <button
                            type="button"
                            aria-label="Close"
                            onClick={dismiss}
                            className="absolute top-4 right-4 z-10 size-9 inline-flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-secondary border border-black/10 transition-colors"
                        >
                            <X size={16} strokeWidth={2} />
                        </button>

                        <div className={cn("grid grid-cols-1", hasImage && "md:grid-cols-2")}>
                            {hasImage && (
                                <figure className={cn("m-0 relative bg-secondary aspect-[4/3] md:aspect-auto md:min-h-[340px]", a.imageSide === "right" && "md:order-2")}>
                                    <img src={a.image.src} alt={a.image.alt} className="absolute inset-0 w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/10" />
                                </figure>
                            )}

                            <div className="p-7 md:p-10 flex flex-col gap-5 justify-center">
                                {a.eyebrow && (
                                    <div className={cn("inline-block self-start rounded-full px-3 py-1", a.badge === "navy" ? "bg-secondary" : "bg-[#63ac23]")}>
                                        <span className="font-bold text-white text-[12px] tracking-[1.4px] uppercase">{a.eyebrow}</span>
                                    </div>
                                )}

                                <h2 id="announcement-title" className="font-bold text-secondary text-[32px] md:text-[44px] tracking-[-1.8px] uppercase leading-[1.05] pr-8">
                                    <Rich text={a.title} />
                                </h2>

                                {a.text && <p className="text-[#737373] text-[15px] md:text-[16px] leading-[26px] whitespace-pre-line">{a.text}</p>}

                                {(a.button.label || a.dismissLabel) && (
                                    <div className="flex flex-wrap gap-3 pt-1">
                                        {a.button.label &&
                                            (external ? (
                                                <a href={a.button.href} target="_blank" rel="noopener" onClick={dismiss} className={btn}>
                                                    {a.button.label} <ArrowRight size={14} />
                                                </a>
                                            ) : (
                                                <Link to={a.button.href} onClick={dismiss} className={btn}>
                                                    {a.button.label} <ArrowRight size={14} />
                                                </Link>
                                            ))}
                                        {a.dismissLabel && (
                                            <button
                                                type="button"
                                                onClick={dismiss}
                                                className="inline-flex items-center px-5 py-3 font-bold text-[13px] tracking-[1.4px] uppercase text-[#737373] hover:text-secondary transition-colors"
                                            >
                                                {a.dismissLabel}
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
