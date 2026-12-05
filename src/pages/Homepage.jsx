import './Homepage.css'
import { TypeAnimation } from 'react-type-animation';


import Selection from './Selection'


import profile from '../assets/profile.jpeg'

import { SlSocialLinkedin } from "react-icons/sl";
import { SiGithub } from "react-icons/si";




import Navbar from '../Component/Navbar_placeholder';

function Homepage() {
   return (
      <div className="homepage">
         <Navbar/>
         <div className="home-container" id="top">
            <div className="header-title">
               <span className="personal">Darcy's</span>
               <span className="personal">Personal</span>
               <h1 className='portfolio'>
                  <span className="specialP">P</span>
                  <span className="normal">ORTF</span>
                  <span className="tracking-wider">O</span>
                  <span className="normal">LIO</span>
               </h1>
               <TypeAnimation
                  className='title'
                  sequence={[
                  // Same substring at the start will only be typed out once, initially
                  'An Artist',
                  1000, // wait 1s before replacing "Mice" with "Hamsters"
                  'A Programmer',
                  1000,
                  'An Artist and A Programmer',
                  1000,
                  'An Artist and A Programmer, Blending Two Worlds',
                  1000
                  ]}
                  wrapper="span"
                  speed={50}
                  style={{ fontSize: '2em', display: 'inline-block' }}
                  // repeat={Infinity}
               />
            </div>
         </div>

         <section className="about mt-72 mb-86 flex gap-15" id="about">
            <div className="about_pic">
               <img src={profile} alt="Portrait of Darcy Bartolome" width={1600} height={1600} className='rounded-4xl'/>
            </div>
            <div className="about_text flex-col pt-15 pb-15">
               <h1 className='title mb-10'>About me</h1>
               <span className='body'>Fifth year University of Calgary student with Computer Science in major and Society and Management in minor degree. Passionate on both art and computer science, she developing variety of skills and knowledge from both field of studies.</span>
            </div>
         </section>


         <section className="skills-section" id="skills" aria-labelledby="skills-heading">
            <h2 id="skills-heading">Skills</h2>
            <div className="skills-grid">
               <article className="skills-card skills-card-art">
                  <h3>Art &amp; Design</h3>
                  <ul>
                     <li>Traditional and Digital Illustration</li>
                     <li>Acrylic painting</li>
                     <li>Watercolor</li>
                     <li>Mixed Media</li>
                     <li>2D Animation</li>
                     <li>3D Animation</li>
                     <li>3D Modelling</li>
                     <li>Visual storytelling</li>
                  </ul>
               </article>
               <article className="skills-card skills-card-compsci">
                  <h3>Computer Science</h3>
                  <ul>
                     <li>Computer Vision</li>
                     <li>Computer Graphics</li>
                     <li>Python</li>
                     <li>C++</li>
                     <li>JavaScript &amp; React</li>
                     <li>GUI development</li>
                     <li>Raspberry Pi &amp; SSH</li>
                     <li>Robotics</li>
                     <li>Socket Programming</li>
                  </ul>
               </article>
            </div>
         </section>


         {/* See my works */}
         {/* <Link to="/selection" className='justify-center text-6xl border-amber-50 border rounded-4xl p-8 inline-flex items-center gap-2'> See My Works </Link>  */}
         <div className='container-selection mt-72 mb-72' id="selected-works">
            <span className="personal flex items-center justify-center pb-8">See My Works</span>
            <Selection/>
         </div>

         {/* Contacts */}
         <section className="contacts" id="contact" aria-labelledby="contact-heading">
            <div className="contact-copy">
               <p className="contact-eyebrow">Interested?</p>
               <h2 id="contact-heading">Let&apos;s talk</h2>
               <p>I&apos;d love to hear from you about creative collaborations, software projects, or opportunities.</p>
               <a className="contact-email" href="mailto:darcy.bartolome@ucalgary.ca">
                  darcy.bartolome@ucalgary.ca
               </a>
            </div>
            <div className="contact-links" aria-label="Social profiles">
               <a href="https://www.linkedin.com/in/darcy-nicole-bartolome" target="_blank" rel="noreferrer">
                  <SlSocialLinkedin aria-hidden="true"/>
                  <span>LinkedIn</span>
               </a>
               <a href="https://github.com/darcynicolebartolome" target="_blank" rel="noreferrer">
                  <SiGithub aria-hidden="true"/>
                  <span>GitHub</span>
               </a>
            </div>
         </section>

         
      </div>
   )
}

export default Homepage
