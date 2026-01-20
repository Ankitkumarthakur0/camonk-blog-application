import { Badge } from "../ui/badge";
import { Copy, Twitter, Linkedin, Facebook, Clock, User, Calendar } from "lucide-react";
import { toast } from "sonner";

export const BlogDetailView = ({ blog }) => {
    const shareUrl = window.location.href;

    const handleShare = (platform) => {
        let url = "";
        switch (platform) {
            case "twitter":
                url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(shareUrl)}`;
                break;
            case "linkedin":
                url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
                break;
            case "facebook":
                url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
                break;
            case "copy":
                navigator.clipboard.writeText(shareUrl);
                toast.success("Link copied to clipboard!");
                return;
        }
        if (url) window.open(url, "_blank");
    };

    return (
        <article className="max-w-4xl mx-auto p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both">
            <div className="flex flex-wrap gap-2 mb-6">
                {blog.category.map((cat) => (
                    <span key={cat} className="text-xs font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                        {cat}
                    </span>
                ))}
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight tracking-tight">
                {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 mb-10 text-gray-400 text-sm font-medium border-y border-white/5 py-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-black font-bold text-xs capitalize">
                        {blog.author[0]}
                    </div>
                    <span>{blog.author}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-500" />
                    <span>{new Date(blog.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-500" />
                    <span>5 min read</span>
                </div>
            </div>

            <div className="aspect-[21/9] rounded-[40px] overflow-hidden mb-12 border border-white/10 shadow-2xl group">
                <img 
                    src={blog.coverImage} 
                    alt={blog.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
            </div>

            <div className="prose prose-invert prose-emerald max-w-none">
                <p className="text-xl text-gray-300 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6">
                    {blog.description}
                </p>
                <div className="text-gray-400 leading-relaxed space-y-6 text-lg">
                    {blog.content.split("\n\n").map((para, i) => (
                        <p key={i}>{para}</p>
                    ))}
                </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/5">
                <h3 className="text-white font-bold mb-6 text-lg flex items-center gap-2">
                    Share this article
                    <div className="h-px bg-white/10 flex-1 ml-4" />
                </h3>
                <div className="flex gap-4">
                    <ShareButton icon={<Twitter className="w-5 h-5" />} onClick={() => handleShare("twitter")} label="Twitter" />
                    <ShareButton icon={<Linkedin className="w-5 h-5" />} onClick={() => handleShare("linkedin")} label="LinkedIn" />
                    <ShareButton icon={<Facebook className="w-5 h-5" />} onClick={() => handleShare("facebook")} label="Facebook" />
                    <ShareButton icon={<Copy className="w-5 h-5" />} onClick={() => handleShare("copy")} label="Copy Link" />
                </div>
            </div>
        </article>
    );
};

const ShareButton = ({ icon, onClick, label }) => (
    <button 
        onClick={onClick}
        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 text-gray-400 hover:bg-emerald-500 hover:text-black transition-all duration-300 font-bold text-sm border border-white/10 hover:border-emerald-500 group"
    >
        {icon}
        <span>{label}</span>
    </button>
);

export const BlogDetailViewSkeleton = () => (
    <div className="max-w-4xl mx-auto p-8 animate-pulse">
        <div className="h-6 w-24 bg-white/5 rounded-full mb-6" />
        <div className="h-12 w-3/4 bg-white/5 rounded-2xl mb-4" />
        <div className="h-12 w-1/2 bg-white/5 rounded-2xl mb-8" />
        <div className="h-10 w-full bg-white/5 rounded-2xl mb-12" />
        <div className="aspect-[21/9] w-full bg-white/5 rounded-[40px] mb-12" />
        <div className="space-y-4">
            <div className="h-4 w-full bg-white/5 rounded" />
            <div className="h-4 w-full bg-white/5 rounded" />
            <div className="h-4 w-2/3 bg-white/5 rounded" />
        </div>
    </div>
);
