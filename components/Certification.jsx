import React, { useState } from "react";
import "animate.css"; // Import animate.css
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Certification = () => {
    const certifications = [
        {
            name: "Cognizant Agile Methodology",
            issuingOrganization: "Cognizant",
            date: "March 2023",
            link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Cognizant/ZZswQd6xGydd758vz_Cognizant%20USA_ZqhvBAP2oLimxZG2L_1677389361161_completion_certificate.pdf",
        },
        {
            name: "Google Elements of AI",
            issuingOrganization: "Google",
            date: "August 2023",
            link: "https://certificates.mooc.fi/validate/nq1j7j5pbh",
        },
        {
            name: "BRILLIANCE Software Testing",
            issuingOrganization: "BRILLIANCE",
            date: "June 2023",
            link: "https://www.eduonix.com/certificate/f04c2f43ba",
        },
        {
            name: "AON Undergraduate Virtual Experience",
            issuingOrganization: "AON",
            date: "April 2023",
            link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Aon/6fRgqSMQGpvubAZTr_Aon_ZqhvBAP2oLimxZG2L_1649493964857_completion_certificate.pdf",
        },
        {
            name: "Beginners: HTML and CSS Online Course",
            issuingOrganization: "Learnoverse",
            date: "May 2023",
            link: "https://drive.google.com/file/d/1MBO66BECs_t08rtsuOoluhBKm04yQLEH/view?usp=drive_link",
        },
        {
            name: "Database for Developers: Next Level",
            issuingOrganization: "Oracle'Dev Gym",
            date: "March 2023",
            link: "https://drive.google.com/file/d/1cTgaJ2Z72ccbiWcX7C5wF_0PYZpJx5Oa/view?usp=drive_link",
        },
        {
            name: "CSS3 Course Completion",
            issuingOrganization: "Infosys",
            date: "February 2023",
            link: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_15281000932633230000_shared/1-78c1df06-71da-4f1c-b027-799de4c3dfd2.pdf",
        },
        {
            name: "Introduction of Cybersecurity",
            issuingOrganization: "CISCO",
            date: "January 2023",
            link: "https://www.credly.com/badges/b0bbb55f-18d7-4dcb-95a8-67e5db1a4bda/public_url",
        },
        {
            name: "JavaScript (Intermediate)",
            issuingOrganization: "HackerRank",
            date: "December 2022",
            link: "https://www.hackerrank.com/certificates/ae94ca24c695",
        },
        {
            name: "Python (Base)",
            issuingOrganization: "HackerRank",
            date: "December 2022",
            link: "https://www.hackerrank.com/certificates/76055867a5cf",
        },
        {
            name: "Python for Data Science",
            issuingOrganization: "IBM",
            date: "November 2022",
            link: "https://www.credly.com/badges/b7868d96-2123-44c8-94c2-441349913905/public_url",
        },
        {
            name: "Python101 for Data Science",
            issuingOrganization: "COGNITIVE CLASS.ai",
            date: "November 2022",
            link: "https://courses.cognitiveclass.ai/certificates/f6f74df93c9849dd8e08a01e021fef46",
        },
        {
            name: "Workshop on C Programming",
            issuingOrganization: "Coding Club (TIPS)",
            date: "October 2022",
            link: "https://drive.google.com/file/d/1obSD4fF7dbmItHyRzSXiJ_PYocVZOm53/view?usp=drive_link",
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextCertification = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % certifications.length);
    };

    const prevCertification = () => {
        setCurrentIndex(
            (prevIndex) => (prevIndex - 1 + certifications.length) % certifications.length
        );
    };

    const certs = [
        certifications[(currentIndex - 1 + certifications.length) % certifications.length],
        certifications[currentIndex],
        certifications[(currentIndex + 1) % certifications.length],
    ];

    return (
        <section
            id="certification"
            className="py-20 bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-800 text-white min-h-screen flex flex-col items-center justify-center"
        >
            <h2 className="text-5xl font-bold text-center mb-12 animate__animated animate__fadeIn animate__delay-2s">
                My <span className="text-blue-400">Certifications</span>
            </h2>

            <div className="flex flex-col items-center relative">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:space-x-8 space-y-4 lg:space-y-0 mb-8 w-full px-4 justify-center">
                    {certs.map((cert, index) => (
                        <div
                            key={index}
                            className={`transition-transform transform duration-700 ease-in-out p-6 rounded-xl shadow-2xl bg-gradient-to-r from-indigo-600 to-blue-600 ${
                                index === 1 ? "scale-100" : "scale-95"
                            } hover:scale-105 hover:shadow-xl w-full sm:w-80 mx-auto lg:mx-0 animate__animated animate__fadeIn`}
                        >
                            <h3 className="text-2xl font-semibold mb-4">{cert.name}</h3>
                            <p className="text-sm mb-2">
                                <strong>Issued by:</strong> {cert.issuingOrganization}
                            </p>
                            <p className="text-sm mb-4">
                                <strong>Date:</strong> {cert.date}
                            </p>
                            <a
                                href={cert.link}
                                target="_blank"
                                rel="noreferrer"
                                className="bg-blue-500 hover:bg-blue-400 text-white py-2 px-4 rounded-full transition duration-200"
                            >
                                View Certificate
                            </a>
                        </div>
                    ))}
                </div>

                {/* Navigation Buttons */}
                <div className="flex space-x-4">
                    <button
                        onClick={prevCertification}
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-full transform transition-all duration-300 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-center"
                    >
                        <FaArrowLeft className="text-2xl font-semibold" />
                    </button>
                    <button
                        onClick={nextCertification}
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-full transform transition-all duration-300 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-center"
                    >
                        <FaArrowRight className="text-2xl font-semibold" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Certification;