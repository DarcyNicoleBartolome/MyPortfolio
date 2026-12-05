import blender from '../assets/apps/blender.png';
import python from '../assets/apps/python.png';
import arduino from '../assets/apps/arduino.png';
import react from '../assets/apps/react.png';
import csp from '../assets/apps/csp.png';
import cpp from '../assets/apps/cplusplus.webp';
import rasp from '../assets/apps/raspberry_pi.png';
import ssh from '../assets/apps/ssh.jpg';

import guiImage from '../assets/comp_works/project-2/GUI_test.png';
import sketchImage from '../assets/comp_works/project-2/sketch.jpg';
import workImage from '../assets/comp_works/project-2/work_pic1.png';

import deviceImage from '../assets/comp_works/project-3/device.png';
import deviceImage2 from '../assets/comp_works/project-3/cirkit_pic.png';
import deviceImage3 from '../assets/comp_works/project-3/sketch2.jpg';

import project_bglight from '../assets/comp_works/project-1/bg_light.png';
import project_1 from '../assets/comp_works/project-1/project-1.png';
import project_spark from '../assets/comp_works/project-1/sparktest.png';
import project_wind from '../assets/comp_works/project-1/wind_animation.png';

import dir from '../assets/comp_works/Director_Robot/Director_GUI.png';
import dir2 from '../assets/comp_works/Director_Robot/Figure5.png';
import dir3 from '../assets/comp_works/Director_Robot/Figure7.jpg';

import touch from '../assets/comp_works/3dtouch/3dtouch.png'

export const compsciProjects = [
  {
    id: 'hand-gesture-3d-modelling',
    title: 'A 3D Touch: ',
    date: 'November 18, 2026',
    description: 'Long Distance Click explores beyond the digital barrier of eating together in te digital space. It is an Arduino device that lets friends who are eating apart share a toast. Each person sets their cup on a small base that senses when the cup is lifted. When one person lifts their cup, the others hear a short two-note chime and see that person’s light turn on, as if someone across the table had just raised their glass. When everyone’s cup is lifted at the same time, a short “cheers” tune plays once to mark the clink.',
    previewImage: touch,
    workImages: [{ src: touch, alt: 'Long-Distance Clink device' },
                { src: deviceImage2, alt: 'Long-Distance Clink device' },
                { src: deviceImage3, alt: 'Long-Distance Clink device' }
    ],
    software: [
      { name: 'C++', image: cpp },
      { name: 'Python', image: python },

    ],
    sourceUrl: 'https://github.com/DarcyNicoleBartolome/Project',
  },
  {
    id: 'long-distance-clink',
    title: 'Long-Distance Clink',
    date: 'November 18, 2026',
    description: 'Long Distance Click explores beyond the digital barrier of eating together in te digital space. It is an Arduino device that lets friends who are eating apart share a toast. Each person sets their cup on a small base that senses when the cup is lifted. When one person lifts their cup, the others hear a short two-note chime and see that person’s light turn on, as if someone across the table had just raised their glass. When everyone’s cup is lifted at the same time, a short “cheers” tune plays once to mark the clink.',
    contribution: 'Designed and test the beginning concepts of our idea using Cirkit\'s Arduino Simulation',
    previewImage: deviceImage,
    workImages: [{ src: deviceImage, alt: 'Long-Distance Clink device' },
                { src: deviceImage2, alt: 'Long-Distance Clink device' },
                { src: deviceImage3, alt: 'Long-Distance Clink device' }
    ],
    software: [{ name: 'Arduino', image: arduino }],
    demoUrl: 'https://drive.google.com/file/d/11h8kBJqPoVcB1eoFadZykS60gS_p_-Ue/view?usp=drive_link',
    sourceUrl: 'https://csgit.ucalgary.ca/justice.olson/cpsc-581-group-project-3',
  },
  {
    id: 'blender-tour',
    title: 'Blender Tour',
    date: 'October 21, 2026',
    description:
      'An application designed to help an expert guide a novice through Blender remotely.',
    contribution:
      'Designed and developed the expert and novice graphical user interfaces, including transmission of drawing strokes between them.',
    previewImage: guiImage,
    workImages: [
      { src: workImage, alt: 'Blender Tour application interface' },
      { src: sketchImage, alt: 'Blender Tour application sketch' },
      { src: guiImage, alt: 'Blender Tour graphical user interface' },
    ],
    software: [
      { name: 'Python', image: python },
      { name: 'Blender', image: blender },
    ],
    demoUrl: 'https://drive.google.com/file/d/1XeAwZ72OU4jkgtmBF5gOS34nHKHWL8Lc/view?usp=sharing',
    sourceUrl: 'https://github.com/DarcyNicoleBartolome/project-2',
  },
  {
    id: 'camp-fire',
    title: 'Camp Fire - A Family of Buttons: Wood, Spark, and Wind',
    date: 'September 28, 2026',
    description: 'Developed a dynamic website with interactable items as buttons that clearly represent both the individuality of each member but also the dynamic of the team.',
    contribution: 'Drew several sketches, prototypes and userflow of our website and button interactions. Additionally, illustrated the campfire background and animated the Fire and Wind.',
    previewImage: project_1,
    workImages: [{ src: project_1, alt: 'Campfire' },
      { src: project_bglight, alt: 'Campfire' },
      { src: project_spark, alt: 'Campfire' },
      { src: project_wind, alt: 'Campfire' },

    ],
    software: [{ name: 'React', image: react },
      { name: 'Blender', image: blender },
      { name: 'Clip Studio Paint', image: csp },
    ],
    demoUrl: ' https://justice-olson.github.io/CPSC-581---Project-1/ ',
    sourceUrl: 'https://csgit.ucalgary.ca/justice.olson/cpsc-581-group-project-1  ',
  },

  {
    id: 'semi-autonomous-movie-director-in-miniature',
    title: 'Semi-Autonomous Movie Director in Miniature',
    date: 'April 17, 2026',
    description: 'This project explores a streamlined approach to filmmaking by developing a semi-autonomous robot, Picrawler, designed to assist in capturing cinematic footage with minimal crew support. The system is integrated with a graphical user interface to provide a live visual feed for the user to monitor and control the robot in real-time. Action buttons are also added to allow users to apply cinematic principles.',
    contribution: 'Programmed the Vision-Based Actor Tracking, Autonomous Camera Motion and automatic composition based on actor\'s position in the robot\'s vision. Successful UDP data transmission between GUI to Picrawler robot',
    previewImage: dir,
    workImages: [{ src: dir, alt: 'Long-Distance Clink device' },
                { src: dir2, alt: 'Long-Distance Clink device' },
                { src: dir3, alt: 'Long-Distance Clink device' }
    ],
    software: [
      { name: 'Python', image: python },
      { name: 'Raspberry Pi', image: rasp },
      { name: 'SSH', image: ssh },

    ],
    sourceUrl: 'https://github.com/DarcyNicoleBartolome/CPSC584MovieDirectorRobot',
  },
];
