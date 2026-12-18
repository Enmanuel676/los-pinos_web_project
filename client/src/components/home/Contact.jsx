import GlassLink from "../GlassLink";

export default function Contact() {
    return (
        <section className="cta-section" id="contact">
            <div className="container">
                <div className="cta-card reveal">
                    <h2 className="cta__title">¿Listo para desconectar?</h2>
                    <p>Nuestras cabañas tienen capacidad limitada y estarán disponibles pronto.<br />Asegura tu lugar en este oasis!!</p>
                    <div className="cta-actions">

                        <GlassLink to="/offers" className="badge__products-about">Ver Nuestra Cocina</GlassLink>
                    </div>
                     <iframe title="Ubicación de Los Pinos" className="location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2255.0166419192456!2d-76.6112875!3d20.8549681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ed20d9a2b6e2b93%3A0xcfa13dd2996aa5c0!2sMotel%20Los%20Pinos!5e1!3m2!1ses-419!2sus!4v1781714955998!5m2!1ses-419!2sus" width="600" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>

            </div>

        </section>
    );
}
