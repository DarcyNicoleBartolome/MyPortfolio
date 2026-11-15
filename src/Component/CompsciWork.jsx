import { Link } from "react-router-dom";
import { CarouselProvider, Slider, Slide, ButtonBack, ButtonNext } from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';

import OrbitImages from './OrbitImages'
import './CompsciWork.css'
import python from "../assets/apps/python.png"
import blender from "../assets/apps/blender.png"

import workpic_1 from "../assets/project-2/work_pic1.png"
import workpic_2 from "../assets/project-2/sketch.jpg"
import workpic_3 from "../assets/project-2/GUI_test.png"

import { LiaWindowMinimize } from "react-icons/lia";
import { LiaWindowMaximize } from "react-icons/lia";
import { LiaWindowClose } from "react-icons/lia";

const programs_used = [
   python,
   blender
];



function CompsciWork() {
   return (
      <>
         <div className="starter">

            <div className="terminal_group_display">
               <div className="terminal-display">
                  {/* <h1>hello</h1> */}
                  <div className="hotbar">
                     Filename

                     <div className='flex items-center'>
                        <LiaWindowMinimize/>
                        <LiaWindowMaximize />
                        <LiaWindowClose />
                        
                     </div>
                  </div>

                  <div className="display-work ">
                     {/* <img className='noise' src={noise}/> */}
                     <CarouselProvider
                        className="work-carousel"
                        visibleSlides={1}
                        totalSlides={3}
                        naturalSlideWidth={500}
                        naturalSlideHeight={400}
                     >
                        <Slider className="work-slider">
                           <Slide index={0}><img className="work-image" src={workpic_1} alt="Blender Tour application interface" /></Slide>
                           <Slide index={1}><img className="work-image" src={workpic_2} alt="Blender Tour application sketch" /></Slide>
                           <Slide index={2}><img className="work-image" src={workpic_3} alt="Blender Tour graphical user interface" /></Slide>
                        </Slider>

                        <div className="split">
                           <ButtonBack>Back</ButtonBack>
                           <ButtonNext>Next</ButtonNext>
                        </div>
                     </CarouselProvider>
                     {/* <img className='work' src={workpic_1}/> */}
                  </div>
               </div>

            </div>

            <div className="terminal_group_info">
               <div className="terminal-info">
                  <div className="hotbar">
                     Filename

                     <div className='flex items-center'>
                        <LiaWindowMinimize/>
                        <LiaWindowMaximize />
                        <LiaWindowClose />
                        
                     </div>
                  </div>
                  <div className="information">
                     <div className="info overflow-hidden"> 
                        <div className="text min-h-0 overflow-y-auto scrollbar-thin overflow-scroll">

                           <h1 className='title'>Project-2: Blender Tour</h1>
                           <h2 className='date'>October 21, 2026</h2>

                           <p className="overflow-clip m-0">
                              Developed an application that is designed to help an expert guide a novice through Blender remotely.
                           </p>

                           <p className="overflow-clip mt-2">
                              My Contribution: Skethced and Developed each Graphical User Interface for expert and novice for communication. Additionally, allowd data transmission of drawing strokes between GUIs.
                           </p>

                           <p className="overflow-clip mt-2 text-blue-600">
                              <Link to= "https://drive.google.com/file/d/1XeAwZ72OU4jkgtmBF5gOS34nHKHWL8Lc/view?usp=sharing"> Demo video 
                              </Link>
                              
                           </p>
                           <p className="overflow-clip mt-2 text-blue-600">
                              <Link to="https://github.com/DarcyNicoleBartolome/project-2"> Source code </Link>
                           </p>
                           
                           <p className="overflow-clip m-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                        </div>

                     </div>
                  </div>
               </div>
            </div>

            <div className="terminal_group_program">

               <div className="terminal">
                  <div className="hotbar">
                     Programs

                     <div className='flex items-center'>
                        <LiaWindowMinimize/>
                        <LiaWindowMaximize />
                        <LiaWindowClose />
                        
                     </div>
                  </div>
                  <div className="row_item flex flex-row m-10">

                     <div className="orbit_div">
                        <div className="orbit">
                           <OrbitImages className=''
                           images={programs_used}
                           shape="ellipse"
                           radiusX={190}
                           radiusY={90}
                           rotation={-18}
                           duration={30}
                           itemSize={150}
                           responsive={true}
                           radius={90}
                           direction="normal"
                           fill
                           showPath
                           pathColor='white'
                           baseWidth={500}
                           />
                        </div>
                     </div>

                     <div className="texts">
                        <p>Java ----------------</p>
                        <p>Java ----------------</p>
                        <p>Java ----------------</p>
                        <p>Java ----------------</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </>
      // <div className="container">
      //    <div className="col flex">

      // </div>
   )
}

export default CompsciWork