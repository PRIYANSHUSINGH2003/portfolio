import React from "react";
import Image from "../assets/image.gif";

const About = () => {
    return (
        <section className="relative py-20 bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-800 text-white" id="myIntro">
            
            {/* Background Shape */}
            <div className="absolute inset-0 bg-opacity-40 bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 z-0"></div>

            {/* Heading with animation */}
            <h2 className="text-5xl font-extrabold text-center mb-10 animate__animated animate__fadeIn animate__delay-1s">
                About <span className="text-blue-500">Me</span>
            </h2>

            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 flex flex-col md:flex-row items-center relative z-10 space-y-12 md:space-y-0">
                {/* About Image with hover effects */}
                <div className="w-full md:w-1/2 flex justify-center mb-12 md:mb-0">
                    <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-lg border-4 border-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 shadow-xl transform transition duration-700 hover:scale-110 hover:shadow-2xl hover:rotate-3">
                        <img
                            src={Image}
                            alt="Priyanshu Singh working as a Software Developer"
                            loading="lazy"
                            className="w-full h-full object-cover rounded-lg transition-transform duration-700 ease-in-out"
                        />
                    </div>
                </div>

                {/* About Content */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                    <h3 className="text-3xl font-semibold mb-6 animate__animated animate__fadeIn animate__delay-2s">
                        Hi, I'm Priyanshu Singh
                    </h3>
                    <p className="text-lg leading-relaxed mb-6 text-gray-200 animate__animated animate__fadeIn animate__delay-3s">
                        I am a dedicated Software Developer with a strong academic foundation, having graduated in Bachelor of Computer Applications (Computer Science) from Guru Gobind Singh Indraprastha University, New Delhi. My areas of expertise include Java, Python, and their advanced concepts, as well as web development, machine learning, and artificial intelligence.
                    </p>
                    <p className="text-lg leading-relaxed mb-6 text-gray-200 animate__animated animate__fadeIn animate__delay-4s">
                        I have hands-on experience in developing scalable web applications and building full-stack solutions using modern frameworks and technologies such as React.js, FastAPI, and Jetpack Compose. I’m also passionate about contributing to innovative projects, like anomaly detection and medical imaging solutions.
                    </p>
                    <p className="text-lg leading-relaxed mb-6 text-gray-200 animate__animated animate__fadeIn animate__delay-5s">
                        My professional journey includes internships at IBM, participation in coding contests, and securing recognition in web development competitions. I'm constantly expanding my skill set, driven by a passion for creating impactful software solutions and collaborating on challenging projects.
                    </p>

                    {/* Buttons with smooth animations */}
                    <div className="space-x-6 mb-6">
                        <a
                            href="https://www.linkedin.com/in/priyanshu-singh-0859211b6/"
                            className="inline-flex items-center py-3 px-6 rounded-lg bg-blue-500 hover:bg-blue-600 text-lg font-medium text-white shadow-md transform transition duration-300 hover:scale-105 hover:shadow-lg hover:rotate-2"
                        >
                            <i className="bx bxl-linkedin text-2xl mr-2"></i> Connect on LinkedIn
                        </a>
                        <a
                            href="/Resume.pdf"
                            className="inline-block py-3 px-6 rounded-lg bg-gray-700 hover:bg-gray-800 text-lg font-medium text-white shadow-md transform transition duration-300 hover:scale-105 hover:shadow-lg hover:rotate-2"
                        >
                            Download Resume
                        </a>
                    </div>

                    {/* Social Media Icons with hover effects */}
                    <div className="flex justify-center md:justify-start space-x-6">
                        <a
                            href="https://github.com/PRIYANSHUSINGH2003"
                            className="text-3xl text-gray-300 hover:text-gray-100 transition duration-300 transform hover:scale-110 hover:rotate-6 hover:text-gray-400"
                        >
                            <i className="bx bxl-github"></i>
                        </a>
                        <a
                            href="https://twitter.com/Hacker127112593"
                            className="text-3xl text-blue-400 hover:text-blue-600 transition duration-300 transform hover:scale-110 hover:rotate-6"
                        >
                            <i className="bx bxl-twitter"></i>
                        </a>
                        <a
                            href="https://www.instagram.com/___priyanshusinghrajawat___/"
                            className="text-3xl text-pink-400 hover:text-pink-600 transition duration-300 transform hover:scale-110 hover:rotate-6"
                        >
                            <i className="bx bxl-instagram"></i>
                        </a>
                        <a
                            href="https://www.linkedin.com/in/priyanshu-singh-0859211b6/"
                            className="text-3xl text-blue-500 hover:text-blue-700 transition duration-300 transform hover:scale-110 hover:rotate-6"
                        >
                            <i className="bx bxl-linkedin"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
