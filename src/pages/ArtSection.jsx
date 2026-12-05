import './ArtSection.css';

import Gallery from '../Component/Gallery'

// import AccordionGallery from '../Component/AccordionGallery';

// const artImages2 = import.meta.glob('../assets/placeholder_art/*.{jpg,jpeg,png,webp,gif}', {
//   eager: true,
//   import: 'default',
// });

const artImages3 = import.meta.glob('../assets/artworks/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default',
});

// import test1 from '../assets/placeholder_art/art11.jpg';
// import test2 from '../assets/placeholder_art/art2.jpg';
// import test3 from '../assets/placeholder_art/art1.jpg';
// import test4 from '../assets/placeholder_art/art12.jpg';
// import test5 from '../assets/placeholder_art/art4.jpg';
// import test6 from '../assets/placeholder_art/art7.jpg';

// const items = [
//   // { image: './', label: 'Canyon', link: '#' },
//   { image: test1, label: 'Ridgeline', link: '#' },
//   { image: test2, label: 'Ridgeline', link: '#' },
//   { image: test3, label: 'Ridgeline', link: '#' },
//   { image: test4, label: 'Ridgeline', link: '#' },
//   { image: test5, label: 'Ridgeline', link: '#' },
//   { image: test6, label: 'Ridgeline', link: '#' },
//   // { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '#' },
//   // { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '#' },
//   // { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline', link: '#' }
// ];

function ArtSection() {

  return (
    <div className="art-section-page">
      <h1 className='portfolio flex items-center justify-center p-10'>Top Picks</h1>
      <div className="art-gallery-content">

        <Gallery artImages={artImages3}
        imageDetails={{
          'Anchored.jpg': {
            title: 'Anchored',
            date: '2024',
            description: 'Add your description here.',
          },
          'Billie_Eilish.jpg': {
            title: 'Unknown',
            date: '2020',
            description: 'Add your description here.',
          },
          'Cornered_Comfort.jpg': {
            title: 'Cornered Comfort',
            date: '2024',
            description: 'Add your description here.',
          },
          'Digital_Chase.jpg': {
            title: 'Digital Chase',
            date: '2024',
            description: 'Add your description here.',
          },
          'GlassPaned_heart.jpg': {
            title: 'Glass Paned heart',
            date: '2024',
            description: 'Add your description here.',
          },
          'Go_Celebrate.jpg': {
            title: 'Go celebrate',
            date: '2024',
            description: 'Add your description here.',
          },
          'Go_Celebrate_Color.jpg': {
            title: 'Go celebrate (Colored)',
            date: '2024',
            description: 'Add your description here.',
          },
          'lighthouse.jpg': {
            title: 'Lighthouse',
            date: '2024',
            description: 'Painted in Acrylic, a birthday gift for my mother as she wishes to visit a lighthouse one day.',
          },
          'Melinia.jpg': {
            title: 'Crimson',
            date: '2024',
            description: 'Painted in Acrylic, a birthday gift for my mother as she wishes to visit a lighthouse one day.',
          },
          'Melinia.jpg': {
            title: 'Crimson',
            date: '2024',
            description: 'Painted in Acrylic and Paper Mache to add depth on the wing. This is a fictional character from a hit game Elden Ring',
          },
          'Mini_Watercolor.jpg': {
            title: 'Crimson',
            date: '2024',
            description: 'Painted in Acrylic and Paper Mache to add depth on the wing. This is a fictional character from a hit game Elden Ring',
          },
          'Three_Mediums.jpg': {
            title: 'Crimson',
            date: '2024',
            description: 'Painted in Acrylic and Paper Mache to add depth on the wing. This is a fictional character from a hit game Elden Ring',
          },
          'Whence_You_Came.jpg': {
            title: 'Crimson',
            date: '2024',
            description: 'Painted in Acrylic and Paper Mache to add depth on the wing. This is a fictional character from a hit game Elden Ring',
          },


        }}/>
      </div>
    </div>
  );
}

export default ArtSection;