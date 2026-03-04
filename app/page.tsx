"use client";

import { easeIn, easeOut, motion } from "framer-motion";
import TypingEffect from "@/components/TypingEffect"
import Image from "next/image";
import faceImg from '@/image/face-1.png';
import project1Img from '@/image/project-1.png'
import project2Img from '@/image/project-2.jpeg'

export default function Home() {
  return (
    <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth text-gray-900 bg-white">
      <section id="Home" className="snap-start snap-always h-screen flex flex-col items-center justify-center p-8 md:p-24 lg:p-48 relative">
        <div className="flex flex-col items-center max-w-9xl space-y-8 text-center mt-[-10vh]">
          <h1 className="max-w-10xl text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-black leading-[1.3]">
            <TypingEffect text="Building intelligent solutions with" delay={0.3} /><br className="hidden md:block" />
            <TypingEffect text="Software Engineering" delay={1.7} /><span className="text-black"><TypingEffect text=" & " delay={2.5} /></span><TypingEffect text="Machine Learning" delay={2.62} />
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
          initial={{ opacity: 0, }}
          whileInView={{ opacity: 1, x: [-100, 50, 0] }}
          transition={{ duration: 0.8, ease: easeOut }}
          viewport={{ once: false, amount: 0.3 }}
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
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, y: [100, -10, 0] }}
            transition={{ duration: 0.8, ease: easeIn }}
            viewport={{ once: false, amount: 0.3 }}
            className="pt-4">
            <button className="px-8 py-3 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition shadow-lg shadow-black-10">
              Know Me More
            </button>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, x: [100, -50, 0] }}
          transition={{ duration: 0.8, ease: easeIn }}
          viewport={{ once: false, amount: 0.3 }}
          className="w-full md:w-1/2 flex justify-center mb-12 md:mb-0 md:pl-40"
        >
          <div className="w-72 h-72 md:w-120 md:h-150 bg-gray-200 rounded-3xl shadow-xl border border-gray-200 relative overflow-hidden flex items-center justify-center">
            <Image src={faceImg} alt="Picture of author" />
          </div>
        </motion.div>
      </section>
      <section id="Project" className="snap-start snap-always h-screen scroll-smooth flex flex-col md:flex-row items-center justify-between p-8 md:p-24 lg:p-48">
        <div className="relative w-full md:w-1/2 h-[500px] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0, rotate:-15, filter:"grayscale(100%)", zIndex:10 }}
            transition={{ duration: 0.8, ease: easeIn, type:"spring", stiffness: 400, damping: 10 }}
            viewport={{ once: false, amount: 0.3 }}
            whileHover={{x: [0,-200,0], zIndex: [10,30,30], rotate: [-15,-15,0], filter:["grayscale(100%)", "grayscale(0%)", "grayscale(0%)"], transition: {duration:0.8}, scale:1.2}}
            className="absolute top-10 left-10 object-cover rounded-2xl shadow-2xl overflow-hidden">
            <Image src={project1Img} alt="pro1" width={650} className=""/>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0, rotate:15, filter:"grayscale(100%)", zIndex:20 }}
            transition={{ duration: 0.8, ease: easeIn, type:"spring", stiffness: 400, damping: 10 }}
            viewport={{ once: false, amount: 0.3 }}
            whileHover={{x: [0,200,0], rotate:0, filter:"grayscale(0%)", transition: {duration:0.8}, scale:1.2}}
            className="relative shadow-xl md:mt-32 mt-[-40px] md:ml-32 object-cover rounded-2xl shadow-2xl overflow-hidden">
            <Image src={project2Img} alt="pro2" width={650}/>
          </motion.div>
        </div>
        <motion.div
        initial={{opacity:0}}
        whileInView={{opacity:1, x:[100,-15,0]}}
        transition={{duration:0.8, ease:easeIn}}
        viewport={{once:false, amount:0.3}}
        className="w-72 md:w-1/2 space-y-6 ml-25 flex flex-col items-start">
          <div className="h-2 w-24 bg-black rounded-full mb-2"></div>
          <div className="h-2 w-12 bg-black rounded-full mb-2"></div>
          <h2 className="text-7xl font-bold ">My Projects</h2>
          <h3 className="text-5xl font-bold text-gray-400">Look What I've Built Over The Years</h3>
          <button className="w-[200px] px-8 py-3 bg-gray-800 text-white font-semibold rounded-full hover:bg-gray-100 hover:text-black transition duration-300">
            Explore
          </button>
        </motion.div>
      </section>
    </main>
  )
}