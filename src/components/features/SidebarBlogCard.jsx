import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

export const SidebarBlogCard = ({ blog, isActive }) => {
    return (
        <Link
            to={`/blogs/${blog.id}`}
            className={cn(
                "block p-4 rounded-[32px] transition-all duration-300 border border-transparent",
                isActive 
                    ? "bg-[#1A1F2C] border-white/10 shadow-lg scale-[1.02]" 
                    : "hover:bg-[#1A1F2C]/50"
            )}
        >
            <div className="flex gap-4">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                    <img 
                        src={blog.coverImage} 
                        alt={blog.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </div>
                <div className="flex flex-col justify-between py-1">
                    <div>
                        <div className="flex gap-2 mb-1">
                            {blog.category.slice(0, 1).map((cat) => (
                                <span key={cat} className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded-full">
                                    {cat}
                                </span>
                            ))}
                        </div>
                        <h3 className={cn(
                            "text-sm font-bold leading-tight line-clamp-2",
                            isActive ? "text-white" : "text-gray-400"
                        )}>
                            {blog.title}
                        </h3>
                    </div>
                    <p className="text-[10px] text-gray-500 font-medium">
                        {blog.author}  {new Date(blog.createdAt).toLocaleDateString()}
                    </p>
                </div>
            </div>
        </Link>
    );
};
