import { userDetails } from "../data/userDetails.ts";
import MailIcon from "./icons/MailIcon.tsx";
import GithubIcon from "./icons/GithubIcon.tsx";
import LinkedinIcon from "./icons/LinkedinIcon.tsx";

const HeroSection: React.FC = () => (
  <section id="home" className="min-h-screen flex items-center justify-center pt-16">
    <div className="text-center">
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
      <a href="#projects" className="mt-12 inline-block bg-gray-800 text-white font-semibold px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors duration-300 shadow-lg">
        View My Work
      </a>
    </div>
  </section>
);

export default HeroSection;
