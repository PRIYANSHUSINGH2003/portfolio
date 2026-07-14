import React, { useEffect } from "react";
import Typed from "typed.js";
import ScrollReveal from "scrollreveal";
import developerPhoto from "../assets/developer_Photo.gif";

const Home = () => {
    useEffect(() => {
        // Initialize Typed.js
        const typed = new Typed(".multiple-text", {
            strings: ['Frontend Developer ', 'Backend Developer', 'Programmer', 'Software Engineer', 'YouTuber'],
            typeSpeed: 100,
            backSpeed: 100,
            backDelay: 1000,
            loop: true,
        });

        // Initialize ScrollReveal
        const sr = ScrollReveal({
            distance: "60px",
            duration: 2500,
            delay: 400,
            reset: true,
        });

        sr.reveal('.home-content, .heading', { origin: 'top' });
        sr.reveal('.home-img, .skills-container, .portfolio-box, .contact form', { origin: 'bottom' });
        sr.reveal('.home-content h1, .about-img', { origin: 'left' });
        sr.reveal('.home-content p, .about-content', { origin: 'right' });

        return () => {
            // Cleanup Typed.js instance
            typed.destroy();
        };
    }, []);

    return (
        <section
            id="home"
            className="relative min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col md:flex-row items-center justify-center px-4 py-12"
        >
            {/* Background Shapes */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 absolute top-20 left-10 animate-pulse" />
                <div className="w-48 h-48 bg-pink-500 rounded-full blur-3xl opacity-20 absolute bottom-20 right-10 animate-pulse" />
            </div>

            {/* Content Grid */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center justify-center max-w-7xl mx-auto">
                {/* Left Section */}
                <div className="text-center md:text-left animate__animated animate__fadeIn sm:mt-6">
                    {/* Greeting */}
                    <h3 className="text-lg md:text-xl text-gray-400">
                        Hello, it's me
                    </h3>

                    {/* Name */}
                    <h1 className="text-5xl md:text-7xl font-extrabold mt-4 animate__animated animate__slideInDown">
                        Priyanshu Singh
                    </h1>

                    {/* Role */}
                    <h3 className="text-2xl md:text-3xl mt-4 text-gray-300">
                        And I'm a{" "}
                        <span className="multiple-text text-blue-500 font-semibold"></span>
                    </h3>

                    {/* Description */}
                    <p className="mt-6 max-w-2xl mx-auto text-gray-400 leading-relaxed animate__animated animate__fadeIn">
                        I specialize in creating visually appealing and highly functional web applications. This portfolio showcases my skills, projects, and journey as a developer.
                    </p>

                    {/* Social Media Icons */}
                    <div className="flex justify-center md:justify-start space-x-6 mt-8 animate__animated animate__fadeIn">
                        <a href="https://www.facebook.com/priyanshusingh.rajawat.37" target="_blank" rel="me noopener noreferrer" aria-label="Facebook">
                            <i className="bx bxl-facebook text-3xl hover:text-blue-400 transition" />
                        </a>
                        <a href="https://twitter.com/Hacker127112593" target="_blank" rel="me noopener noreferrer" aria-label="Twitter">
                            <i className="bx bxl-twitter text-3xl hover:text-blue-400 transition" />
                        </a>
                        <a href="https://www.instagram.com/___priyanshusinghrajawat___/" target="_blank" rel="me noopener noreferrer" aria-label="Instagram">
                            <i className="bx bxl-instagram text-3xl hover:text-pink-400 transition" />
                        </a>
                        <a href="https://www.youtube.com/channel/UCN8ii2E7SvSnXS5fQ_JsuZw" target="_blank" rel="me noopener noreferrer" aria-label="YouTube">
                            <i className="bx bxl-youtube text-3xl hover:text-red-400 transition" />
                        </a>
                        <a href="https://www.linkedin.com/in/priyanshu-singh-0859211b6/" target="_blank" rel="me noopener noreferrer" aria-label="LinkedIn">
                            <i className="bx bxl-linkedin text-3xl hover:text-blue-500 transition" />
                        </a>
                        <a href="https://github.com/PRIYANSHUSINGH2003" target="_blank" rel="me noopener noreferrer" aria-label="GitHub">
                            <i className="bx bxl-github text-3xl hover:text-gray-300 transition" />
                        </a>
                    </div>
                    {/* Resume Button */}
                    <a
                        href="/Resume.pdf"
                        className="inline-block mt-8 bg-blue-500 text-lg font-medium px-8 py-4 rounded-md shadow-md hover:bg-blue-600 transition transform hover:scale-105"
                    >
                        Download CV
                    </a>
                </div>

                <div className="relative mt-12 animate__animated animate__fadeIn animate__delay-1s">
                    {/* Developer Image */}
                    <div className="relative flex justify-center items-center mb-4">
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 shadow-xl transform transition duration-500 hover:scale-110 hover:rotate-6 hover:shadow-2xl">
                            <img
                                src={developerPhoto}
                                alt="Priyanshu Singh - Full Stack Developer"
                                loading="eager"
                                fetchpriority="high"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Developer Title and Description */}
                    <div className="text-center mt-6">
                        <h3 className="text-2xl md:text-3xl font-semibold text-gray-300">
                            Priyanshu Singh
                        </h3>
                        <p className="text-lg text-gray-400 mt-2">
                            Passionate Frontend Developer with expertise in creating beautiful and
                            responsive web applications.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;
