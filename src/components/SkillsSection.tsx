import Section from "./Section";
import { categories } from "../constants/categories";
import { skills } from "../data/skills";

const SkillsSection: React.FC = () => {
  const categorizedSkills = categories.map((category) => ({
    category,
    skills: skills.filter((skill) => skill.category === category),
  }));

  return (
    <Section id="skills" title="Technical Skills">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categorizedSkills.map(({ category, skills }) => (
          <div
            key={category}
            className="bg-gray-900/50 p-6 rounded-lg border border-gray-800"
          >
            <h3 className="text-xl font-semibold text-white mb-4">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="bg-gray-800 text-gray-300 text-sm font-medium px-3 py-1 rounded-full"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default SkillsSection;
