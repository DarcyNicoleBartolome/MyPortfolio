import { useState, useRef, useEffect, React } from 'react'
import './Homepage.css'
import { Link, useNavigate } from "react-router-dom";
import { TypeAnimation } from 'react-type-animation';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import HoloCard from '../Component/HoloCard';
// import card from './pikachu.webp';

import Selection from './Selection'

// Use this for safari alpha videos --> https://alphavids.io
import placeholder_animate_safari from '../assets/placeholder_art/wind_transparent_mockup.mp4'
import placeholder_animate_firefox from '../assets/placeholder_art/wind_transparent_mockup.webm'

import placeholder_profile from '../assets/apps/figma.png'
import placeholder_card from '../assets/cards/card_placeholder.jpg'
import art_card from '../assets/cards/art_card.jpg'

import hands_mp4 from '../assets/placeholder_art/hands.mp4'

import { SlSocialLinkedin, SlSocialInstagram, SlSocialYoutube } from "react-icons/sl";
import { SiGithub } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Opera 8.0+
var isOpera = (!!window.opr && !!opr.addons) || !!window.opera || navigator.userAgent.indexOf(' OPR/') >= 0;
// Firefox 1.0+
var isFirefox = typeof InstallTrigger !== 'undefined';
// Safari 3.0+ "[object HTMLElementConstructor]" 
var isSafari = navigator.userAgent.indexOf("Safari") > -1;
// Internet Explorer 6-11
var isIE = /*@cc_on!@*/false || !!document.documentMode;
// Edge 20+
var isEdge = !isIE && !!window.StyleMedia;
// Chrome 1 - 71
var isChrome = !!window.chrome && (!!window.chrome.webstore || !!window.chrome.runtime);
// Blink engine detection
var isBlink = (isChrome || isOpera) && !!window.CSS;


import Navbar from '../Component/Navbar_placeholder';

function Homepage() {


   const navigate = useNavigate();
   const handleSeeWork = () => {
      navigate("/selection");
   };

   const sectionRef = useRef(null);
   const videoRef = useRef(null);

   useGSAP(
      (_, contextSafe) => {
         const section = sectionRef.current;
         const video = videoRef.current;

         if (!section || !video) return;

         let tween;

         const setupAnimation = contextSafe(() => {
         if (!Number.isFinite(video.duration) || video.duration <= 0) {
            return;
         }

         // Remove an earlier instance if metadata fires again.
         tween?.kill();

         video.pause();
         video.currentTime = 0;

         tween = gsap.to(video, {
            currentTime: video.duration,
            ease: "none",
            scrollTrigger: {
               trigger: section,
               start: "top top",
               // end: "+=2500",
               end: "+=148",
               pin: true,
               scrub: 0.5,
               invalidateOnRefresh: true,
            },
         });

         ScrollTrigger.refresh();
         });

         if (video.readyState >= 1) {
         setupAnimation();
         } else {
         video.addEventListener("loadedmetadata", setupAnimation);
         }

         return () => {
         video.removeEventListener("loadedmetadata", setupAnimation);
         };
      },
      { scope: sectionRef }
   );


   return (
      <>
         <Navbar/>
         <div className="home-container">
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
                  'We produce food for Mice',
                  1000, // wait 1s before replacing "Mice" with "Hamsters"
                  'We produce food for Hamsters',
                  1000,
                  'We produce food for Guinea Pigs',
                  1000,
                  'We produce food for Chinchillas',
                  1000
                  ]}
                  wrapper="span"
                  speed={50}
                  style={{ fontSize: '2em', display: 'inline-block' }}
                  // repeat={Infinity}
               />
            </div>
         </div>

         <div className="about flex gap-15">
            <div className="about_pic">
               <img src={placeholder_profile} alt="" width={2000} height={2000} className=''/>
            </div>
            <div className="about_text flex-col pt-15 pb-15">
               <h1 className='title'>About me</h1>
               <span className='body'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</span>
            </div>
         </div>

         {/* Hand animation happens here */}
         <div className="skills">
            {/* Testing Scroll Animation */}
            <section ref={sectionRef} className="scroll-video-section">
               <video
               ref={videoRef}
               className="scroll-video"
               src={hands_mp4}
               muted
               playsInline
               preload="auto"
               />
            </section>

            <div className="skills-card-container relative bottom-90">
               <div className="skills-card">
                  {/* Acrylic Painting,  Digital Illustration, Scuplting, Printing*/}
                  {/* Computer Graphics, UI/UX, Front-End, Back-End, Robotics */}

                  {/* https://reactbits.dev/components/holo-card?intensity=0.1&preset=rainbow */}
                  <HoloCard 
                     image={art_card} alt="Pikachu"
                     card="pikachu"
                     preset="gold"
                     foilColor="#e2e6ec"
                     intensity={0.1}
                     scale={1}
                     edgeSparkle={0.1}
                     frame={4}
                     glare={0.2}
                     tiltMax={14}
                     hoverScale={1.04}
                     radius={14}
                     width={320}
                     idle
                     shadow
                  />
                  <HoloCard 
                     image={placeholder_card} alt="Pikachu"
                     card="pikachu"
                     preset="gold"
                     foilColor="#e2e6ec"
                     intensity={0.1}
                     scale={1}
                     edgeSparkle={0.8}
                     frame={4}
                     glare={0.5}
                     tiltMax={14}
                     hoverScale={1.04}
                     radius={14}
                     width={320}
                     idle
                     shadow
                  />
                  <HoloCard 
                     image={placeholder_card} alt="Pikachu"
                     card="pikachu"
                     preset="gold"
                     foilColor="#e2e6ec"
                     intensity={0.1}
                     scale={1}
                     edgeSparkle={0.8}
                     frame={4}
                     glare={0.5}
                     tiltMax={14}
                     hoverScale={1.04}
                     radius={14}
                     width={320}
                     idle
                     shadow
                  />
               </div>
            </div>
         </div>

         {/* See my works */}
         <Link to="/selection" className='justify-center text-6xl border-amber-50 border rounded-4xl p-8 inline-flex items-center gap-2'> See My Works </Link> 
         <div className='container-selection'> 
            <Selection/>
         </div>

         {/* Contacts */}
         <div className="contacts w-auto h-auto m-50">
            <span className='title'>Let's talk</span>
            <p className="">Email: darcy.bartolome@ucalgary.ca</p>
            <p className="">Phone Number: 555-555-555</p>
            {/* Contacts to add: linked in, gmail, phone number?? */}
            <div className="contact_pic flex flex-col gap-8">
               <button className="flex gap-5" onClick={() => window.open("www.linkedin.com/in/darcy-nicole-bartolome", '_blank')}>
                  <SlSocialLinkedin className='w-20 h-20'/>
                  <span className='content-center'>Linked In</span>
               </button>
               <button className='flex gap-5'>
                  <SlSocialInstagram className='w-20 h-20'/>
                  <span className='content-center'>Instagram</span>
               </button>
               <button className='flex gap-5'>
                  <SlSocialYoutube className='w-20 h-20'/>
                  <span className='content-center'>Youtube</span>
               </button>
               <button className='flex gap-5'>
                  <SiGithub className='w-20 h-20'/>
                  <span className='content-center'>Github</span>
               </button>
            </div>
         </div>

         
      </>
   )
}

export default Homepage
