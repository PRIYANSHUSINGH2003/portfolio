import React, { useState, useEffect } from "react";
import { FaLaptopCode, FaMobileAlt, FaPuzzlePiece, FaPalette, FaCloudSun, FaGamepad, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "animate.css"; // Import animate.css for animation effects
import AnalysisMaster from "../assets/~AnalysisMaster.png";
import chatapp from "../assets/chat-app.png";
import coffeewebsite from "../assets/coffee-website.png";
import colorpickerextension from "../assets/color-picker-extension.png";
import cvgenerator from "../assets/cv-generator.png";
import jokeextension from "../assets/joke-extension.png";
import snakegame from "../assets/snake-game.png";
import WeatherApp from "../assets/WeatherApp.png";
import TodoApp from "../assets/TodoApp.png";
import netfliximg from "../assets/netflix-img.png";
import videoplaylist from "../assets/video-playlist.png";
import mytodoApp from "../assets/mytodoApp.png";
import videoconferenceapp from "../assets/video-conference-app.png";
import aikagglechatapplication from "../assets/ai-kaggle-chat-application.jpeg";
import GamesPlayground from "../assets/GamesPlayground.jpeg";




const Portfolio = () => {
    const projects = [
        {
            title: "AnalysisMaster",
            description: "A data analysis tool that transforms raw data from CSV files into detailed progress reports.",
            link: "https://data-progress-report.streamlit.app/",
            icon: <FaLaptopCode className="text-4xl text-blue-500" />,
            image: AnalysisMaster
        },
        {
            title: "Chat App",
            description: "A real-time chat application built using Node.js, designed for scalability and performance.",
            link: "https://chatapp-lctw.onrender.com/",
            icon: <FaMobileAlt className="text-4xl text-green-500" />,
            image: chatapp
        },
        {
            title: "Coffee Shop Website",
            description: "A fully responsive coffee shop website using HTML, CSS, and JavaScript.",
            link: "https://coffeeshopwebsitedemo.netlify.app/",
            icon: <FaPuzzlePiece className="text-4xl text-orange-500" />,
            image: coffeewebsite
        },
        {
            title: "Color Picker Chrome Extension",
            description: "A Chrome extension to select and manage colors quickly and accurately for designers and developers.",
            link: "https://github.com/PRIYANSHUSINGH2003/Google_Extension-using-color-picker/blob/main/README.md",
            icon: <FaPalette className="text-4xl text-pink-500" />,
            image: colorpickerextension
        },
        {
            title: "CV Generator",
            description: "A tool to generate professional resumes with templates and customization options.",
            link: "https://cv-and-resume-generator.netlify.app/",
            icon: <FaLaptopCode className="text-4xl text-indigo-500" />,
            image: cvgenerator
        },
        {
            title: "Joke Chrome Extension",
            description: "A Chrome extension that brings humor to your browsing experience with customizable jokes.",
            link: "https://github.com/PRIYANSHUSINGH2003/Google-chrome-Jokes/blob/main/README.md",
            icon: <FaGamepad className="text-4xl text-yellow-500" />,
            image: jokeextension
        },
        {
            title: "Web Snake Game",
            description: "A browser-based interactive snake game built using JavaScript, improving front-end and game development skills.",
            link: "https://snakegameportfolio.netlify.app/",
            icon: <FaGamepad className="text-4xl text-red-500" />,
            image: snakegame
        },
        {
            title: "Weather App",
            description: "A weather app that provides real-time weather information with a minimalistic interface.",
            link: "https://weather-detail-api-app.netlify.app/",
            icon: <FaCloudSun className="text-4xl text-teal-500" />,
            image: WeatherApp
        },
        {
            title: "Todo App (Python)",
            description: "A simple Python-based Todo app to manage tasks efficiently.",
            link: "http://hacker0000001.pythonanywhere.com/",
            icon: <FaLaptopCode className="text-4xl text-yellow-600" />,
            image: TodoApp
        },
        {
            title: "Netflix Clone Website",
            description: "A Netflix clone project that mimics the UI and features of Netflix using React.js.",
            link: "https://priyanshusingh2003.github.io/Internship-netflix-clone-website.github.io/",
            icon: <FaLaptopCode className="text-4xl text-red-500" />,
            image: netfliximg
        },
        {
            title: "Video Playlist Website",
            description: "A website for managing and organizing your video playlists, built with JavaScript and HTML.",
            link: "https://video-playlist-0.netlify.app/",
            icon: <FaLaptopCode className="text-4xl text-purple-500" />,
            image: videoplaylist
        },
        {
            title: "My Todo App (React.js)",
            description: "A Todo app built with React.js, allowing users to manage tasks with an intuitive interface.",
            link: "https://mytodo-app-00.netlify.app/",
            icon: <FaMobileAlt className="text-4xl text-blue-500" />,
            image: mytodoApp
        },
        {
            title: "My Video Chat App",
            description: "A video chat app built with React.js for real-time communication and virtual meetings.",
            link: "https://videoconference-website.netlify.app/",
            icon: <FaMobileAlt className="text-4xl text-green-500" />,
            image: videoconferenceapp
        },
        {
            title: "AI Kaggle Chat Application",
            description: "An AI-powered chat app for real-time communication, developed with React.js, Node.js, and AI APIs.",
            link: "https://ai-kaggle-chat-application.onrender.com",
            icon: <FaMobileAlt className="text-4xl text-green-500" />,
            image: aikagglechatapplication// Ensure the variable contains the path to the image
        },
        {
            title: "Games Playground Platform",
            description: "A platform for engaging games, built with React.js and Node.js, offering seamless real-time gameplay.",
            link: "https://games-playground.onrender.com/",
            icon: <FaGamepad className="text-4xl text-yellow-500" />, // Replace with an appropriate gaming icon
            image: GamesPlayground // Ensure this variable holds the correct image path
        }        
        
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const projectsPerPage = 3;

    useEffect(() => {
        const autoSlide = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + projectsPerPage) % projects.length);
        }, 5000); // Automatic slide every 5 seconds

        return () => clearInterval(autoSlide); // Cleanup interval on component unmount
    }, [currentIndex]);

    const nextProjects = () => {
        setCurrentIndex((prevIndex) => (prevIndex + projectsPerPage) % projects.length);
    };

    const prevProjects = () => {
        setCurrentIndex(
            (prevIndex) => (prevIndex - projectsPerPage + projects.length) % projects.length
        );
    };

    return (
        <section id="portfolio" className="py-20 bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-800 text-white">
            <h2 className="text-5xl font-bold text-center mb-12 animate__animated animate__fadeIn">
                My <span className="text-blue-400">Portfolio</span>
            </h2>

            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
                {/* Project cards carousel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.slice(currentIndex, currentIndex + projectsPerPage).map((project, index) => (
                        <div
                            key={index}
                            className="bg-gradient-to-r from-indigo-700 via-purple-600 to-teal-700 p-6 rounded-lg shadow-lg text-center transform transition-all duration-500 hover:scale-105 hover:shadow-2xl animate__animated animate__fadeInUp hover:animate__pulse max-w-xs mx-auto"
                        >
                            {/* Project Image */}
                            <div className="mb-4">
                                <img
                                    src={project.image} // Add your project image here
                                    alt={`${project.title} project screenshot`}
                                    loading="lazy"
                                    className="w-full h-40 object-cover rounded-lg"
                                />
                            </div>

                            {/* Project Icon */}
                            <div className="mb-4">{project.icon}</div>

                            {/* Project Title */}
                            <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>

                            {/* Project Description */}
                            <p className="text-lg mb-4">{project.description}</p>

                            {/* View Project Link */}
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-blue-500 text-white px-4 py-2 rounded-md transition duration-300 hover:bg-blue-600"
                            >
                                View Project
                            </a>
                        </div>
                    ))}
                </div>


                {/* Navigation Buttons */}
                <div className="flex justify-center items-center mt-12">
                    <button
                        onClick={prevProjects}
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-full transform transition-all duration-300 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
                    >
                        <FaArrowLeft className="text-3xl font-semibold" />
                    </button>
                    <button
                        onClick={nextProjects}
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-full transform transition-all duration-300 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-300 mx-6"
                    >
                        <FaArrowRight className="text-3xl font-semibold" />
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Portfolio;
