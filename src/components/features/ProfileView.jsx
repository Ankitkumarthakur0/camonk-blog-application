import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useBlogs, useCreateBlog, useUpdateBlog } from "../../hooks/useBlogs";
import { LoginModal } from "./LoginModal";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { toast } from "sonner";
import { Instagram, Linkedin, X, TrendingUp, TrendingDown, Eye, Users, Clock, DollarSign, Send, Loader2 } from "lucide-react";

export const ProfileView = () => {
    const { user, isAuthenticated } = useAuth();
    const { data: blogs } = useBlogs();
    const { mutate: createBlog, isPending: isCreating } = useCreateBlog();
    const { mutate: updateBlog } = useUpdateBlog();

    const [draftIdea, setDraftIdea] = useState("");

    if (!isAuthenticated) return <LoginModal />;
    if (!user) return null;

    const userBlogs = blogs?.filter(blog => blog.authorId === user.id) || [];

    userBlogs.sort((a, b) => {
        if (a.status === b.status) return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        return a.status === "Published" ? -1 : 1;
    });

    const handleQuickDraft = () => {
        if (!draftIdea.trim()) return;

        createBlog({
            title: draftIdea,
            description: "Draft created via Quick Draft",
            content: "Start writing your masterpiece...",
            category: ["Draft"],
            coverImage: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
            author: user.name,
            authorImage: user.avatar,
            authorId: user.id,
            status: "Draft"
        }, {
            onSuccess: () => {
                toast.success("Draft saved!");
                setDraftIdea("");
            },
            onError: () => toast.error("Failed to save draft")
        });
    };

    const handleToggleStatus = (id, currentStatus) => {
        const newStatus = currentStatus === "Published" ? "Draft" : "Published";
        updateBlog({ id, data: { status: newStatus } }, {
            onSuccess: () => toast.success(`Blog ${newStatus === "Published" ? "Published" : "Unpublished"}`)
        });
    };

    return (
        <div className="flex flex-col md:flex-row gap-6 p-4">
            <div className="w-full md:w-80 shrink-0 flex flex-col items-center bg-[#1A1F2C] rounded-3xl p-8 shadow-xl text-center h-fit border border-white/5 sticky top-24">
                <div className="relative mb-6">
                    <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-purple-500 to-pink-500">
                        <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-full h-full rounded-full object-cover border-4 border-[#1A1F2C]"
                        />
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
                <p className="text-gray-400 text-sm mb-6 max-w-[200px]">{user.bio}</p>

                <div className="flex gap-4 mb-8">
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-pink-500/10 text-pink-500 hover:bg-pink-500/20 transition-colors">
                        <Instagram className="w-5 h-5" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors">
                        <X className="w-5 h-5" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 transition-colors">
                        <Linkedin className="w-5 h-5" />
                    </a>
                </div>

                <div className="w-full">
                    <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-bold shadow-lg shadow-indigo-500/20 mb-4">
                        Top Writer 2026
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatsCard label="Total Views" value={user.stats.totalViews.toLocaleString()} trend="+12%" positive icon={<Eye className="w-4 h-4 text-emerald-400" />} />
                    <StatsCard label="Subscribers" value={user.stats.subscribers.toLocaleString()} trend="+1%" positive icon={<Users className="w-4 h-4 text-blue-400" />} />
                    <StatsCard label="Avg. Read Time" value={`${user.stats.avgReadTime} min`} trend="-2%" positive={false} icon={<Clock className="w-4 h-4 text-orange-400" />} />
                    <StatsCard label="Earnings" value={`$${user.stats.earnings.toFixed(2)}`} trend="+18%" positive icon={<DollarSign className="w-4 h-4 text-purple-400" />} />
                </div>

                <div className="bg-[#1A1F2C] rounded-3xl p-6 border border-white/5">
                    <h3 className="text-lg font-bold text-white mb-6">Content Management</h3>
                    <div className="space-y-4 max-h-60 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700">
                        {userBlogs.length === 0 ? (
                            <p className="text-gray-500 italic text-sm">No blogs found. Create one!</p>
                        ) : (
                            userBlogs.map((blog) => (
                                <ContentRow
                                    key={blog.id}
                                    status={blog.status}
                                    title={blog.title}
                                    meta={`${blog.category.join(", ")}  ${new Date(blog.createdAt).toLocaleDateString()}`}
                                    isPublished={blog.status === "Published"}
                                    onToggle={() => handleToggleStatus(blog.id, blog.status)}
                                />
                            ))
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-[#1A1F2C] rounded-3xl p-6 border border-white/5 flex flex-col">
                        <h3 className="text-lg font-bold text-white mb-4">Audience Insights</h3>
                        <div className="flex-1 min-h-[150px] relative flex items-end px-2 pb-2">
                            <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                                <path d="M0,35 Q10,32 20,25 T40,20 T60,5 T80,20 T100,25" fill="none" stroke="#10b981" strokeWidth="2" className="drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                <path d="M0,35 L100,35" stroke="#374151" strokeWidth="0.5" />
                            </svg>
                        </div>
                        <div className="mt-4 p-4 bg-[#6366f1]/20 rounded-xl border border-[#6366f1]/30">
                            <p className="text-xs text-[#a5b4fc] leading-relaxed">
                                <span className="font-bold text-[#818cf8]">Insight:</span> Your audience is most active around 6 PM.
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#1A1F2C] rounded-3xl p-6 border border-white/5">
                        <h3 className="text-lg font-bold text-white mb-4">Quick Draft</h3>
                        <div className="space-y-4">
                            <Input
                                placeholder="Jot down your ideas..."
                                value={draftIdea}
                                onChange={(e) => setDraftIdea(e.target.value)}
                                className="bg-[#13161c] border-white/5 text-gray-300 h-10 border-none focus-visible:ring-1 focus-visible:ring-emerald-500"
                            />
                            <div className="bg-[#13161c] p-4 rounded-xl border border-white/5 min-h-[100px] text-gray-500 text-sm italic">
                                Start writing...
                            </div>
                            <div className="flex justify-end">
                                <Button size="sm" onClick={handleQuickDraft} disabled={!draftIdea.trim() || isCreating} className="bg-emerald-500 text-black hover:bg-emerald-600 disabled:opacity-50">
                                    {isCreating ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
                                    Save Draft
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatsCard = ({ label, value, trend, positive, icon }) => (
    <div className="bg-[#1A1F2C] p-5 rounded-2xl border border-white/5">
        <div className="flex justify-between items-start mb-2">
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">{label}</span>
            {icon}
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <span className="text-2xl font-bold text-white break-all">{value}</span>
            <div className={`flex items-center text-xs font-bold ${positive ? 'text-emerald-500' : 'text-rose-500'} shrink-0`}>
                {positive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {trend}
            </div>
        </div>
    </div>
);

const ContentRow = ({ status, title, meta, isPublished = false, onToggle }) => (
    <div className="flex items-center justify-between p-4 bg-[#13161c] rounded-xl border border-white/5 hover:border-white/10 transition-colors group">
        <div className="flex items-center gap-4">
            <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${isPublished ? 'bg-emerald-500/10 text-emerald-500' : 'bg-gray-500/10 text-gray-400'}`}>
                {status}
            </span>
            <div>
                <h4 className="text-white font-medium text-sm group-hover:text-emerald-400 transition-colors">{title}</h4>
                <p className="text-gray-500 text-xs mt-0.5">{meta}</p>
            </div>
        </div>
        <button onClick={onToggle} className={`w-10 h-6 rounded-full p-1 transition-colors cursor-pointer ${isPublished ? 'bg-emerald-500' : 'bg-gray-700'}`}>
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${isPublished ? 'translate-x-4' : 'translate-x-0'}`} />
        </button>
    </div>
);
