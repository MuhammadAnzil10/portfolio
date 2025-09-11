import { userDetails } from "../data/userDetails.ts";
import MailIcon from "./icons/MailIcon.tsx";
import GithubIcon from "./icons/GithubIcon.tsx";
import LinkedinIcon from "./icons/LinkedinIcon.tsx";
import { useState } from "react";

const HeroSection: React.FC = () => 
{
  const [isView, setIsView] = useState(false)
   return (
 
 <section id="home" className="min-h-screen flex items-center justify-center pt-16">
    <div className="text-center">
       <img
        src="/profile_pic.png"
        alt="Muhammad Anzil"
        className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-gray-700 shadow-lg contain-style"
      />
      <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
        {userDetails.name}
      </h1>
      <p className="mt-4 text-xl md:text-2xl font-light text-gray-300">
        {userDetails.jobTitle}
      </p>
      <div className="mt-8 flex justify-center space-x-6">
          <a href={`mailto:${userDetails.contact.email}`} className="text-gray-400 hover:text-white transition-colors duration-300"><MailIcon className="h-6 w-6" /></a>
          <a href={userDetails.contact.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300"><GithubIcon className="h-6 w-6" /></a>
          <a href={userDetails.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300"><LinkedinIcon className="h-6 w-6" /></a>
      </div>
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
        <a href="#projects" className="w-full sm:w-auto inline-block bg-gray-800 text-white font-semibold px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors duration-300 shadow-lg">
            View My Work
        </a>
        <button className="w-full cursor-pointer sm:w-auto inline-block border-2 border-blue-500 text-blue-400 font-semibold px-8 py-3 rounded-lg hover:bg-blue-500 hover:text-white transition-colors duration-300 shadow-lg"
        onClick={()=>setIsView(!isView)}
        >
            View Resume
        </button>
      </div>
    </div>
     {/* Modal */}
      {isView && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setIsView(false)}
        >
          <div
            className="bg-white w-11/12 md:w-3/4 lg:w-2/3 xl:w-1/2 h-5/6 rounded-lg shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside PDF
          >
            <iframe
              src="/muhammad_anzil_resume.pdf"
              title="Resume"
              className="w-full h-full"
            />
          </div>
        </div>
      )}
  </section>
);

}


export default HeroSection;
