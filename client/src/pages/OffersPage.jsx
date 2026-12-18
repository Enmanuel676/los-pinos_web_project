import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import Modal from "../components/Modal";
import { getProducts } from "../services/products";

export default function OffersPage() {
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState("all");
    const [selected, setSelected] = useState(null);
    const [status, setStatus] = useState("loading");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        setStatus("loading");
        getProducts(controller.signal).then(data => {
            if (controller.signal.aborted) return;
            setProducts(data);
            setStatus("ready");
        }).catch(() => {
            if (!controller.signal.aborted) setStatus("error");
        });
        return () => controller.abort();
    }, [attempt]);

    const visibleProducts = products.filter(product => category === "all" || product.category === category);

    return (
        <main className="offers-container">
            <div className="offers-header">
                <h1 className="offers-title">Nuestras <span className="highlight">Ofertas</span></h1>
                <p className="offers-subtitle">Descubre nuestra exquisita variedad gastronómica y de bebidas en el mejor ambiente.</p>
            </div>
            <ProductFilters category={category} onChange={setCategory} />
            {status === "loading" && <p className="offers-header" role="status">Cargando ofertas…</p>}
            {status === "error" && <div className="offers-header" role="alert">
                <p>No se pudieron cargar las ofertas.</p>
                <button className="filter-btn" onClick={() => setAttempt(attempt + 1)}>Reintentar</button>
            </div>}
            {status === "ready" && <section className="products-grid">
                {visibleProducts.map(product => <ProductCard key={product.slug} product={product} onSelect={setSelected} />)}
            </section>}
            {selected && <Modal className="ingredients-modal" label="Ingredientes" onClose={() => setSelected(null)}>
                <div className="modal-content">
                    <button className="close-modal" aria-label="Cerrar" onClick={() => setSelected(null)}><i className="bx bx-x" /></button>
                    <h3 className="modal-title">Ingredientes</h3>
                    <p className="modal-text">{selected.ingredients}</p>
                </div>
            </Modal>}
        </main>
    );
}
