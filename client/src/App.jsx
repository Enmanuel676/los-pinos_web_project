import { useEffect } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppWidget from "./components/WhatsAppWidget";
import HomePage from "./pages/HomePage";
import OffersPage from "./pages/OffersPage";
import GalleryPage from "./pages/GalleryPage";

const titles = {
    "/": "Resort & Camping",
    "/offers": "Ofertas",
    "/gallery": "Galería",
};

function LegacyRedirect({ to }) {
    const { hash, search } = useLocation();
    return <Navigate to={to + search + hash} replace />;
}

export default function App() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        document.title = `Los Pinos | ${titles[pathname] || "Página no encontrada"}`;
        document.body.className = pathname === "/gallery" ? "gallery-body" : pathname === "/offers" ? "offers-body" : "";
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
        else window.scrollTo(0, 0);
    }, [pathname, hash]);

    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/offers" element={<OffersPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/home" element={<LegacyRedirect to="/" />} />
                <Route path="/index.html" element={<LegacyRedirect to="/" />} />
                <Route path="/src/offers/offers.html" element={<LegacyRedirect to="/offers" />} />
                <Route path="/src/gallery/gallery.html" element={<LegacyRedirect to="/gallery" />} />
                <Route path="*" element={<main className="offers-container offers-header"><h1>Página no encontrada</h1><Link className="filter-btn" to="/">Volver al inicio</Link></main>} />
            </Routes>
            <Footer />
            <WhatsAppWidget key={pathname} />
        </>
    );
}
