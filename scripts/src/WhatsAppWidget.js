/**
 * WhatsAppWidget
 * Controla el botón flotante de WhatsApp y su popup de contactos.
 * Es común a todas las páginas del sitio.
 */
export class WhatsAppWidget {
    /** @type {HTMLElement} Contenedor del widget */
    #widget;
    /** @type {HTMLElement} Botón flotante */
    #btn;
    /** @type {HTMLElement} Panel con los números de contacto */
    #panel;
    /** @type {(e: MouseEvent) => void} */
    #onDocumentClick;
    /** @type {(e: KeyboardEvent) => void} */
    #onKeyDown;

    constructor() {
        this.#widget = document.getElementById("wa-widget");
        this.#btn    = document.getElementById("wa-btn");
        this.#panel  = document.getElementById("wa-panel");
    }

    /**
     * Inicializa el widget.
     * Retorna false si los elementos requeridos no existen en el DOM.
     * @returns {boolean}
     */
    init() {
        if (!this.#widget || !this.#btn || !this.#panel) {
            console.warn("WhatsAppWidget: botón o panel no encontrados en el DOM.");
            return false;
        }

        // Abrir / cerrar con el botón flotante
        this.#btn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.#toggle();
        });

        // Cerrar al hacer clic fuera del widget
        this.#onDocumentClick = (e) => {
            if (!this.#widget.contains(e.target)) {
                this.#close();
            }
        };
        document.addEventListener("click", this.#onDocumentClick);

        // Cerrar con la tecla Escape y devolver el foco al botón
        this.#onKeyDown = (e) => {
            if (e.key === "Escape") {
                this.#close(true);
            }
        };
        document.addEventListener("keydown", this.#onKeyDown);

        // Cerrar al elegir un número (el enlace abre WhatsApp en otra pestaña)
        this.#panel.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => this.#close());
        });

        return true;
    }

    /**
     * Cierra el panel y libera los listeners de documento.
     */
    destroy() {
        this.#close();

        if (this.#onDocumentClick) {
            document.removeEventListener("click", this.#onDocumentClick);
            this.#onDocumentClick = undefined;
        }
        if (this.#onKeyDown) {
            document.removeEventListener("keydown", this.#onKeyDown);
            this.#onKeyDown = undefined;
        }
    }

    // ─── Métodos privados ────────────────────────────────────────────────────

    /**
     * Alterna la visibilidad del panel de contactos.
     */
    #toggle() {
        this.#widget.classList.contains("is-open") ? this.#close() : this.#open();
    }

    /**
     * Abre el panel y actualiza los atributos de accesibilidad.
     */
    #open() {
        this.#widget.classList.add("is-open");
        this.#btn.setAttribute("aria-expanded", "true");
        this.#panel.setAttribute("aria-hidden", "false");
    }

    /**
     * Cierra el panel y actualiza los atributos de accesibilidad.
     * @param {boolean} [restoreFocus] Devuelve el foco al botón flotante.
     *        Solo al cerrar por teclado: hacerlo tras un clic fuera
     *        robaría el foco de donde el usuario acaba de pulsar.
     */
    #close(restoreFocus = false) {
        if (!this.#widget.classList.contains("is-open")) return;

        this.#widget.classList.remove("is-open");
        this.#btn.setAttribute("aria-expanded", "false");
        this.#panel.setAttribute("aria-hidden", "true");

        if (restoreFocus) {
            this.#btn.focus();
        }
    }
}
