interface Skill {
    name: string;
    level: number;
}

interface SkillsProps {
    skills: Skill[];
    tags: string[];
}

export default function Skills({ skills, tags }: SkillsProps) {
    return (
        <section className="fade-in-scroll mb-20" id="skills">
            <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 dark:bg-gray-900 dark:ring-white/10">
                <div className="p-12">
                    <h2 className="mb-10 text-4xl font-bold text-gray-900 dark:text-white">Skills</h2>
                    <div className="space-y-8">
                        {skills.map((skill) => (
                            <div key={skill.name}>
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="text-lg font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                                    <span className="rounded-full bg-gray-100 px-4 py-1 text-sm font-semibold text-gray-900 dark:bg-gray-800 dark:text-white">
                                        {skill.level}%
                                    </span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-gray-800 to-gray-900 transition-all duration-1000 dark:from-white dark:to-gray-200"
                                        style={{ width: `${skill.level}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-10 flex flex-wrap gap-3">
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="dark:hover:bg-gray-750 rounded-full border border-gray-200 bg-gray-50 px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
