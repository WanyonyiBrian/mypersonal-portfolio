import React from 'react'
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
        <div className='min-h-[100px] flex flex-col justify-center gap-6 text-center text-lg text-gray-300
        font-mono mb-10'>
            <div className='flex gap-10 p-4 justify-center text-white'>
                <a href="https://x.com/BRIANWA16279242" className='border p-2 text-2xl rounded hover:-translate-y-2
                transition-all bg-black text-white' target='_blank'>
                    <FaXTwitter />
                </a>
                 <a href="https://github.com/WanyonyiBrian" className='border p-2 text-2xl rounded hover:-translate-y-2
                transition-all bg-black text-white' target='_blank'>
                    <FaGithub />
                </a>
                <a href="https://www.linkedin.com/in/brian-wanyonyi-16279242a/" className='border p-2 text-2xl rounded hover:-translate-y-2
                transition-all bg-black text-white' target='_blank'>
                    <FaLinkedin />
                </a>
            </div>
            <p>© 2025 Brian Wanyonyi. All rights reserved.</p>

        </div>
      
    </footer>
  )
}
