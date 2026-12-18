import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
    const { pathname } = useLocation();
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <Logo />
                    <p className="footer-desc">Resort & Camping de naturaleza. Donde el disfrute del cliente es nuestra prioridad!.</p>
                </div>
                <div className="footer-links">
                    <h4 className="footer-heading">NAVEGACIÓN</h4>
                    <ul>
                        <li><Link to="/">Inicio</Link></li>
                        <li><Link to="/offers">Ofertas</Link></li>
                        <li><Link to="/gallery">Galería</Link></li>
                        <li><Link to="/#contact">Contacto</Link></li>
                    </ul>
                </div>
                <div className="footer-contact">
                    <h4 className="footer-heading">CONTACTO</h4>
                    <ul>
                        <li><i className="bx bx-phone" /> +53 50955934</li>
                        <li><i className="bx bx-phone" /> +1 (813) 378-0196</li>
                        <li><i className="bx bx-envelope" /> lospinoshlg@gmail.com</li>
                        <li><i className="bx bx-map" /> Los Pinos, Buenaventura, Holguin, CU</li>
                    </ul>
                </div>
            </div>
            <div className="container footer-bottom">
                <p>&copy; 2026 LOS PINOS RESORT & CAMPING &mdash; TODOS LOS DERECHOS RESERVADOS</p>
                {pathname === "/" && <p className="coordinates">LAT: 20.855303165706022&deg; N / LON: -76.61119233080339&deg; W</p>}
            </div>
        </footer>
    );
}
