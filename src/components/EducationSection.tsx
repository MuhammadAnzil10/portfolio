import Section from "./Section";
import { education } from "../data/education";
import GraduationCapIcon from "./icons/GraduationCapIcon";

const EducationSection: React.FC = () => (
    <Section id="education" title="Education">
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
                <div key={index} className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 flex items-center">
                    <div className="mr-4">
                        <span className="flex items-center justify-center w-12 h-12 bg-gray-800 rounded-full ring-4 ring-gray-900">
                            <GraduationCapIcon className="w-6 h-6 text-blue-400" />
                        </span>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                        <p className="text-md text-gray-400">{edu.institution}</p>
                    </div>
                </div>
            ))}
        </div>
    </Section>
);

export default EducationSection;