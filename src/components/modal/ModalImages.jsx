import { useState } from 'react';
import './ModalImages.css';

export function ModalImages({ images, name }) {
  const [active, setActive] = useState(0);

  return (
    <div className="modal-images">
      <div className="modal-images__main">
        <img src={images[active]} alt={name} className="modal-images__main-img" />
      </div>
      <div className="modal-images__thumbs">
        {images.map((src, i) => (
          <button
            key={i}
            className={`modal-images__thumb${active === i ? ' modal-images__thumb--active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
          >
            <img src={src} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
