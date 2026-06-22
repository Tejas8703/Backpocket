import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { Card } from "../components/Card";

interface Content {
    _id: string;
    title: string;
    link: string;
    type: string;
    description?: string;
}

export function SharedLibrary() {
    const { shareLink } = useParams();
    const [contents, setContents] = useState<Content[]>([]);
    const [username, setUsername] = useState("");
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get(`${BACKEND_URL}/api/v1/share/${shareLink}`)
            .then((res) => {
                setContents(res.data.content);
                setUsername(res.data.username);
                setLoading(false);
            })
            .catch(() => {
                setError(true);
                setLoading(false);
            });
    }, [shareLink]);

    if (loading) {
        return (
            <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400 font-outfit">
                Loading...
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-zinc-400 font-outfit gap-4">
                <p className="text-xl">This shared library doesn't exist or has been removed.</p>
                <Link to="/" className="text-orange-500 hover:text-orange-400 font-semibold transition">
                    ← Go Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-200 font-outfit">
            <div className="max-w-6xl mx-auto p-8">
                <div className="flex justify-between items-center mb-10 bg-zinc-900/40 px-8 py-5 rounded-2xl border border-zinc-800/60">
                    <div>
                        <h1 className="text-2xl font-bold text-zinc-100 tracking-tight">
                            {username}'s Library
                        </h1>
                        <p className="text-zinc-500 text-sm mt-1">Shared publicly via Brainly</p>
                    </div>
                    <Link to="/">
                        <button className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-zinc-50 rounded-lg font-medium transition duration-200">
                            Create Your Own
                        </button>
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {contents.map((c) => (
                        <Card key={c._id} title={c.title} link={c.link} type={c.type} description={c.description} />
                    ))}
                </div>
            </div>
        </div>
    );
}
