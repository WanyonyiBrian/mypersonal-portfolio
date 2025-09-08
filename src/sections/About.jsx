import React from 'react'
import RevealOnscroll from '../Ui/RevealOnscroll';

export default function About() {
    const skills = [
        "Flutter",
        "Kotlin",
        "React",
        "Node.js",
        "PHP",
        "Python",
        "JavaScript",
        "SQL",
        "UI/UX Design",
        "GraphQL"
    ]
  return (
    <section id='about'
     className='min-h-screen font-mono flex items-center justify-center py-20 
     '>
        <RevealOnscroll>
        <div className='max-w-3xl mx-auto px-4'>
            <h2 className='max-w-3xl text-4xl font-semibold mb-12 bg-gradient-to-r from-teal-500 to-indigo-600
            bg-clip-text text-transparent text-center'>
                About Me
            </h2>
            <div className='p-8 mb-6 rounded-xl border-white/10 border-2 hover:-translate-y-1 transition-all'>
                <p className='text-gray-300 mb-5 text-1xl'>
                    {""}
                    passionate Full Stack Developer with 2+ years’ experience creating scalable, user-friendly web and mobile applications.{""}
                </p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div className='rounded-xl p-6 hover:translate-y-1 transition-all '>
                    <h3 className='text-2xl text-center font-bold mb-8'>
                        💼 Skills
                    </h3>
                    <div className='flex justify-center flex-wrap gap-2'>
                        {skills.map((skill, index) => (
                            <span className='bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-balance 
                            hover:bg-blue-500/20 hover:shadow-[9_2px_8px_rgba(59,130,22,46,0.2)] transition' key={index}>{skill}</span>
                        ))}
                    </div>
                </div>
                
                <div className='p-6 hover:-translate-y-1 transition-all'>
                    <h3 className='text-2xl text-center font-bold mb-8'>📕Education</h3>
                    <ul className='pl-5 list-disc list-inside text-lg text-gray-300'>
                        <li>
                            <strong>
                                {""}
                                <em>B.S. in Information Technology</em> {""} 
                               
                            </strong>
                            <br />  Masinde Muliro University of Science and Technology, (2022-2024)
                        </li>
                         <li>
                            Data Structure and Algorithms, Mikrotik setup and configuration, Cloud Computing
                        </li>
                    </ul>
                </div>
                <div className='p-6 hover:-translate-y-1 transition-all'>
                    <h3 className='text-2xl text-center font-bold mb-8'> 💻 Work Experience</h3>
                    <ul className='pl-5 list-disc list-inside text-lg text-gray-300'>
                        <li>
                            <strong className='text-blue-400'>
                                <em>Full Stack Developer(Freelancer / Contract)</em>

                            </strong>
                            <br />
                           Self-Employed | Remote | 2022 – Present <br />-

                            Designed and developed responsive websites and web apps for small businesses and startups, improving client visibility and user engagement. <br />-

                            Built and deployed scalable applications using React, Node.js, PHP, and SQL, ensuring performance and reliability. <br />-

                            Integrated payment gateways, APIs, and third-party services to streamline client operations. <br />-

                            Collaborated directly with clients to gather requirements, deliver tailored solutions, and provide ongoing support. <br />-

                            Delivered 20+ projects on time and within budget, earning repeat business and referrals.

                        </li>
                    </ul>
                </div>
            </div>

        </div>
        </RevealOnscroll>

    </section>
  )
}
