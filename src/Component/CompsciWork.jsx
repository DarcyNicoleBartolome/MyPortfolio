import { useParams } from "react-router-dom";
import { CarouselProvider, Slider, Slide, ButtonBack, ButtonNext } from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';

import OrbitImages from './OrbitImages'
import './CompsciWork.css'
import { compsciProjects } from '../data/compsciProjects';

import { LiaWindowMinimize } from "react-icons/lia";
import { LiaWindowMaximize } from "react-icons/lia";
import { LiaWindowClose } from "react-icons/lia";

function CompsciWork() {
   const { projectId } = useParams();
   const project = compsciProjects.find(({ id }) => id === (projectId || 'blender-tour'));

   if (!project) {
      return (
         <main className="compsci-detail-page">
            <p className="compsci-not-found">Project not found.</p>
         </main>
      );
   }

   return (
      <main className="compsci-detail-page">
         <div className="starter">

            <div className="terminal_group_display">
               <div className="terminal-display">
                  {/* <h1>hello</h1> */}
                  <div className="hotbar">
                     Gallery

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
                        totalSlides={project.workImages.length}
                        naturalSlideWidth={500}
                        naturalSlideHeight={400}
                     >
                        <Slider className="work-slider">
                           {project.workImages.map((image, index) => (
                              <Slide index={index} key={image.src}>
                                 <img className="work-image" src={image.src} alt={image.alt} />
                              </Slide>
                           ))}
                        </Slider>

                        {project.workImages.length > 1 && (
                           <div className="split">
                              <ButtonBack>Back</ButtonBack>
                              <ButtonNext>Next</ButtonNext>
                           </div>
                        )}
                     </CarouselProvider>
                     {/* <img className='work' src={workpic_1}/> */}
                  </div>
               </div>

            </div>

            <div className="terminal_group_info">
               <div className="terminal-info">
                  <div className="hotbar">
                     Notepad - Information

                     <div className='flex items-center'>
                        <LiaWindowMinimize/>
                        <LiaWindowMaximize />
                        <LiaWindowClose />
                        
                     </div>
                  </div>
                  <div className="information">
                     <div className="info overflow-hidden"> 
                        <div className="text min-h-0 overflow-y-auto scrollbar-thin overflow-scroll">

                           <h1 className='title-info'>{project.title}</h1>
                           <h2 className='date'>{project.date}</h2>

                           {project.description && <p>{project.description}</p>}
                           {project.contribution && <p>My contribution: {project.contribution}</p>}
                           {project.demoUrl && <p><a href={project.demoUrl} target="_blank" rel="noreferrer">Demo video</a></p>}
                           {project.sourceUrl && <p><a href={project.sourceUrl} target="_blank" rel="noreferrer">Source code</a></p>}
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
                  <div className="row_item flex flex-row m-10 compsci-software-row">
                     {project.software.length > 0 ? (
                        <>
                           <div className="orbit_div">
                              <div className="orbit">
                                 <OrbitImages
                                    className=""
                                    images={project.software.map(({ name, image }) => ({ name, image }))}
                                    shape="ellipse"
                                    radiusX={190}
                                    radiusY={90}
                                    rotation={-18}
                                    duration={30}
                                    itemSize={110}
                                    responsive
                                    radius={90}
                                    direction="normal"
                                    fill
                                    showPath
                                    pathColor="#c1a0ac"
                                    baseWidth={500}
                                 />
                              </div>
                           </div>
                           <section className="software-text" aria-label="Software used">
                              <ul className="software-list">
                                 {project.software.map(({ name }) => (
                                    <li key={name}>
                                       <span aria-hidden="true">- </span>
                                       {name}
                                    </li>
                                 ))}
                              </ul>
                           </section>
                        </>
                     ) : (
                        <p className="software-empty">No software or apps added yet.</p>
                     )}
                  </div>
               </div>
            </div>
         </div>
      </main>
   )
}

export default CompsciWork