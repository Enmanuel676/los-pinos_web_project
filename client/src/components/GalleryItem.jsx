export default function GalleryItem({ photo, onSelect }) {
    return (
        <button type="button" className="gallery-item" onClick={() => onSelect(photo)} aria-label={`Ampliar: ${photo.caption}`}>
            <img src={photo.image} alt={photo.caption} className="gallery-img" />
            <span className="gallery-overlay">
                <i className="bx bx-zoom-in" />
                <span>{photo.caption}</span>
            </span>
        </button>
    );
}
