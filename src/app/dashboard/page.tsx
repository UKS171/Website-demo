'use client';

import Link from "next/link";
import { FileText, FolderGit2, ShoppingBag, Mail, ArrowRight } from "lucide-react";
import { useBlogs } from "@/src/hooks/useBlogs";
import { useProjects } from "@/src/hooks/useProjects";
import { useProducts } from "@/src/hooks/useProducts";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

export default function DashboardPage() {
  const { blogs, isLoading: blogsLoading } = useBlogs({ limit: 5 });
  const { projects, isLoading: projectsLoading } = useProjects({ limit: 5 });
  const { products, isLoading: productsLoading } = useProducts({ limit: 5 });

  const stats = [
    { label: "Total Blogs", value: blogsLoading ? "..." : blogs.length, icon: FileText, href: "/dashboard/blogs" },
    { label: "Total Projects", value: projectsLoading ? "..." : projects.length, icon: FolderGit2, href: "/dashboard/projects" },
    { label: "Total Products", value: productsLoading ? "..." : products.length, icon: ShoppingBag, href: "/dashboard/products" },
    { label: "Messages", value: "0", icon: Mail, href: "/dashboard/messages" },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s what&apos;s happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className="h-8 w-8 text-primary/50" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Create Blog Post</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Write a new article for your blog.
            </p>
            <Link href="/dashboard/blogs/create">
              <Button className="w-full gap-2">
                Create Post <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add Project</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Showcase a new project in your portfolio.
            </p>
            <Link href="/dashboard/projects/create">
              <Button className="w-full gap-2">
                Add Project <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add Product</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Add a new digital product to your store.
            </p>
            <Link href="/dashboard/products/create">
              <Button className="w-full gap-2">
                Add Product <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
