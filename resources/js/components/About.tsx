interface AboutProps {
    description: string;
}

export default function About({ description }: AboutProps) {
    return (
        <section className="fade-in-scroll mb-20" id="about">
            <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 dark:bg-gray-900 dark:ring-white/10">
                <div className="p-12">
                    <h2 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white">About Me</h2>
                    <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>
                </div>
            </div>
        </section>
    );
}
