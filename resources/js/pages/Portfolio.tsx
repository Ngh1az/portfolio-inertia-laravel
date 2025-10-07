import About from '@/components/About';
import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import ThemeToggle from '@/components/ThemeToggle';
import { useScrollAnimation, useTheme } from '@/hooks/useTheme';
import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    githubUrl: string;
}

interface Skill {
    name: string;
    level: number;
}

interface PortfolioProps {
    flash?: { success?: string };
}

export default function Portfolio({ flash }: PortfolioProps) {
    const { theme, toggleTheme } = useTheme();
    const [isVisible, setIsVisible] = useState(false);

    useScrollAnimation();

    useEffect(() => {
        setTimeout(() => setIsVisible(true), 100);
    }, []);

    const skills: Skill[] = [
        { name: 'JavaScript/TypeScript', level: 90 },
        { name: 'React & Inertia.js', level: 85 },
        { name: 'Laravel & PHP', level: 80 },
        { name: 'Tailwind CSS', level: 88 },
        { name: 'Node.js', level: 75 },
        { name: 'Git & GitHub', level: 85 },
    ];

    const tags = ['HTML', 'CSS', 'Docker', 'REST API', 'MySQL', 'PostgreSQL', 'JavaScript', 'TypeScript'];

    const projects: Project[] = [
        {
            id: 1,
            title: 'chat-bot-llama',
            description:
                'A full-stack chatbot application built with Laravel and React. Features include user authentication, real-time messaging, and AI integration.',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
            githubUrl: 'https://github.com/Ngh1az/chat-bot-llama',
        },
        {
            id: 2,
            title: 'portfolio',
            description: 'Real-time collaborative portfolio application with drag-and-drop interface using React and WebSockets.',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
            githubUrl: 'https://github.com/Ngh1az/portfolio-inertia-laravel',
        },
        {
            id: 3,
            title: 'my-3rd-app',
            description: 'Content management system for portfolios with theme customization and blog functionality built with Laravel.',
            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
            githubUrl: 'https://github.com/Ngh1az/my-3rd-app',
        },
    ];

    return (
        <>
            <Head title="Portfolio">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=inter:300,400,500,600,700" rel="stylesheet" />
            </Head>

            <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'dark' : ''}`}>
                <div className="fixed inset-0 -z-10 bg-white dark:bg-black" />
                <div
                    className="fixed inset-0 -z-10 opacity-[0.03] dark:opacity-[0.02]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />

                <ThemeToggle theme={theme} onToggle={toggleTheme} />

                <div
                    className={`mx-auto max-w-6xl px-6 py-16 transition-opacity duration-1000 sm:px-8 lg:px-12 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                    <Hero
                        name="Nghãi"
                        title="Full Stack Developer"
                        avatarUrl="https://blog.routinehub.co/content/images/size/w2000/2023/02/openAI-chat-gpt-1.jpg"
                    />

                    <About description="I'm a passionate full-stack developer with expertise in modern web technologies. I love building elegant solutions to complex problems and creating seamless user experiences. With a strong foundation in both frontend and backend development, I specialize in Laravel, React, and building scalable applications." />

                    <Skills skills={skills} tags={tags} />

                    <Projects projects={projects} />

                    <Contact flash={flash} />

                    <footer className="mt-20 border-t border-gray-200 pt-10 text-center text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
                        <p>&copy; {new Date().getFullYear()} Nghãi. All rights reserved.</p>
                    </footer>
                </div>
            </div>

            <style>{`
                .fade-in-scroll {
                    opacity: 0;
                    transform: translateY(30px);
                    transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
                                transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .fade-in-scroll.visible {
                    opacity: 1;
                    transform: translateY(0);
                }
            `}</style>
        </>
    );
}
