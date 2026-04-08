import { useRef } from "react"
import { Input } from "../components/Input";
import axios from "axios";
import { BACKEND_URL } from "../config"
import { useNavigate, Link } from "react-router-dom";
import { BrainIcon } from "../icons/Brain";
import toast from "react-hot-toast";

export function Signup() {
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const confirmPasswordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signup() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        const confirmPassword = confirmPasswordRef.current?.value;

        if (!username || !password || !confirmPassword) {
            toast.error("Please fill out all fields");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        const loadingToast = toast.loading("Creating account...");

        try {
            await axios.post(BACKEND_URL + "/api/v1/signup", {
                username,
                password
            });
            toast.success("Account created successfully! Please sign in.", { id: loadingToast });
            navigate("/signin");
        } catch (error) {
            console.error(error);
            toast.error("Signup failed. Username may be taken.", { id: loadingToast });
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
                    <h2 className="text-zinc-100 text-2xl font-bold tracking-tight">Create an account</h2>
                    <p className="text-zinc-500 mt-2 text-sm">Join Brainly to start saving</p>
                </div>

                <div className="space-y-4">
                    <div>
                        <p className="text-zinc-400 text-sm mb-1.5 font-medium ml-1">Username</p>
                        <Input ref={usernameRef} placeholder="Choose a username" />
                    </div>
                    <div>
                        <p className="text-zinc-400 text-sm mb-1.5 font-medium ml-1">Password</p>
                        <Input ref={passwordRef} placeholder="Choose a password" type="password" />
                    </div>
                    <div>
                        <p className="text-zinc-400 text-sm mb-1.5 font-medium ml-1">Confirm Password</p>
                        <Input ref={confirmPasswordRef} placeholder="Confirm your password" type="password" />
                    </div>

                    <div className="pt-4">
                        <button onClick={signup} className="w-full px-4 py-3 bg-orange-600 hover:bg-orange-500 text-zinc-50 rounded-lg font-semibold transition duration-200">
                            Sign Up
                        </button>
                    </div>
                </div>

                <p className="mt-8 text-center text-zinc-500 text-sm">
                    Already have an account? <Link to="/signin" className="text-orange-500 hover:text-orange-400 font-semibold transition">Log in</Link>
                </p>
            </div>
        </div>
    );
}