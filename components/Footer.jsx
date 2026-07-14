import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaInstagram, FaFacebook } from "react-icons/fa"; // Icons from react-icons

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-16 px-4" id="contact">
            <div className="max-w-screen-xl mx-auto text-center">
                <div className="mb-8">
                    <h2 className="text-4xl font-semibold">Let's Connect</h2>
                    <p className="text-lg mt-2">Feel free to reach out for collaborations or just a friendly chat.</p>
                </div>
                <div className="flex justify-center space-x-8 mb-8">
                    <a
                        href="https://github.com/PRIYANSHUSINGH2003"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="GitHub"
                        className="text-3xl text-gray-300 hover:text-blue-500 transition duration-300 transform hover:scale-110"
                    >
                        <FaGithub />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/priyanshu-singh-0859211b6/"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-3xl text-gray-300 hover:text-blue-600 transition duration-300 transform hover:scale-110"
                    >
                        <FaLinkedin />
                    </a>
                    <a
                        href="https://www.facebook.com/priyanshusingh.rajawat.37"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="Facebook"
                        className="text-3xl text-gray-300 hover:text-blue-500 transition duration-300 transform hover:scale-110"
                    >
                        <FaFacebook />
                    </a>
                    <a
                        href="https://www.instagram.com/___priyanshusinghrajawat___/"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="Instagram"
                        className="text-3xl text-gray-300 hover:text-pink-500 transition duration-300 transform hover:scale-110"
                    >
                        <FaInstagram />
                    </a>
                    <a
                        href="https://twitter.com/Hacker127112593"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="Twitter"
                        className="text-3xl text-gray-300 hover:text-blue-400 transition duration-300 transform hover:scale-110"
                    >
                        <FaTwitter />
                    </a>
                    <a
                        href="mailto:priyanshusingh00004@gmail.com"
                        aria-label="Email"
                        className="text-3xl text-gray-300 hover:text-yellow-500 transition duration-300 transform hover:scale-110"
                    >
                        <FaEnvelope />
                    </a>
                </div>

                <div className="text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Priyanshu Singh. All rights reserved.</p>
                    <p className="mt-2">
                        Designed and Developed with ❤️ by <span className="font-semibold text-blue-400">Priyanshu Singh</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
