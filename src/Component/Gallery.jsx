import { useState } from 'react';
import './Gallery.css';
import CloseIcon from '@mui/icons-material/Close';

function Gallery({ artImages = {}, imageDetails = {} }) {
   const imagesData = Object.entries(artImages).map(([path, imgSrc]) => {
      const filename = path.split('/').pop();
      const name = filename.replace(/\.[^.]+$/, '');
      const details = imageDetails[path] ?? imageDetails[filename] ?? imageDetails[name] ?? {};

      return {
         id: path,
         alt: details.title || name,
         title: details.title || name,
         date: details.date,
         description: details.description,
         imgSrc,
      };
   });

   const [selectedImage, setSelectedImage] = useState(null);

   return (
      <>
         <div
            className={selectedImage ? 'model open' : 'model'}
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage?.title || 'Image details'}
         >
            {selectedImage && (
               <>
                  <div className="description-art">
                     <h2 className="title-art">{selectedImage.title}</h2>
                     {selectedImage.date && <p className="date-art">{selectedImage.date}</p>}
                     {selectedImage.description && <p className="body-art">{selectedImage.description}</p>}
                  </div>
                  <img src={selectedImage.imgSrc} alt={selectedImage.alt} />
                  <button
                     className="gallery-close"
                     type="button"
                     aria-label="Close image details"
                     onClick={() => setSelectedImage(null)}
                  >
                     <CloseIcon />
                  </button>
               </>
            )}
         </div>
         <div className="gallery">
            {imagesData.map((item) => (
               <div className="pictures" key={item.id} onClick={() => setSelectedImage(item)}>
                  <img className="w-full" src={item.imgSrc} alt={item.alt} />
               </div>
            ))}
         </div>
      </>
   );
}

export default Gallery;