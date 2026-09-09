/**
 * main.js — Punto de entrada de la aplicación Los Pinos.
 *
 * Se encarga de detectar qué página está activa (mediante body#id)
 * e instanciar únicamente las clases necesarias para esa vista.
 *
 * Clases disponibles:
 *  · MobileMenu     → menú hamburguesa (común a todas las páginas)
 *  · WhatsAppWidget → botón flotante de WhatsApp (común a todas las páginas)
 *  · Gallery        → lightbox de imágenes (solo en gallery.html)
 *  · OffersPage     → carrusel + modal de ingredientes (solo en offers.html)
 */

import { MobileMenu }     from "./src/MobileMenu.js";
import { WhatsAppWidget } from "./src/WhatsAppWidget.js";
import { Gallery }        from "./src/Gallery.js";
import { OffersPage }     from "./src/OffersPage.js";

document.addEventListener("DOMContentLoaded", () => {

    // ── Menú móvil: presente en todas las páginas ─────────────────────────
    new MobileMenu().init();

    // ── Botón flotante de WhatsApp: presente en todas las páginas ─────────
    new WhatsAppWidget().init();

    // ── Scroll Reveal Animations ──────────────────────────────────────────
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });

    // ── Módulos por página ────────────────────────────────────────────────
    const pageId = document.body.id; // 'home' | 'gallery' | 'offers'

    if (pageId === "gallery") {
        new Gallery().init();
    }

    if (pageId === "offers") {
        new OffersPage().init();
    }

});
