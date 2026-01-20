import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { useCreateBlog } from "../../hooks/useBlogs";
import { Loader2 } from "lucide-react";

const blogSchema = z.object({
    title: z.string().min(5, "Title must be at least 5 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    content: z.string().min(20, "Content must be at least 20 characters"),
    coverImage: z.string().optional(),
    category: z.string().min(1, "At least one category is required"),
    author: z.string().optional(),
});

export const CreateBlogModal = ({ open, onOpenChange }) => {
    const { mutate, isPending } = useCreateBlog();
    const form = useForm({
        resolver: zodResolver(blogSchema),
        defaultValues: {
            title: "",
            description: "",
            content: "",
            coverImage: "",
            category: "",
            author: "",
        },
    });

    const onSubmit = (data) => {
        // Split category string into array
        const categoryArray = data.category.split(",").map((c) => c.trim()).filter((c) => c.length > 0);

        // Default image if none provided
        const finalImage = data.coverImage && data.coverImage.length > 0
            ? data.coverImage
            : "https://images.unsplash.com/photo-1611974765270-ca1258634369?auto=format&fit=crop&q=80&w=1200";

        const finalAuthor = data.author && data.author.length > 0 ? data.author : "CA Monk Team";

        mutate(
            {
                ...data,
                coverImage: finalImage,
                category: categoryArray,
                author: finalAuthor,
                status: "Published",
            },
            {
                onSuccess: () => {
                    onOpenChange(false);
                    form.reset();
                },
            }
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-[#1A1F2C] border-white/10 text-white">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-[#4DBFFF]">Create New Blog</DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Fill in the details below to publish a new blog post.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="title" className="text-gray-200">Title</Label>
                        <Input id="title" placeholder="Enter blog title" {...form.register("title")} className="bg-[#13161c] border-white/10 text-white focus:ring-[#4DBFFF]" />
                        {form.formState.errors.title && (
                            <p className="text-sm text-red-400">{form.formState.errors.title.message}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="category" className="text-gray-200">Categories (comma separated)</Label>
                            <Input id="category" placeholder="Tech, Bio, Finance" {...form.register("category")} className="bg-[#13161c] border-white/10 text-white focus:ring-[#4DBFFF]" />
                            {form.formState.errors.category && (
                                <p className="text-sm text-red-400">{form.formState.errors.category.message}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="author" className="text-gray-200">Author</Label>
                            <Input id="author" placeholder="CA Monk Team" {...form.register("author")} className="bg-[#13161c] border-white/10 text-white focus:ring-[#4DBFFF]" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="coverImage" className="text-gray-200">Cover Image URL (Optional)</Label>
                        <Input id="coverImage" placeholder="https://..." {...form.register("coverImage")} className="bg-[#13161c] border-white/10 text-white focus:ring-[#4DBFFF]" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description" className="text-gray-200">Short Description</Label>
                        <Textarea id="description" placeholder="Brief summary..." {...form.register("description")} className="bg-[#13161c] border-white/10 text-white focus:ring-[#4DBFFF]" />
                        {form.formState.errors.description && (
                            <p className="text-sm text-red-400">{form.formState.errors.description.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="content" className="text-gray-200">Content</Label>
                        <Textarea id="content" placeholder="Write your full article here..." className="min-h-[200px] bg-[#13161c] border-white/10 text-white focus:ring-[#4DBFFF]" {...form.register("content")} />
                        {form.formState.errors.content && (
                            <p className="text-sm text-red-400">{form.formState.errors.content.message}</p>
                        )}
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isPending} className="border-white/10 text-gray-400 hover:bg-white/5 hover:text-white">
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isPending} className="bg-[#4DBFFF] text-black hover:bg-[#3da9e6]">
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Publish Post
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};
