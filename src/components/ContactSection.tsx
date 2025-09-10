import Section from "./Section";
import { userDetails } from "../data/userDetails";


const ContactSection: React.FC = () => (
    <Section id="contact" title="Get In Touch">
        <div className="text-center max-w-xl mx-auto">
            <p className="text-gray-300 mb-8">
                I'm currently open to new opportunities. If you have a project in mind or just want to say hi, feel free to reach out.
            </p>
            <a href={`mailto:${userDetails.contact.email}`} className="inline-block bg-blue-600 text-white font-bold px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-lg">
                Contact Me
            </a>
        </div>
    </Section>
);

export default ContactSection;