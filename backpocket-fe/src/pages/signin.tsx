import { useRef } from "react";
import { Input } from "../components/Input";
import axios from "axios"
import { BACKEND_URL } from "../config";
import { useNavigate, Link } from "react-router-dom";
import { BrainIcon } from "../icons/Brain";
import toast from "react-hot-toast";

export function Signin() {
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signin() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;

        if (!username || !password) {
            toast.error("Please enter both username and password");
            return;
        }

        const loadingToast = toast.loading("Signing in...");

        try {
            const response = await axios.post(BACKEND_URL + "/api/v1/signin", {
                username,
                password
            })
            const jwt = response.data.token;
            localStorage.setItem("token", jwt);
            toast.success("Welcome back!", { id: loadingToast });
            navigate("/dashboard")
        } catch (error) {
            console.error(error);
            toast.error("Invalid credentials. Please try again.", { id: loadingToast });
        }
    }


    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col justify-center items-center font-outfit px-4">
            <Link to="/" className="absolute top-8 left-8 text-zinc-400 hover:text-white transition flex items-center gap-2">
                ← Back
            </Link>

            <div className="w-full max-w-md p-8 border border-zinc-800 bg-zinc-900/50 rounded-xl shadow-2xl animate-fade-in-up">
                <div className="flex flex-col items-center mb-8">
                    <div className="text-orange-500 mb-4 scale-150">
                        <BrainIcon />
                    </div>
                    <h2 className="text-zinc-100 text-2xl font-bold tracking-tight">Access Your Brainly</h2>
                    <p className="text-zinc-500 mt-2 text-sm">Enter your credentials to continue</p>
                </div>

                <div className="space-y-5">
                    <div>
                        <p className="text-zinc-400 text-sm mb-1.5 font-medium ml-1">Username</p>
                        <Input ref={usernameRef} placeholder="Enter your username" />
                    </div>
                    <div>
                        <p className="text-zinc-400 text-sm mb-1.5 font-medium ml-1">Password</p>
                        <Input ref={passwordRef} placeholder="Enter your password" type="password" />
                    </div>

                    <div className="pt-2">
                        <button onClick={signin} className="w-full px-4 py-3 bg-orange-600 hover:bg-orange-500 text-zinc-50 rounded-lg font-semibold transition duration-200">
                            Secure Sign In
                        </button>
                    </div>
                </div>

                <p className="mt-8 text-center text-zinc-500 text-sm">
                    New to Brainly? <Link to="/signup" className="text-orange-500 hover:text-orange-400 font-semibold transition">Create an account</Link>
                </p>
            </div>
        </div>
    );
}
