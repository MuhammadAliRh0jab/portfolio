"use client";

import { easeIn, easeOut, motion } from "framer-motion";
import TypingEffect from "@/components/TypingEffect"
import Image from "next/image";
import faceImg from '@/image/face-1.png';

export default function Home() {
  return (
    <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth text-gray-900 bg-white">
      <section id="Home" className="snap-start snap-always h-screen flex flex-col items-center justify-center p-8 md:p-24 lg:p-48 relative">
        <div className="flex flex-col items-center max-w-9xl space-y-8 text-center mt-[-10vh]">
          <h1 className="max-w-10xl text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-black leading-[1.3]">
            <TypingEffect text="Membangun solusi cerdas dengan" delay={0.3} /><br className="hidden md:block" />
            <TypingEffect text="Software Engineering" delay={1.5} /><span className="text-black"><TypingEffect text=" & " delay={2.3} /></span><TypingEffect text="Machine Learning" delay={2.42} />
          </h1>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pt-8">
            <button className="w-[300px] px-8 py-3 bg-gray-200 text-black font-semibold rounded-full hover:bg-gray-800 hover:text-white transition duration-300">
              Download CV
            </button>
            <button className=" w-[200px] px-8 py-3 bg-gray-800 text-white font-semibold rounded-full hover:bg-gray-100 hover:text-black transition duration-300">
              Explore Project
            </button>
          </div>
        </div>
      </section>
      <section id="About" className="snap-start snap-always h-screen  flex flex-col md:flex-row items-center justify-between p-8 md:p-24 lg:p-48">
        <motion.div 
        initial={{opacity: 0,}}
        whileInView={{opacity: 1, x: [-100, 50, 0]}}
        transition={{duration: 0.8, ease:easeOut}}
        viewport={{once: false, amount:0.3}}
        className="w-72 md:w-1/2 space-y-6 ml-25"
        >
          <div className="w-24 h-2 bg-black rounded-full mb-2"></div>
          <div className="w-12 h-2 bg-black rounded-full"></div>
          <h2 className="text-4xl md:text-7xl font-bold text-black tracking-tight">About Me</h2>
          <p className="text-black text-lg leading-[2]">
            I am a Product-Minded Software Engineer specialized in bridging the gap between modern web ecosystems and intelligent systems. As an Informatics Engineering graduate from Universitas Negeri Malang with a 3.73 GPA, my professional journey is defined by high-stakes projects, ranging from robust government-scale web applications to sophisticated IoT-based systems. My technical foundation is further strengthened by my experience as a Machine Learning graduate from the Bangkit Academy and my leadership as the former President of the Dewantara Research Team, where I managed eight diverse divisions.
          </p>
          <br />
          <p className="text black leading-[2] text-lg">
            Currently, I focus on engineering scalable solutions, ensuring high availability and seamless database integration for complex platforms like SIMADUN. From winning 2nd place in the ITB Data Science Competition to representing my university as a robotics delegate in Malaysia, I remain dedicated to delivering measurable business value at the intersection of web technologies, data science, and artificial intelligence.
          </p>
          <motion.div 
          initial={{opacity:0}}
          whileInView={{opacity:1, y:[100,-10, 0]}}
          transition={{duration:0.8, ease:easeIn}}
          viewport={{once:false, amount:0.3}}
          className="pt-4">
            <button className="px-8 py-3 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition shadow-lg shadow-black-10">
              Know Me More
            </button>
          </motion.div>
        </motion.div>
        <motion.div 
        initial={{opacity:0}}
        whileInView={{opacity:1, x:[100, -50, 0]}}
        transition={{duration:0.8, ease:easeIn}}
        viewport={{once: false, amount:0.3}}
        className="w-full md:w-1/2 flex justify-center mb-12 md:mb-0 md:pl-40"
        >
          <div className="w-72 h-72 md:w-120 md:h-150 bg-gray-200 rounded-3xl shadow-xl border border-gray-200 relative overflow-hidden flex items-center justify-center">
            <Image src={faceImg} alt="Picture of author" />
          </div>
        </motion.div>
      </section>
    </main>
  )
}