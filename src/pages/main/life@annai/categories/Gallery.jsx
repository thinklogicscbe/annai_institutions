import React from 'react';
import './gallery.scss';
import Image1 from '../../../../assets/life@annai/placements/placement _gallery.jpg';

const Gallery = () => {
  const images = [Image1, Image1, Image1,Image1,Image1,Image1,Image1,Image1];

  return (
    <div className="gallery-container">
      {images.map((image, index) => (
        <div key={index} className="image-wrapper">
          <img src={image} alt={`Image ${index + 1}`} className="gallery-image" />
        </div>
      ))}
    </div>
  );
};

export default Gallery;
