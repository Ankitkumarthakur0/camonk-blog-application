import { useParams, Link } from "react-router-dom";
import { useBlog } from "../hooks/useBlogs";
import { Layout } from "../components/layout/Layout";
import { BlogDetailView, BlogDetailViewSkeleton } from "../components/features/BlogDetailView";
import { ChevronLeft } from "lucide-react";

export const BlogDetail = () => {
  const { id } = useParams();
  const { data: blog, isLoading } = useBlog(id);

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-6 py-12">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-500 hover:text-emerald-600 font-bold mb-12 transition-colors group"
        >
          <div className="p-2 rounded-xl bg-gray-50 group-hover:bg-emerald-50 transition-colors">
            <ChevronLeft size={20} />
          </div>
          Back to feed
        </Link>

        {isLoading ? (
          <BlogDetailViewSkeleton />
        ) : blog ? (
          <BlogDetailView blog={blog} />
        ) : (
          <div className="text-center py-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Blog not found</h2>
            <Link to="/" className="text-emerald-600 font-bold hover:underline">Return Home</Link>
          </div>
        )}
      </div>
    </Layout>
  );
};
