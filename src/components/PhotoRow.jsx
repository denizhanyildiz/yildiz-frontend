import React from 'react';

// photos: { src, w, h, caption }. w/h fotoğrafın gerçek ölçüsüdür; sıra kırpılmadan eşit yüksekliğe oturur.
export default function PhotoRow({ photos, title, loading = 'lazy' }) {
  return (
    <div className="photo-row">
      {photos.map(({ src, w, h, caption }) => (
        <figure key={src} style={{ '--ratio': w / h }}>
          <img src={src} width={w} height={h} alt={`${title}: ${caption}`} loading={loading} />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
