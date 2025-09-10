import Section from "./Section";
import { projects } from "../data/projects";

const ProjectsSection: React.FC = () => (
    <Section id="projects" title="Projects">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map(project => (
                <div key={project.title} className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 flex flex-col hover:border-gray-700 transition-colors duration-300">
                    <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-400 mb-4 flex-grow">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tags.map(tag => (
                            <span key={tag} className="bg-gray-800 text-sm text-blue-400 px-2 py-1 rounded">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </Section>
);

export default ProjectsSection;