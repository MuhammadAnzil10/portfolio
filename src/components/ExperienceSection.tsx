import Section from "./Section";
import { experiences } from "../data/experiences";
import BriefcaseIcon from "./icons/BriefCaseIcon";

const ExperienceSection: React.FC = () => (
    <Section id="experience" title="Experience">
        <div className="max-w-3xl mx-auto">
            <div className="relative border-l-2 border-gray-700 ml-2 md:ml-0">
                {experiences.map((exp, index) => (
                    <div key={index} className="mb-10 ml-6">
                        <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-800 rounded-full -left-3 ring-8 ring-gray-900">
                            <BriefcaseIcon className="w-3 h-3 text-blue-400" />
                        </span>
                        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800 ">
                            <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                            <p className="text-md font-normal text-gray-400">{exp.company}</p>
                            <p className="text-sm font-normal text-gray-500 mt-1">{exp.duration} &bull; {exp.location}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </Section>
);

export default ExperienceSection;