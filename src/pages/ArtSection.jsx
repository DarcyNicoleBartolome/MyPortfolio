import './ArtSection.css';

import { ImageGallery } from 'react-image-grid-gallery';
import 'react-image-grid-gallery/style.css';
import Gallery from '../Component/Gallery'

import AccordionGallery from '../Component/AccordionGallery';

// Vite turns each matching file into an imported URL.
const artImages = import.meta.glob('../assets/project-1/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default',
});
const artImages2 = import.meta.glob('../assets/placeholder_art/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default',
});

import test1 from '../assets/placeholder_art/art11.jpg';
import test2 from '../assets/placeholder_art/art2.jpg';
import test3 from '../assets/placeholder_art/art1.jpg';
import test4 from '../assets/placeholder_art/art12.jpg';
import test5 from '../assets/placeholder_art/art4.jpg';
import test6 from '../assets/placeholder_art/art7.jpg';

const items = [
  // { image: './', label: 'Canyon', link: '#' },
  { image: test1, label: 'Ridgeline', link: '#' },
  { image: test2, label: 'Ridgeline', link: '#' },
  { image: test3, label: 'Ridgeline', link: '#' },
  { image: test4, label: 'Ridgeline', link: '#' },
  { image: test5, label: 'Ridgeline', link: '#' },
  { image: test6, label: 'Ridgeline', link: '#' },
  // { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '#' },
  // { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '#' },
  // { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline', link: '#' }
];

function ArtSection() {

  return (
    <div className="w-dvw h-dvh">
        <span className='w-auto h-auto pt-10 flex portfolio'>Top Picks</span>
        <AccordionGallery
          className='p-12'
          items={items}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#ffffff"
          overlayColor="#060010"
          textColor="#ffffff"
          grayscale
          showLabels
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={8}
          stagger={0.06}
          height={600}
          gap={10}
          radius={4}
          orientation="horizontal"
        />
      <div className="pl-36 pr-36">

        {/* <ImageGallery imagesData={imagesData} gapSize={24} /> */}
        <h className="flex m-5">
          Project-1 Works
        </h>
        <Gallery artImages={artImages}/>
        <h className="flex m-5">
          Placeholder Items Below
        </h>
        <Gallery artImages={artImages2}/>
      </div>
    </div>
  );
}

export default ArtSection;