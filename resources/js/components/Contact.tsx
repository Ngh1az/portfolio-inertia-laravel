import { useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

interface ContactProps {
    flash?: { success?: string };
}

export default function Contact({ flash }: ContactProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        message: '',
    });

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => {
                reset();
                const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
                contacts.push({ ...data, timestamp: new Date().toISOString() });
                localStorage.setItem('contacts', JSON.stringify(contacts));
            },
        });
    };

    return (
        <section className="fade-in-scroll mb-20" id="contact">
            <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 dark:bg-gray-900 dark:ring-white/10">
                <div className="p-12">
                    <h2 className="mb-10 text-4xl font-bold text-gray-900 dark:text-white">Get In Touch</h2>

                    {flash?.success && (
                        <div className="mb-8 rounded-2xl border border-gray-200 bg-gray-50 p-5 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
                            {flash.success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full rounded-xl border-0 bg-gray-50 px-5 py-4 text-gray-900 ring-1 ring-gray-200 transition-shadow focus:ring-2 focus:ring-gray-900 focus:outline-none dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:focus:ring-white"
                                required
                            />
                            {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
                        </div>

                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full rounded-xl border-0 bg-gray-50 px-5 py-4 text-gray-900 ring-1 ring-gray-200 transition-shadow focus:ring-2 focus:ring-gray-900 focus:outline-none dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:focus:ring-white"
                                required
                            />
                            {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Message
                            </label>
                            <textarea
                                id="message"
                                value={data.message}
                                onChange={(e) => setData('message', e.target.value)}
                                rows={5}
                                className="w-full rounded-xl border-0 bg-gray-50 px-5 py-4 text-gray-900 ring-1 ring-gray-200 transition-shadow focus:ring-2 focus:ring-gray-900 focus:outline-none dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:focus:ring-white"
                                required
                            />
                            {errors.message && <p className="mt-2 text-sm text-red-600">{errors.message}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-xl bg-gray-900 px-8 py-4 font-semibold text-white transition-all hover:bg-gray-800 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                        >
                            {processing ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
