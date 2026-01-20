import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Loader2, Lock, ArrowRight, User } from "lucide-react";
import { toast } from "sonner";

export const LoginModal = () => {
    const { login, register } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (isLogin) {
                const success = await login(email, password);
                if (success) {
                    toast.success("Welcome back!");
                } else {
                    toast.error("Invalid credentials.");
                }
            } else {
                if (!name.trim()) {
                    toast.error("Name is required");
                    setIsLoading(false);
                    return;
                }
                const success = await register(name, email, password);
                if (success) {
                    toast.success("Account created successfully!");
                } else {
                    toast.error("Registration failed. Email might be taken.");
                }
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[600px] p-4">
            <div className="relative w-full max-w-md">
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>

                <div className="relative bg-[#1A1F2C]/80 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 shadow-2xl overflow-hidden">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-emerald-400/20 to-teal-400/10 rounded-2xl mb-4 border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
                            <Lock className="w-6 h-6 text-emerald-400" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
                            {isLogin ? "Welcome Back" : "Create Account"}
                        </h2>
                        <p className="text-gray-400 text-sm">
                            {isLogin ? "Sign in to manage your creator profile" : "Join the community of creators"}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {!isLogin && (
                            <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2">
                                <Label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Full Name</Label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                        <User className="h-4 w-4 text-gray-500 group-focus-within:text-emerald-500 transition-colors" />
                                    </div>
                                    <Input
                                        type="text"
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="pl-10 bg-[#0F1219]/50 border-white/10 text-white focus:ring-emerald-500/50 focus:border-emerald-500/50 h-12 rounded-xl transition-all"
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Email</Label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                    <User className="h-4 w-4 text-gray-500 group-focus-within:text-emerald-500 transition-colors" />
                                </div>
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="pl-10 bg-[#0F1219]/50 border-white/10 text-white focus:ring-emerald-500/50 focus:border-emerald-500/50 h-12 rounded-xl transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Password</Label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                    <Lock className="h-4 w-4 text-gray-500 group-focus-within:text-emerald-500 transition-colors" />
                                </div>
                                <Input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="pl-10 bg-[#0F1219]/50 border-white/10 text-white focus:ring-emerald-500/50 focus:border-emerald-500/50 h-12 rounded-xl transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <div className="pt-2">
                            <Button 
                                type="submit" 
                                className="w-full h-12 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-base rounded-xl shadow-lg shadow-emerald-500/20 transition-all duration-300 transform hover:scale-[1.02]" 
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <span className="flex items-center gap-2">
                                        {isLogin ? "Sign In" : "Sign Up"} <ArrowRight className="w-4 h-4" />
                                    </span>
                                )}
                            </Button>
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-xs text-gray-500">
                            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                            <span 
                                onClick={() => setIsLogin(!isLogin)}
                                className="text-emerald-400 hover:text-emerald-300 cursor-pointer font-medium transition-colors"
                            >
                                {isLogin ? "Sign Up" : "Sign In"}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
