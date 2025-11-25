import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, ArrowLeft, Share2, BookOpen, Tag, User } from "lucide-react";

const BlogPost = () => {
  // This would typically come from a router parameter or props
  const post = {
    title: "The Art of Duotone Photography: Creating Mood with Two Colors",
    date: "2025-01-15",
    readTime: "8 min read",
    category: "Photography",
    author: "Marjono",
    image: "https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=1200&h=600&fit=crop",
    tags: ["duotone", "photography", "color-theory", "visual-design"],
    content: `
      <p>Duotone photography is a powerful artistic technique that transforms ordinary images into striking visual statements using just two colors. This method, which originated in traditional printmaking, has found new life in the digital age, offering photographers and designers a way to create mood, atmosphere, and visual impact that goes far beyond conventional color photography.</p>

      <h2>Understanding Duotone Effects</h2>
      <p>At its core, duotone photography maps the tonal range of an image to two distinct colors instead of the full spectrum. Traditionally, this involved using two different colored inks in the printing process, with one color representing the highlights and another representing the shadows. The result is an image that maintains its tonal structure while taking on the emotional and aesthetic qualities of the chosen color palette.</p>

      <p>The beauty of duotone lies in its simplicity and power. By reducing the color palette to just two hues, you force the viewer to focus on composition, contrast, and mood rather than being distracted by a full spectrum of colors. This constraint often leads to more impactful and memorable images.</p>

      <h2>The Psychology of Pink and Green</h2>
      <p>The combination of pink and green creates a particularly interesting dynamic in duotone photography. Pink, associated with warmth, creativity, and emotion, pairs beautifully with green's connection to nature, balance, and tranquility. This complementary relationship creates visual tension that draws the eye and engages the viewer.</p>

      <p>When pink dominates the highlights of an image, it can evoke feelings of warmth, romance, or creativity, while green shadows provide a cooling counterpoint that grounds the image. This combination is particularly effective for portraits, where the pink highlights can flatter skin tones while the green shadows add depth and mystery.</p>

      <h2>Technical Considerations</h2>
      <p>Creating effective duotone images requires understanding how different colors interact with the tonal values of your original photograph. Not every image works well with every color combination, and the key to successful duotone photography is learning to match your color choices with the mood and content of your subject.</p>

      <p>Start with high-contrast images that have a good range of tones from deep shadows to bright highlights. Images with strong compositional elements, interesting textures, or compelling subjects tend to work best. The duotone effect relies heavily on the underlying tonal structure, so images that are already visually strong will benefit most from this treatment.</p>

      <h2>Creative Applications</h2>
      <p>Modern duotone photography has applications far beyond artistic expression. In branding and marketing, duotone treatments can help create cohesive visual identities while making images stand out in crowded digital spaces. Social media platforms have embraced duotone aesthetics, with many filters and effects drawing inspiration from this classic technique.</p>

      <p>For web design, duotone images offer the advantage of smaller file sizes while maintaining visual impact. They can also help create visual hierarchy and guide the viewer's attention in ways that full-color images might not achieve.</p>

      <h2>Tools and Techniques</h2>
      <p>While traditional duotone effects required specialized printing processes, modern digital tools have made this technique accessible to everyone. Browser-based editors like our own tool allow you to experiment with duotone effects without installing software or uploading files to external servers.</p>

      <div style="margin: 2rem 0;">
        <div style="position: relative; width: 100%; height: 0; padding-bottom: 56.25%;">
          <iframe 
            src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
            title="Duotone Photography Tutorial" 
            frameborder="0" 
            allowfullscreen
            style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 8px;"
          ></iframe>
        </div>
        <p style="text-align: center; margin-top: 0.5rem; font-size: 0.875rem; color: #666;">
          <em>Learn professional duotone techniques in this comprehensive tutorial video</em>
        </p>
      </div>

      <p>The key to effective digital duotone processing is maintaining the integrity of the original image's tonal structure while applying the color mapping in a way that enhances rather than overwhelms the subject. Our privacy-first approach ensures that your creative process remains entirely under your control.</p>

      <h2>Tips for Better Duotone Images</h2>
      <p>When creating duotone images, consider these essential tips:</p>

      <ul>
        <li><strong>Choose contrasting colors:</strong> Colors that are too similar will result in muddy, indistinct images</li>
        <li><strong>Consider your subject:</strong> Portrait subjects often benefit from warmer highlight colors, while landscapes might work better with cooler tones</li>
        <li><strong>Preserve contrast:</strong> Ensure your color choices maintain the tonal separation of your original image</li>
        <li><strong>Test variations:</strong> Small adjustments in color balance can dramatically change the mood of your image</li>
        <li><strong>Think about context:</strong> Consider how the image will be used and viewed when making color decisions</li>
      </ul>

      <h2>The Future of Duotone</h2>
      <p>As digital media continues to evolve, duotone photography remains relevant and powerful. Its ability to create visual impact while maintaining simplicity makes it particularly well-suited to our image-saturated digital world. The technique offers a way to make images stand out while also creating cohesive visual experiences across different media and platforms.</p>

      <p>The privacy-first tools we're developing represent the next evolution of creative software, allowing artists and photographers to explore techniques like duotone processing without compromising their privacy or relying on cloud-based services. This approach puts creative control back in the hands of the creator, where it belongs.</p>
    `
  };

  const relatedPosts = [
    {
      title: "Color Psychology in Photo Editing: Pink and Green Combinations",
      url: "/blog/color-psychology-pink-green",
      image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=300&h=200&fit=crop"
    },
    {
      title: "Privacy-First Photo Editing: Why Local Processing Matters",
      url: "/blog/privacy-first-photo-editing", 
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=300&h=200&fit=crop"
    },
    {
      title: "From Film to Digital: The Evolution of Duotone Effects",
      url: "/blog/evolution-duotone-effects",
      image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=300&h=200&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <div className="mb-8">
          <a
            href="/blog"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </a>
        </div>

        {/* Article Header */}
        <header className="mb-12">
          <div className="mb-6">
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              {post.title}
            </h1>
          </div>

          {/* Article Meta */}
          <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-8">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Photography</span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-video overflow-hidden rounded-lg mb-8 shadow-lg">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Share Buttons */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Share this article:</span>
              <button className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-600 transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm text-muted-foreground">
              Published on {new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </header>

        {/* Article Content */}
        <main>
          <Card className="p-8 md:p-12 shadow-card mb-12">
            <article 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </Card>

          {/* Tags */}
          <Card className="p-6 shadow-card mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-4 h-4" />
              <span className="font-medium">Tags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <a
                  key={tag}
                  href={`/blog/tag/${tag}`}
                  className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  #{tag}
                </a>
              ))}
            </div>
          </Card>

          {/* Author Bio */}
          <Card className="p-8 shadow-card mb-12 bg-gradient-to-r from-pink-50 to-green-50">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-duotone rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-xl">MJ</span>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{post.author}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Lead developer and creative director at Brave Pink Hero Green. Passionate about 
                  privacy-first web applications, photography, and innovative photo editing solutions. 
                  Believes in empowering creators with tools that respect their privacy and creative process.
                </p>
                <div className="mt-4">
                  <a 
                    href="https://instagram.com/marjono__" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-pink-600 hover:text-pink-700 font-medium"
                  >
                    Follow @marjono__
                  </a>
                </div>
              </div>
            </div>
          </Card>

          <Separator className="my-12" />

          {/* Related Articles */}
          <section>
            <h2 className="text-2xl font-bold mb-8 text-center">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost, index) => (
                <Card key={index} className="overflow-hidden shadow-card hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold leading-tight">
                      <a 
                        href={relatedPost.url}
                        className="hover:text-pink-600 transition-colors"
                      >
                        {relatedPost.title}
                      </a>
                    </h3>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Newsletter CTA */}
          <Card className="p-8 text-center shadow-card mt-12 bg-gradient-to-br from-pink-100 to-green-100">
            <h3 className="text-2xl font-bold mb-4">Enjoyed this article?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Get more insights about photography, privacy-first tools, and creative techniques 
              delivered directly to your inbox. No spam, just quality content.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
              <button className="px-6 py-2 bg-gradient-duotone text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Read our{' '}
              <a href="/privacy-policy" className="text-pink-600 hover:text-pink-700">
                privacy policy
              </a>{' '}
              to learn how we protect your email.
            </p>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Brave Pink Hero Green. Creating tools that empower creativity while respecting privacy.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default BlogPost;