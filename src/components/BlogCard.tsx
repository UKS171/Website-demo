import Link from "next/link";

interface BlogCardProps {
  post: {
    title: string;
    description: string;
    slug: string;
    date: string;
  };
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
      <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
      <p className="text-gray-600 mb-4">{post.description}</p>
      <p className="text-gray-400 text-sm mb-4">{post.date}</p>
      <Link
        href={`/blog/${post.slug}`}
        className="text-blue-600 font-medium hover:underline"
      >
        Read More →
      </Link>
    </div>
  );
}
