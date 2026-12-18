import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { LiquidGlass } from "./liquid-glass_component/LiquidGlass";

const navigation = [
    { to: "/", label: "Inicio" },
    { to: "/offers", label: "Ofertas" },
    { to: "/gallery", label: "Galería" },
    { to: "/#contact", label: "Contacto" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setOpen(false);
    }, [location.key]);

    useEffect(() => {
        if (!open) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [open]);

    function renderLinks(mobile = false) {
        return navigation.map(({ to, label }) => (
            <Link key={to} to={to}
                className={[mobile ? "popup__option" : "", (location.pathname + location.hash === to || (!location.hash && to === location.pathname)) ? "active" : ""].join(" ")}
                onClick={() => setOpen(false)}>
                {label}
            </Link>
        ));
    }

    return (
        <>
            <LiquidGlass
                as="nav"
                className={`navbar${open ? " navbar__hidden" : ""}`}
                aria-label="Navegación principal"
                inert={open}
                tone="dark"
                tint={0.22}
                blur={8}
                distortion={0}
                radius={50}
                style={{ position: "sticky" }}
            >
                <div className="navbar-logo-desktop"><Logo /></div>
                <Link
                    to="/"
                    className="navbar-logo-mobile"
                    aria-label="Los Pinos, ir a Inicio"
                    onClick={() => {
                        if (location.pathname === "/" && !location.hash) window.scrollTo(0, 0);
                    }}
                >
                    <Logo />
                </Link>
                <div className="nav-links">{renderLinks()}</div>
                <button type="button" className="menu-toggle" aria-label="Abrir menú" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
                    <i className="bx bx-menu" />
                </button>
            </LiquidGlass>
            <div className={`popup ${open ? "" : "hidden"}`} id="mobile-menu" inert={!open} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
                <div className="popup__container">
                    <nav className="popup__options" aria-label="Menú móvil">
                        {renderLinks(true)}
                        <a className="popup__btn-reservar" href="https://wa.me/18133780196" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Reservar</a>
                    </nav>
                </div>
            </div>
        </>
    );
}
