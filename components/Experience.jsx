import React, { useEffect, useState } from "react";
import IBM from "../assets/IBM.jpg";
import Python_Programming_codSoft from "../assets/Codsoft.jpg";
import Growintern from "../assets/growinter.jpg";
import Uptoskill from "../assets/UptoSkills.jpg";
import OctaNet from "../assets/Octanet.jpg";


const Experience = () => {
    const experiences = [
        {
            duration: "12-06-2023 to 24-07-2023",
            role: "Intern in Frontend Development at IBM",
            task: "Cloned the Netflix website using HTML, CSS, and JavaScript.",
            startDate: new Date("2023-06-12"),
            endDate: new Date("2023-07-24"),
            image: IBM, // Replace with real image URLs
        },
        {
            duration: "05-08-2023 to 05-09-2023",
            role: "Intern in Python Programming at CodSoft",
            task: "Developed a Todo App and enhanced Python development skills.",
            startDate: new Date("2023-08-05"),
            endDate: new Date("2023-09-05"),
            image: Python_Programming_codSoft,
        },
        {
            duration: "10-08-2023 to 10-09-2023",
            role: "Intern in Full Stack Development at Growintern",
            task: "Built E-Commerce and Job Portal websites.",
            startDate: new Date("2023-08-10"),
            endDate: new Date("2023-09-10"),
            image: Growintern,
        },
        {
            duration: "01-08-2023 to 31-10-2023",
            role: "Intern in Web Development at Uptoskill",
            task: "Worked on both front-end and back-end development using React, Node.js, and MongoDB. Contributed to creating user-friendly and scalable web applications and participated in deployment processes.",
            startDate: new Date("2023-08-01"),
            endDate: new Date("2023-10-31"),
            image: Uptoskill,
        },
        {
            duration: "01-08-2023 to 31-10-2023",
            role: "Intern in Web Development at OctaNet",
            task: "Built a Todo list app and a Clone website, refined skills in HTML, CSS, JavaScript, and React, integrated third-party APIs, and worked with Git for version control.",
            startDate: new Date("2023-08-01"),
            endDate: new Date("2023-10-31"),
            image: OctaNet,
        },
    ];

    const calculateProgress = (startDate, endDate) => {
        const today = new Date();
        const totalDuration = endDate - startDate;
        const elapsed = today - startDate;
        const progress = (elapsed / totalDuration) * 100;
        return Math.min(Math.max(progress, 0), 100);
    };

    const [progresses, setProgresses] = useState([]);

    useEffect(() => {
        const progressValues = experiences.map((exp) => {
            return calculateProgress(exp.startDate, exp.endDate);
        });
        setProgresses(progressValues);
    }, []);

    return (
        <section id="Experience" className="py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white">
            <h2 className="text-5xl font-extrabold text-center mb-16 animate__animated animate__fadeIn">
                My <span className="text-blue-400">Experience</span>
            </h2>

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
                {experiences.map((exp, index) => (
                    <div
                        key={index}
                        className="bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700 p-6 rounded-xl shadow-xl transform transition duration-500 hover:scale-105 hover:shadow-2xl animate__animated animate__fadeInUp"
                    >
                        <img
                            src={exp.image}
                            alt={`${exp.role} logo`}
                            loading="lazy"
                            className="w-full h-40 object-cover rounded-md mb-4"
                        />
                        <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                        <p className="text-sm mb-4 text-gray-200">{exp.duration}</p>
                        <p className="text-md text-gray-300 mb-6">{exp.task}</p>

                        <div className="mt-4">
                            <div className="relative pt-1">
                                <div className="flex mb-2 items-center justify-between">
                                    <span className="text-sm font-semibold text-gray-200">Progress</span>
                                    <span className="text-xs text-gray-300">{Math.round(progresses[index])}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div
                                        className="bg-blue-500 h-2.5 rounded-full"
                                        style={{ width: `${progresses[index]}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
