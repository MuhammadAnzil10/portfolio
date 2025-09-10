import { userDetails } from "../data/userDetails";
import MailIcon from "./icons/MailIcon";
import GithubIcon from "./icons/GithubIcon.tsx";
import LinkedinIcon from "./icons/LinkedinIcon.tsx";

const Footer: React.FC = () => (
  <footer className="bg-gray-900/50 border-t border-gray-800">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500">
      <div className="flex justify-center space-x-6 mb-4">
        <a href={`mailto:${userDetails.contact.email}`} className="text-gray-400 hover:text-white transition-colors duration-300"><MailIcon className="h-6 w-6" /></a>
        <a href={userDetails.contact.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300"><GithubIcon className="h-6 w-6" /></a>
        <a href={userDetails.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300"><LinkedinIcon className="h-6 w-6" /></a>
      </div>
      <p>&copy; {new Date().getFullYear()} {userDetails.name}. All Rights Reserved.</p>
    </div>
  </footer>
);

export default Footer;
