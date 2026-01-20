import { Link } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Clock, User } from "lucide-react";

export const BlogCard = ({ blog }) => {
  return (
    <Link to={`/blogs/${blog.id}`} className="block group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 h-full flex flex-col">
        <div className="aspect-video overflow-hidden">
          <img 
            src={blog.coverImage} 
            alt={blog.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex gap-2 mb-3">
            {blog.category.slice(0, 2).map(cat => (
              <Badge key={cat} variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-none text-[10px] uppercase font-bold">
                {cat}
              </Badge>
            ))}
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            {blog.title}
          </h3>
          <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-1">
            {blog.description}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-[11px] text-gray-400 font-medium">
            <div className="flex items-center gap-2">
              <User size={12} className="text-emerald-500" />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={12} className="text-emerald-500" />
              <span>5 min read</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
