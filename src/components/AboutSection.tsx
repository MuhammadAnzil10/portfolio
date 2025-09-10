import Section from "./Section";
import { userDetails } from "../data/userDetails";

const AboutSection: React.FC = () => (
    <Section id="about" title="About Me">
        <p className="max-w-3xl mx-auto text-center text-gray-300 text-lg leading-relaxed">
            {userDetails.about}
        </p>
    </Section>
);

export default AboutSection;