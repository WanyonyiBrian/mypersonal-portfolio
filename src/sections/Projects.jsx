import React, { useState } from 'react'
import tego from '../assets/tego.png'
import Mmust from '../assets/Mmust.png'
import RevealOnscroll from '../Ui/RevealOnscroll';

export default function Projects() {
  const [Projects] = useState([
    {
      Image: tego,
      name: "Tego",
      description:
        "A social media platform for sharing ideas and connecting with like-minded individuals.",
    },
    {
      Image: Mmust,
      name: "Mmust",
      description:
        "A comprehensive platform for managing university resources, courses, and student information.",
    },
  ]);

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center font-mono justify-center py-20"
    >
      <RevealOnscroll>
      <div className="max-w-5xl mx-auto px-4">
        <h2
          className="text-4xl font-semibold mb-12 bg-gradient-to-r from-teal-500 to-indigo-600
            bg-clip-text text-transparent text-center"
        >
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Projects.map((project, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl flex flex-col items-center text-center border-2 border-white/10 
              hover:border-blue-500/40 hover:shadow-xl hover:translate-y-1 
              transition-all duration-300 hover:bg-cyan-900/30"
            >
              {/* Project Image */}
              <img
                src={project.Image}
                alt={project.name}
                className="w-28 h-28 object-contain mb-4 rounded-lg shadow-md"
              />

              {/* Project Name */}
              <h3 className="font-semibold text-xl mb-2 text-white">
                {project.name}
              </h3>

              {/* Project Description */}
              <p className="text-gray-300 text-sm">{project.description}</p>
              <div className='flex flex-wrap sm:items-center gap-2 mb-4'>
                {["React", "Supabase", 'vercel'].map((tech, index) => (
                  <span key={index} className='bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-balance
                            hover:bg-blue-500/20 hover:shadow-[9_2px_8px_rgba(59,130,22,46,0.2)] transition'>{tech}</span>
                ))}
                <div className='flex flex-col text-center my-5 py-3 justify-center gap-3 border-2
                border-white/10 hover:border-blue-500/30 hover:shadow-[9_2px_8px_rgba(59,130,22,46,0.2)]
                cursor-pointer rounded-xl'>

                  <p className='text-gray-200'>View Projects</p>
                  <a href="https://github.com/WanyonyiBrian/tego-networks" className='flex justify-between items-center font-bold
                  text-blue-400 transition-colors hover:text-white'><img src={project.Image} alt={project.name}Image /></a>
                </div>

              </div>

            </div>
            
          ))}
        </div>
      </div>
      </RevealOnscroll>
    </section>
  );
}
