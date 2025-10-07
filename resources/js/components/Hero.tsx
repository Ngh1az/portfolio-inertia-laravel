interface HeroProps {
    name: string;
    title: string;
    avatarUrl: string;
}

export default function Hero({ name, title, avatarUrl }: HeroProps) {
    return (
        <section className="fade-in-scroll relative mb-20 text-center">
            <div className="mx-auto mb-8 h-56 w-56 overflow-hidden rounded-full border-4 border-white shadow-2xl ring-4 ring-black/5 dark:border-gray-900 dark:ring-white/10">
                <img src={avatarUrl} alt={name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" />
            </div>
            <h1 className="mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-6xl font-bold tracking-tight text-transparent dark:from-white dark:via-gray-200 dark:to-white">
                {name}
            </h1>
            <p className="text-2xl font-light tracking-wide text-gray-600 dark:text-gray-400">{title}</p>
        </section>
    );
}
