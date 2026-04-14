export default function Contact() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
                Contact Us
            </h1><br />
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                If you have any questions or inquiries, feel free to reach out to us at
                <a href="mailto:info@company.com" className="text-blue-500 hover:underline">
                    info@company.com
                </a>
            </p>
        </div>
    );
}