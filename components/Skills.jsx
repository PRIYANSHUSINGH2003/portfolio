import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNode, FaDatabase, FaPython, FaJava, FaGitAlt, FaNetworkWired,FaCode,FaPhp,FaCogs, FaBootstrap, FaDocker, FaNodeJs } from "react-icons/fa";
import { SiRedux } from "react-icons/si";

import "animate.css"; // Import animate.css

const Skills = () => {
    const skills = [
        { name: "HTML", icon: <FaHtml5 className="text-5xl text-orange-500 transform transition duration-300 hover:scale-110" /> },
        { name: "CSS", icon: <FaCss3Alt className="text-5xl text-blue-500 transform transition duration-300 hover:scale-110" /> },
        { name: "JavaScript", icon: <FaJs className="text-5xl text-yellow-500 transform transition duration-300 hover:scale-110" /> },
        { name: "React", icon: <FaReact className="text-5xl text-cyan-500 transform transition duration-300 hover:scale-110" /> },
        { name: "Node.js", icon: <FaNode className="text-5xl text-green-600 transform transition duration-300 hover:scale-110" /> },
        { name: "Python", icon: <FaPython className="text-5xl text-blue-400 transform transition duration-300 hover:scale-110" /> },
        { name: "Java", icon: <FaJava className="text-5xl text-brown-500 transform transition duration-300 hover:scale-110" /> },
        { name: "MySQL", icon: <FaDatabase className="text-5xl text-blue-600 transform transition duration-300 hover:scale-110" /> },
        { name: "MongoDB", icon: <FaDatabase className="text-5xl text-green-600 transform transition duration-300 hover:scale-110" /> },
        { name: "Express.js", icon: <FaNodeJs className="text-5xl text-gray-600 transform transition duration-300 hover:scale-110" /> },
        { name: "Git", icon: <FaGitAlt className="text-5xl text-orange-600 transform transition duration-300 hover:scale-110" /> },
        { name: "Tailwind CSS", icon: <FaCss3Alt className="text-5xl text-teal-500 transform transition duration-300 hover:scale-110" /> },
        { name: "REST APIs", icon: <FaNetworkWired className="text-5xl text-purple-500 transform transition duration-300 hover:scale-110" /> },
        { name: "Bootstrap", icon: <FaBootstrap className="text-5xl text-purple-600 transform transition duration-300 hover:scale-110" /> },
        { name: "Redux", icon: <SiRedux className="text-5xl text-purple-500 transform transition duration-300 hover:scale-110" /> },
        { name: "PostgreSQL", icon: <FaDatabase className="text-5xl text-blue-500 transform transition duration-300 hover:scale-110" /> },
        { name: "Docker", icon: <FaDocker className="text-5xl text-blue-500 transform transition duration-300 hover:scale-110" /> },
        { name: "Machine Learning", icon: <FaCogs className="text-5xl text-pink-500 transform transition duration-300 hover:scale-110" /> },
        { name: "PHP", icon: <FaPhp className="text-5xl text-purple-800 transform transition duration-300 hover:scale-110" /> },
        { name: "Full-Stack Development", icon: <FaCode className="text-5xl text-blue-700 transform transition duration-300 hover:scale-110" /> },
    ];


    return (
        <section id="skills" className="py-20 bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-800 text-white animate__animated animate__fadeIn animate__delay-1s">
            <h2 className="text-5xl font-bold text-center mb-12 animate__animated animate__fadeIn animate__delay-2s">
                My <span className="text-blue-400">Skills</span>
            </h2>

            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 p-10 rounded-lg shadow-2xl text-center transform transition duration-500 hover:scale-105 hover:shadow-2xl animate__animated animate__fadeIn animate__delay-3s"
                        >
                            <div className="mb-6">
                                {skill.icon}
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-100">{skill.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
