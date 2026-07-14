import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa"; // Importing icons for better toggle visuals

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen((prev) => !prev);
    };

    return (
        <header className="bg-gray-900 text-white py-4 px-6 w-full shadow-lg fixed top-0 z-50">
            <div className="flex justify-between items-center max-w-7xl mx-auto">
                {/* Logo Section */}
                <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 hover:text-blue-400 transition-all duration-300 ease-in-out">
                    Priyanshu Singh
                </span>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-8 font-medium">
                    <a href="#home" className="hover:text-blue-400 transition-colors duration-300">
                        Home
                    </a>
                    <a href="#myIntro" className="hover:text-blue-400 transition-colors duration-300">
                        My Intro
                    </a>
                    <a href="#Experience" className="hover:text-blue-400 transition-colors duration-300">
                        Experience
                    </a>
                    <a href="#skills" className="hover:text-blue-400 transition-colors duration-300">
                        Skills
                    </a>
                    <a href="#achievement" className="hover:text-blue-400 transition-colors duration-300">
                        Achievements
                    </a>
                    <a href="#portfolio" className="hover:text-blue-400 transition-colors duration-300">
                        Portfolio
                    </a>
                    <a href="#certification" className="hover:text-blue-400 transition-colors duration-300">
                        Certification
                    </a>
                    <a href="#contact" className="hover:text-blue-400 transition-colors duration-300">
                        Contact
                    </a>
                </nav>

                {/* Mobile Menu Toggle Button */}
                <button
                    className="text-2xl md:hidden text-white hover:text-blue-400 transition-all duration-300"
                    onClick={toggleMenu}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <div
                className={`fixed inset-0 bg-gray-900 bg-opacity-95 transform transition-transform duration-500 ease-in-out ${
                    menuOpen ? "translate-x-0" : "translate-x-full"
                } flex flex-col items-center justify-center space-y-8 z-40`}
            >
                <button
                    className="absolute top-6 right-6 text-2xl text-white hover:text-blue-400 transition-all duration-300"
                    onClick={toggleMenu}
                >
                    <FaTimes />
                </button>
                <a
                    href="#home"
                    className="text-xl font-semibold hover:text-blue-400 transition-colors duration-300"
                    onClick={toggleMenu}
                >
                    Home
                </a>
                <a
                    href="#myIntro"
                    className="text-xl font-semibold hover:text-blue-400 transition-colors duration-300"
                    onClick={toggleMenu}
                >
                    My Intro
                </a>
                <a
                    href="#Experience"
                    className="text-xl font-semibold hover:text-blue-400 transition-colors duration-300"
                    onClick={toggleMenu}
                >
                    Experience
                </a>
                <a
                    href="#skills"
                    className="text-xl font-semibold hover:text-blue-400 transition-colors duration-300"
                    onClick={toggleMenu}
                >
                    Skills
                </a>
                <a
                    href="#achievement"
                    className="text-xl font-semibold hover:text-blue-400 transition-colors duration-300"
                    onClick={toggleMenu}
                >
                    Achievements
                </a>
                <a
                    href="#portfolio"
                    className="text-xl font-semibold hover:text-blue-400 transition-colors duration-300"
                    onClick={toggleMenu}
                >
                    Portfolio
                </a>
                <a
                    href="#certification"
                    className="text-xl font-semibold hover:text-blue-400 transition-colors duration-300"
                    onClick={toggleMenu}
                >
                    Certification
                </a>
                <a
                    href="#contact"
                    className="text-xl font-semibold hover:text-blue-400 transition-colors duration-300"
                    onClick={toggleMenu}
                >
                    Contact
                </a>
            </div>
        </header>
    );
};

export default Header;
