import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight, Image, Palette, Camera, Shield } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Art of Duotone Photography: Creating Mood with Two Colors",
      excerpt: "Discover how duotone effects can transform your photography by using just two colors to create powerful emotional impact and visual storytelling.",
      date: "2025-01-15",
      readTime: "8 min read",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=800&h=400&fit=crop",
      slug: "art-of-duotone-photography"
    },
    {
      id: 2,
      title: "Privacy-First Photo Editing: Why Local Processing Matters",
      excerpt: "Learn why client-side image processing is crucial for protecting your privacy and how our browser-based approach keeps your photos secure.",
      date: "2025-01-12",
      readTime: "6 min read",
      category: "Privacy",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop",
      slug: "privacy-first-photo-editing"
    },
    {
      id: 3,
      title: "Color Psychology in Photo Editing: Pink and Green Combinations",
      excerpt: "Explore the psychological impact of pink and green color combinations in photography and how they can evoke specific emotions in your audience.",
      date: "2025-01-10",
      readTime: "7 min read",
      category: "Design",
      image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&h=400&fit=crop",
      slug: "color-psychology-pink-green"
    },
    {
      id: 4,
      title: "From Film to Digital: The Evolution of Duotone Effects",
      excerpt: "Take a journey through the history of duotone effects, from traditional darkroom techniques to modern digital processing methods.",
      date: "2025-01-08",
      readTime: "9 min read",
      category: "History",
      image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800&h=400&fit=crop",
      slug: "evolution-duotone-effects"
    },
    {
      id: 5,
      title: "Web Performance Optimization for Image Processing Applications",
      excerpt: "Learn about the technical challenges and solutions for building fast, responsive web applications that handle image processing in the browser.",
      date: "2025-01-05",
      readTime: "10 min read",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
      slug: "web-performance-image-processing"
    },
    {
      id: 6,
      title: "Creating Accessible Photo Editing Tools for Everyone",
      excerpt: "Discover how we design our photo editing interface to be accessible to users with different abilities, including color vision considerations.",
      date: "2025-01-03",
      readTime: "5 min read",
      category: "Accessibility",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=400&fit=crop",
      slug: "accessible-photo-editing-tools"
    }
  ];

  const categories = [
    { name: "Photography", count: 8, icon: Camera, color: "bg-pink-100 text-pink-800" },
    { name: "Privacy", count: 5, icon: Shield, color: "bg-green-100 text-green-800" },
    { name: "Design", count: 6, icon: Palette, color: "bg-purple-100 text-purple-800" },
    { name: "Technology", count: 4, icon: Image, color: "bg-blue-100 text-blue-800" },
  ];

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Photo Editing Blog
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the world of duotone photography, privacy-first editing, and creative visual storytelling
          </p>
        </header>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <Card className="mb-8 overflow-hidden shadow-card">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge className="bg-pink-100 text-pink-800">Featured</Badge>
                    <Badge variant="outline">{blogPosts[0].category}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold mb-4 leading-tight">
                    <a href={`/blog/${blogPosts[0].slug}`} className="hover:text-pink-600 transition-colors">
                      {blogPosts[0].title}
                    </a>
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center text-sm text-muted-foreground mb-4">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="mr-4">{new Date(blogPosts[0].date).toLocaleDateString()}</span>
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{blogPosts[0].readTime}</span>
                  </div>
                  <a 
                    href={`/blog/${blogPosts[0].slug}`}
                    className="inline-flex items-center text-pink-600 hover:text-pink-700 font-medium"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
            </Card>

            {/* Blog Posts Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts.slice(1).map((post) => (
                <Card key={post.id} className="overflow-hidden shadow-card hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className="text-xs">
                        {post.category}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold mb-2 leading-tight">
                      <a href={`/blog/${post.slug}`} className="hover:text-pink-600 transition-colors">
                        {post.title}
                      </a>
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-xs text-muted-foreground mb-3">
                      <Calendar className="w-3 h-3 mr-1" />
                      <span className="mr-3">{new Date(post.date).toLocaleDateString()}</span>
                      <Clock className="w-3 h-3 mr-1" />
                      <span>{post.readTime}</span>
                    </div>
                    <a 
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-pink-600 hover:text-pink-700 font-medium text-sm"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </div>
                </Card>
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-12">
              <button className="px-8 py-3 bg-gradient-duotone text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
                Load More Articles
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-8">
              {/* About Section */}
              <Card className="p-6 shadow-card">
                <h3 className="text-lg font-bold mb-4">About This Blog</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Welcome to our blog where we explore the art and science of photo editing, 
                  with a focus on privacy-first tools and creative visual techniques.
                </p>
                <a href="/about" className="text-pink-600 hover:text-pink-700 text-sm font-medium">
                  Learn More About Us →
                </a>
              </Card>

              {/* Categories */}
              <Card className="p-6 shadow-card">
                <h3 className="text-lg font-bold mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => {
                    const IconComponent = category.icon;
                    return (
                      <a
                        key={category.name}
                        href={`/blog/category/${category.name.toLowerCase()}`}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4" />
                          <span className="text-sm font-medium">{category.name}</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {category.count}
                        </Badge>
                      </a>
                    );
                  })}
                </div>
              </Card>

              {/* Newsletter Signup */}
              <Card className="p-6 shadow-card bg-gradient-to-br from-pink-50 to-green-50">
                <h3 className="text-lg font-bold mb-3">Stay Updated</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Get the latest articles about photo editing, privacy, and design delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                  <button className="w-full px-4 py-2 bg-gradient-duotone text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity">
                    Subscribe
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  No spam, unsubscribe anytime. Read our{' '}
                  <a href="/privacy-policy" className="text-pink-600 hover:text-pink-700">
                    privacy policy
                  </a>.
                </p>
              </Card>

              {/* Popular Tags */}
              <Card className="p-6 shadow-card">
                <h3 className="text-lg font-bold mb-4">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'duotone', 'photography', 'privacy', 'web-editing', 
                    'color-theory', 'visual-design', 'browser-tools', 'accessibility'
                  ].map((tag) => (
                    <a
                      key={tag}
                      href={`/blog/tag/${tag}`}
                      className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                    >
                      #{tag}
                    </a>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Brave Pink Hero Green. Sharing knowledge about privacy-first photo editing.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default Blog;