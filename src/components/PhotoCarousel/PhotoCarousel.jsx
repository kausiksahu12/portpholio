import React, { useEffect, useState } from 'react';
import './PhotoCarousel.scss';

// import images via bundler
import p1 from '../../assets/photos/photo1.jpg';
import p2 from '../../assets/photos/photo2.jpg';
import p3 from '../../assets/photos/photo3.jpg';
import p4 from '../../assets/photos/photo4.jpg';
import p5 from '../../assets/photos/photo5.jpg';

const photos = [p1, p2, p3, p4, p5];

export default function PhotoCarousel({ interval = 3500 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % photos.length), interval);
    return () => clearInterval(t);
  }, [interval]);

  return (
    <div className="photo-carousel">
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`photo-${i}`}
          className={`carousel-img ${i === index ? 'active' : ''}`}
        />
      ))}
    </div>
  );
}
