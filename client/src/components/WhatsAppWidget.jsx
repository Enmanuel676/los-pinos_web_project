import { useEffect, useRef, useState } from "react";
import { LiquidGlass } from "./LiquidGlass";

const contacts = [
    { name: "Cuba", phone: "+53 5095 5934", number: "5350955934" },
    { name: "Estados Unidos", phone: "+1 (813) 378-0196", number: "18133780196" },
];

export default function WhatsAppWidget() {
    const [open, setOpen] = useState(false);
    const widget = useRef(null);
    const button = useRef(null);

    useEffect(() => {
        if (!open) return;
        function outside(event) {
            if (!widget.current.contains(event.target)) setOpen(false);
        }
        function escape(event) {
            if (event.key === "Escape") {
                setOpen(false);
                button.current.focus();
            }
        }
        document.addEventListener("click", outside);
        document.addEventListener("keydown", escape);
        return () => {
            document.removeEventListener("click", outside);
            document.removeEventListener("keydown", escape);
        };
    }, [open]);

    return (
        <div ref={widget} className={`wa-widget ${open ? "is-open" : ""}`}>
            <LiquidGlass
                className="wa-widget__panel"
                id="wa-panel"
                aria-hidden={!open}
                inert={!open}
                tone="dark"
                tint={0.65}
                blur={12}
                distortion={25}
                radius={22}
            >
                <span className="wa-widget__title">¿Hablamos?</span>
                <p className="wa-widget__subtitle">Escríbenos por WhatsApp y te respondemos enseguida.</p>
                {contacts.map(({ name, phone, number }) => (
                    <a key={number} className="wa-widget__contact" href={`https://wa.me/${number}`} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                        <span className="wa-widget__avatar"><i className="bx bxl-whatsapp" aria-hidden="true" /></span>
                        <span className="wa-widget__info">
                            <span className="wa-widget__name">{name}</span>
                            <span className="wa-widget__phone">{phone}</span>
                        </span>
                        <i className="bx bx-chevron-right wa-widget__arrow" aria-hidden="true" />
                    </a>
                ))}
            </LiquidGlass>
            <button ref={button} className="wa-widget__btn" type="button" aria-expanded={open} aria-controls="wa-panel" aria-label="Contactar por WhatsApp" onClick={() => setOpen(!open)}>
                <span className="wa-widget__pulse" />
                <i className="bx bxl-whatsapp wa-widget__icon wa-widget__icon--wa" aria-hidden="true" />
                <i className="bx bx-x wa-widget__icon wa-widget__icon--close" aria-hidden="true" />
            </button>
        </div>
    );
}
