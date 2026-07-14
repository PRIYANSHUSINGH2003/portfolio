import React from "react";
import { FaTrophy, FaMedal, FaCodeBranch } from "react-icons/fa"; // Importing icons
import "animate.css"; // Import animate.css for animation effects

const Achievement = () => {
    const achievements = [
        {
            icon: <FaTrophy className="text-4xl text-yellow-500" />,
            text: "Ranked 285 in Newton School coding contest.",
        },
        {
            icon: <FaMedal className="text-4xl text-green-600" />,
            text: "Third place in web development competition at college.",
        },
        {
            icon: <FaCodeBranch className="text-4xl text-blue-500" />,
            text: "Developed a full-stack e-commerce site during an internship.",
        },
    ];

    return (
        <section
            id="achievement"
            className="py-20 bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-800 text-white"
        >
            <h2 className="text-5xl font-bold text-center mb-12 animate__animated animate__fadeIn">
                My <span className="text-blue-400">Achievements</span>
            </h2>

            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {achievements.map((achievement, index) => (
                        <div
                            key={index}
                            className="bg-gradient-to-r from-indigo-700 via-purple-600 to-teal-700 p-8 rounded-lg shadow-lg text-center transform transition duration-500 hover:scale-105 hover:shadow-2xl animate__animated animate__fadeInUp"
                        >
                            <div className="mb-4">{achievement.icon}</div>
                            <p className="text-xl font-semibold">{achievement.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievement;
