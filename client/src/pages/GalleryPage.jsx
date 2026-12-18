import { useState } from "react";
import GalleryItem from "../components/GalleryItem";
import Modal from "../components/Modal";
import photos from "./galleryPhotos.json";

export default function GalleryPage() {
    const [selected, setSelected] = useState(null);
    return (
        <main className="gallery-container" id="gallery">
            <div className="gallery-header">
                <h1 className="gallery-title">Nuestra <span className="highlight">Galería</span></h1>
                <p className="gallery-subtitle">Explora nuestras instalaciones, naturaleza y momentos inolvidables en Los Pinos.</p>
            </div>
            <div className="gallery-grid">
                {photos.map(photo => <GalleryItem key={photo.image} photo={photo} onSelect={setSelected} />)}
            </div>
            {selected && <Modal className="image-modal" label={selected.caption} onClose={() => setSelected(null)}>
                <button className="close-modal" aria-label="Cerrar" onClick={() => setSelected(null)}><i className="bx bx-x" /></button>
                <div className="modal-content">
                    <img src={selected.image} alt={selected.caption} />
                    <div className="modal-caption">{selected.caption}</div>
                </div>
            </Modal>}
        </main>
    );
}
