import { Link } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Clock, User, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export const FeaturedBlogCard = ({ blog }) => {
  return (
    <div className="relative group bg-[#0F1219] rounded-[40px] overflow-hidden border border-white/5 shadow-2xl">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-1/2 aspect-[16/10] lg:aspect-auto overflow-hidden">
          <img 
            src={blog.coverImage} 
            alt={blog.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
        </div>
        <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="flex gap-2 mb-6">
            <span className="bg-emerald-500 text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <span className="w-1 h-1 bg-black rounded-full animate-pulse" />
              Featured Article
            </span>
            {blog.category.slice(0, 1).map(cat => (
              <Badge key={cat} variant="secondary" className="bg-white/5 text-gray-400 hover:bg-white/10 border-white/10 text-[10px] uppercase font-bold px-4">
                {cat}
              </Badge>
            ))}
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight tracking-tighter group-hover:text-emerald-400 transition-colors">
            {blog.title}
          </h2>
          
          <p className="text-gray-400 text-lg mb-8 line-clamp-3 font-medium leading-relaxed">
            {blog.description}
          </p>
          
          <div className="flex flex-wrap items-center gap-6 mb-10 text-gray-500 font-bold text-sm">
            <div className="flex items-center gap-2">
              <User size={16} className="text-emerald-500" />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-emerald-500" />
              <span>8 min read</span>
            </div>
          </div>
          
          <Link to={`/blogs/${blog.id}`}>
            <Button className="w-fit bg-white text-black hover:bg-emerald-500 hover:text-black font-black px-8 py-6 rounded-2xl group/btn transition-all duration-300">
              Read Full Article <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
