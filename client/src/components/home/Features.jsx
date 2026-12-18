export default function Features() {
    return (
        <section className="features">
            <div className="container features-grid">

                <div className="feature-card reveal">
                    <div className="feature-icon"><i className='bx bx-restaurant'></i></div>
                    <h3 className="feature-title">Gastronomía Variada</h3>
                    <p className="feature-text">Desde comida criolla como arroz con gris y cerdo asado;  hasta 🍕, espagueti🍝, hamburguesas🍔 y mucho más‼️. Contamos con bebidas como cerveza🍺, refrescos, jugos naturales y  demas degustaciones🍹</p>
                </div>

                <div className="feature-card reveal reveal-delay-1">
                    <div className="feature-icon"><i className='bx bx-spa'></i></div>
                    <h3 className="feature-title">Comfort</h3>
                    <p className="feature-text">Zona de entretenimiento, diseñada para el disfrute en familia</p>
                </div>

                <div className="feature-card reveal reveal-delay-2">
                    <div className="feature-icon"><i className='bx bx-leaf'></i></div>
                    <h3 className="feature-title">2 Hectáreas</h3>
                    <p className="feature-text">De bosque primario repleto de arboles y naturaleza</p>
                </div>
            </div>
        </section>
    );
}
