import { useRouter } from 'next/router';

export default function BlogPost() {
    const router = useRouter();
    const { slug } = router.query;

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
                Blog Post is:- {slug}
            </h1><br />
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                This is the content of the blog post with the slug: {slug}. Here you can add more details about the post, such as the author, date, and the main content.
            </p>
        </div>
    );
}