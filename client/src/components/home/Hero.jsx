import GlassLink from "../GlassLink";

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-bg-image"></div>
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <div className="badge">RESORT & CAMPING &mdash; PARAÍSO TROPICAL</div>
                <h1 className="hero-title">
                    <span className="outline-text">Motel</span><br />
                    <span className="solid-text">Los Pinos</span>
                </h1>
                <p className="hero-subtitle">
                    Piscina infinita, palmeras y el atardecer más <span className="hero-text">espectacular</span>  <br />
                    Un paraíso donde el tiempo se detiene.
                </p>
                <div className="hero-actions">

                    <a href="https://wa.me/18133780196" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-glow badge badge__whatsapp"><i className='bx bxl-whatsapp'></i> Reservar por WhatsApp</a>
                    <GlassLink to="/offers" className="badge__products">Productos y Ofertas</GlassLink>
                    <GlassLink to="/gallery" className="badge__gallery">Ver Fotos</GlassLink>
                </div>
            </div>
            <div className="scroll-indicator">
                <span>EXPLORAR</span>
                <i className='bx bx-down-arrow-alt'></i>
            </div>
        </section>
    );
}
