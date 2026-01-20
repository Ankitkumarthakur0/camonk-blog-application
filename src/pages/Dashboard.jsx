import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { useBlogs, useBlog } from "../hooks/useBlogs";
import { SidebarBlogCard } from "../components/features/SidebarBlogCard";
import { BlogDetailView, BlogDetailViewSkeleton } from "../components/features/BlogDetailView";
import { ProfileView } from "../components/features/ProfileView";
import { CreateBlogModal } from "../components/features/CreateBlogModal";
import { Button } from "../components/ui/button";
import { PlusCircle, Search } from "lucide-react";
import { Input } from "../components/ui/input";

export const Dashboard = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { data: blogs, isLoading: isListLoading } = useBlogs();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const isProfileView = location.pathname === "/profile";
    const isHomeView = location.pathname === "/";

    const activeBlogId = isProfileView ? null : (id || (blogs && blogs.length > 0 ? blogs[0].id : null));
    const { data: activeBlog, isLoading: isDetailLoading } = useBlog(activeBlogId || "");

    useEffect(() => {
        if (isHomeView && blogs && blogs.length > 0 && !isProfileView) {
            navigate(`/blogs/${blogs[0].id}`, { replace: true });
        }
    }, [isHomeView, blogs, navigate, isProfileView]);

    return (
        <div className="min-h-screen bg-white font-sans flex flex-col">
            <nav className="h-16 border-b border-gray-100 flex items-center justify-between px-6 shrink-0 bg-white sticky top-0 z-50">
                <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="h-8 w-8 bg-emerald-500 rounded-lg flex items-center justify-center text-black">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-5 h-5">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                    </div>
                    <span className="font-bold text-xl tracking-tight text-gray-900">CA MONK</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 font-medium text-gray-500">
                    <Link to="/" className={`hover:text-emerald-600 transition-colors ${!isProfileView ? "text-emerald-600" : ""}`}>Home</Link>
                    <span className="cursor-pointer hover:text-emerald-600 transition-colors">Team</span>
                    <Link to="/profile" className={`hover:text-emerald-600 transition-colors ${isProfileView ? "text-emerald-600" : ""}`}>Profile Section</Link>
                </div>

                <Link to="/profile">
                    <Button className="bg-emerald-500 hover:bg-emerald-600 text-black rounded-lg px-6 font-semibold shadow-md shadow-emerald-500/20">
                        Profile
                    </Button>
                </Link>
            </nav>

            <header className="py-12 text-center bg-white shrink-0">
                <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 mb-4 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out fill-mode-both">
                    CA Monk Blog
                </h1>
                {!isProfileView && (
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto font-medium animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 ease-out fill-mode-both">
                        Stay updated with the latest trends in finance, accounting, and career growth
                    </p>
                )}
            </header>

            <div className={`flex-1 flex flex-col md:flex-row gap-4 px-4 pb-4 ${isProfileView ? "bg-white" : "bg-[#0F1219] rounded-t-[40px] pt-6"}`}>
                {!isProfileView && (
                    <aside className="w-full md:w-[400px] lg:w-[450px] shrink-0 flex flex-col gap-6 h-fit sticky top-20 border border-white/10 rounded-[40px] p-6 bg-[#13161c]">
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                <Input
                                    placeholder="Search blogs..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-9 bg-[#1A1F2C] border-none rounded-full text-sm h-10 focus-visible:ring-1 focus-visible:ring-emerald-500 text-white"
                                />
                            </div>
                            <Button
                                size="icon"
                                onClick={() => setIsCreateModalOpen(true)}
                                className="rounded-full h-10 w-10 bg-emerald-500 hover:bg-emerald-600 text-black"
                            >
                                <PlusCircle className="w-5 h-5" />
                            </Button>
                        </div>

                        <div className="space-y-4">
                            {isListLoading ? (
                                [...Array(4)].map((_, i) => (
                                    <div key={i} className="h-32 w-full bg-[#1A1F2C] rounded-3xl animate-pulse" />
                                ))
                            ) : (
                                blogs
                                    ?.filter((blog) =>
                                        searchQuery === "" ||
                                        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                        blog.category.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
                                    )
                                    .map((blog) => (
                                        <SidebarBlogCard
                                            key={blog.id}
                                            blog={blog}
                                            isActive={blog.id === activeBlogId}
                                        />
                                    ))
                            )}
                        </div>
                    </aside>
                )}

                <main className={`flex-1 border border-white/10 bg-[#13161c] rounded-[40px] p-2 ${isProfileView ? "bg-white border-none shadow-none" : ""}`}>
                    {isProfileView ? (
                        <div className="w-full">
                            <ProfileView />
                        </div>
                    ) : (
                        isDetailLoading || !activeBlog ? (
                            <div className="p-6">
                                <BlogDetailViewSkeleton />
                            </div>
                        ) : (
                            <BlogDetailView blog={activeBlog} />
                        )
                    )}
                </main>
            </div>

            <CreateBlogModal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen} />
        </div>
    );
};
