import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, ArrowLeft, Share2, BookOpen, Tag, User } from "lucide-react";

const PhotographyTips = () => {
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
            <Badge className="mb-4">Photography</Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              10 Essential Photography Tips for Stunning Duotone Effects
            </h1>
          </div>

          {/* Article Meta */}
          <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-8">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Marjono</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>January 18, 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>12 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Photography Guide</span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-video overflow-hidden rounded-lg mb-8 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1606918801925-2a7690b08fc7?w=1200&h=600&fit=crop"
              alt="Professional photographer using duotone techniques in studio setting"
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
              Updated January 18, 2025
            </div>
          </div>
        </header>

        {/* Article Content */}
        <main>
          <Card className="p-8 md:p-12 shadow-card mb-12">
            <article className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                Creating stunning duotone effects requires more than just applying a color filter. As a professional photographer and privacy advocate, I've spent years perfecting the art of duotone photography while maintaining complete control over my creative process. Today, I'll share the essential techniques that will transform your approach to this captivating visual style.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Understanding Duotone Photography</h2>
              <p className="mb-6">
                Duotone photography isn't just about converting images to two colors. It's about understanding how tonal values interact with color mapping to create mood, atmosphere, and visual impact. The key lies in selecting images with strong contrast and compelling compositions that can support the dramatic transformation.
              </p>

              <div className="bg-gradient-to-r from-pink-50 to-green-50 p-6 rounded-lg mb-8">
                <h3 className="text-lg font-semibold mb-4 text-center">Why Pink and Green Work So Well Together</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-pink-700 mb-2">Pink Highlights</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Flatters skin tones naturally</li>
                      <li>• Creates warmth and emotional connection</li>
                      <li>• Draws attention to key subjects</li>
                      <li>• Perfect for portrait photography</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-green-700 mb-2">Green Shadows</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Provides depth and sophistication</li>
                      <li>• Creates natural, calming background</li>
                      <li>• Enhances contrast without harshness</li>
                      <li>• Ideal for landscape elements</li>
                    </ul>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #1: Choose the Right Source Images</h2>
              <p className="mb-4">
                Not every photograph works well with duotone treatment. The most successful duotone images start with strong source material that has:
              </p>
              <ul className="mb-6">
                <li><strong>High contrast:</strong> Clear distinction between light and dark areas provides the foundation for effective color mapping.</li>
                <li><strong>Strong composition:</strong> Bold shapes, leading lines, and clear focal points survive the color transformation.</li>
                <li><strong>Interesting textures:</strong> Surface details become more pronounced in duotone, adding visual interest.</li>
                <li><strong>Emotional resonance:</strong> The subject matter should connect with viewers even after color simplification.</li>
              </ul>

              <div className="my-8">
                <img 
                  src="https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800&h=500&fit=crop" 
                  alt="Example of high-contrast portrait perfect for duotone treatment"
                  className="rounded-lg shadow-md w-full"
                />
                <p className="text-center text-sm text-muted-foreground mt-2">
                  High-contrast portraits with strong lighting make ideal candidates for duotone effects
                </p>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #2: Master the Art of Privacy-First Editing</h2>
              <p className="mb-6">
                In today's digital landscape, maintaining control over your creative assets is crucial. Unlike cloud-based editors that upload your images to external servers, privacy-first tools like our browser-based editor ensure your work remains completely under your control. This approach offers several advantages:
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold text-green-600 mb-2">Privacy Benefits</h4>
                  <ul className="text-sm space-y-1">
                    <li>• No image uploads to external servers</li>
                    <li>• Complete control over your creative assets</li>
                    <li>• No risk of data breaches or unauthorized access</li>
                    <li>• Works entirely offline once loaded</li>
                  </ul>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold text-blue-600 mb-2">Creative Advantages</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Instant processing with real-time preview</li>
                    <li>• No file size or format restrictions</li>
                    <li>• Unlimited experimentation at no cost</li>
                    <li>• Professional results without subscriptions</li>
                  </ul>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #3: Understanding Tonal Mapping</h2>
              <p className="mb-6">
                The magic of duotone effects lies in how the software maps the original image's tonal values to your chosen colors. Understanding this process helps you make better creative decisions and achieve more intentional results.
              </p>

              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h4 className="font-semibold mb-3">How Tonal Mapping Works</h4>
                <ol className="space-y-2">
                  <li><strong>1. Analysis:</strong> The editor analyzes the brightness values across your image</li>
                  <li><strong>2. Mapping:</strong> Light areas are mapped to the highlight color (pink in our case)</li>
                  <li><strong>3. Blending:</strong> Mid-tones receive a blend of both colors</li>
                  <li><strong>4. Shadows:</strong> Dark areas are mapped to the shadow color (green)</li>
                  <li><strong>5. Refinement:</strong> The algorithm ensures smooth transitions between tones</li>
                </ol>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #4: Experiment with Color Intensity</h2>
              <p className="mb-6">
                One of the most powerful features of modern duotone editors is the ability to adjust color intensity and mapping. Don't settle for the default settings – experiment with different intensities to find the perfect balance for your specific image and creative vision.
              </p>

              <div className="my-8">
                <img 
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop" 
                  alt="Side-by-side comparison showing different duotone intensities"
                  className="rounded-lg shadow-md w-full"
                />
                <p className="text-center text-sm text-muted-foreground mt-2">
                  Adjusting color intensity can dramatically change the mood and impact of your duotone images
                </p>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #5: Consider Your Intended Use</h2>
              <p className="mb-4">
                Different applications require different approaches to duotone effects. Consider where and how your image will be used:
              </p>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-pink-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-pink-700 mb-2">Social Media</h4>
                  <p className="text-sm">Bold, high-contrast effects that grab attention in feeds. Consider how the image will look at small sizes.</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-700 mb-2">Print Materials</h4>
                  <p className="text-sm">Subtle, sophisticated effects that maintain detail and readability when printed on various materials.</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-700 mb-2">Web Design</h4>
                  <p className="text-sm">Balanced effects that complement your brand colors and maintain visual hierarchy on web pages.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #6: Master the Reversal Technique</h2>
              <p className="mb-6">
                Sometimes, reversing the traditional color mapping can create surprisingly powerful results. Instead of pink highlights and green shadows, try green highlights and pink shadows. This technique works particularly well with:
              </p>
              <ul className="mb-6">
                <li>• Landscape photography where you want to emphasize natural elements</li>
                <li>• Architecture that benefits from a cooler, more modern aesthetic</li>
                <li>• Abstract compositions where traditional color associations don't apply</li>
                <li>• Experimental art projects that challenge viewer expectations</li>
              </ul>

              <div className="my-8">
                <iframe 
                  src="https://www.youtube.com/embed/QRt7LjqJ45k" 
                  title="Advanced Duotone Techniques Tutorial" 
                  frameBorder="0" 
                  allowFullScreen
                  className="w-full aspect-video rounded-lg shadow-lg"
                ></iframe>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  <em>Watch this comprehensive tutorial on advanced duotone techniques and creative applications</em>
                </p>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #7: Pay Attention to Accessibility</h2>
              <p className="mb-6">
                Creating inclusive designs means considering viewers with different visual capabilities. Modern duotone editors offer color-blind friendly modes that ensure your artistic vision remains accessible to everyone. This isn't just good practice – it's essential for professional work that needs to reach diverse audiences.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #8: Save Your Work Strategically</h2>
              <p className="mb-4">
                When working with duotone effects, consider saving multiple versions:
              </p>
              <ul className="mb-6">
                <li><strong>Original file:</strong> Always keep your source image unchanged</li>
                <li><strong>High-resolution duotone:</strong> For print and large format applications</li>
                <li><strong>Web-optimized version:</strong> Compressed for fast loading while maintaining quality</li>
                <li><strong>Social media variants:</strong> Cropped and optimized for different platform requirements</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #9: Study the Masters</h2>
              <p className="mb-6">
                Duotone effects have a rich history in graphic design and photography. Study the work of legendary designers who pioneered these techniques, and understand how they used limited color palettes to create maximum impact. This historical knowledge will inform your modern digital applications.
              </p>

              <div className="my-8">
                <img 
                  src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=500&fit=crop" 
                  alt="Historical examples of duotone printing techniques"
                  className="rounded-lg shadow-md w-full"
                />
                <p className="text-center text-sm text-muted-foreground mt-2">
                  Traditional duotone printing techniques continue to inspire modern digital approaches
                </p>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Essential Tip #10: Develop Your Personal Style</h2>
              <p className="mb-6">
                While technical proficiency is important, developing a recognizable personal style is what separates good duotone work from great duotone art. Experiment with different approaches, study your most successful images, and gradually develop a signature look that reflects your creative vision and artistic goals.
              </p>

              <div className="bg-gradient-to-r from-pink-100 to-green-100 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold mb-4 text-center">Ready to Start Creating?</h3>
                <p className="text-center mb-4">
                  Put these tips into practice with our privacy-first duotone editor. No uploads, no accounts, no compromises on quality or security.
                </p>
                <div className="text-center">
                  <a 
                    href="/"
                    className="inline-flex items-center px-6 py-3 bg-gradient-duotone text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Try the Editor Now
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Conclusion</h2>
              <p className="mb-6">
                Mastering duotone photography requires both technical understanding and creative vision. By choosing the right source images, understanding tonal mapping, experimenting with different intensities, and maintaining privacy throughout your creative process, you'll be well-equipped to create stunning duotone effects that captivate and inspire.
              </p>
              <p className="mb-6">
                Remember, the best duotone effects don't just apply color – they enhance the emotional impact of your original image while creating something entirely new and visually compelling. Keep experimenting, keep learning, and most importantly, keep creating.
              </p>
            </article>
          </Card>

          {/* Tags */}
          <Card className="p-6 shadow-card mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-4 h-4" />
              <span className="font-medium">Tags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['duotone-photography', 'photo-editing', 'privacy-tools', 'visual-design', 'photography-tips', 'creative-techniques', 'browser-editing'].map((tag) => (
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
                <h3 className="text-xl font-bold mb-2">Marjono</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Professional photographer and privacy advocate with over a decade of experience in digital imaging. 
                  Passionate about creating tools that empower artists while protecting their creative assets. 
                  Believes in the power of open, privacy-first technologies to democratize professional-quality photo editing.
                </p>
                <div className="flex gap-4">
                  <a 
                    href="https://instagram.com/marjono__" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-pink-600 hover:text-pink-700 font-medium text-sm"
                  >
                    Follow on Instagram
                  </a>
                  <a 
                    href="/contact" 
                    className="text-green-600 hover:text-green-700 font-medium text-sm"
                  >
                    Get in Touch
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
              <Card className="overflow-hidden shadow-card hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=300&h=200&fit=crop"
                    alt="The Art of Duotone Photography"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold leading-tight">
                    <a 
                      href="/blog/art-of-duotone-photography"
                      className="hover:text-pink-600 transition-colors"
                    >
                      The Art of Duotone Photography: Creating Mood with Two Colors
                    </a>
                  </h3>
                </div>
              </Card>
              
              <Card className="overflow-hidden shadow-card hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=300&h=200&fit=crop"
                    alt="Privacy-First Photo Editing"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold leading-tight">
                    <a 
                      href="/blog/privacy-first-photo-editing"
                      className="hover:text-green-600 transition-colors"
                    >
                      Privacy-First Photo Editing: Why Local Processing Matters
                    </a>
                  </h3>
                </div>
              </Card>
              
              <Card className="overflow-hidden shadow-card hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=300&h=200&fit=crop"
                    alt="Color Psychology in Photo Editing"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold leading-tight">
                    <a 
                      href="/blog/color-psychology-pink-green"
                      className="hover:text-purple-600 transition-colors"
                    >
                      Color Psychology in Photo Editing: Pink and Green Combinations
                    </a>
                  </h3>
                </div>
              </Card>
            </div>
          </section>

          {/* Newsletter CTA */}
          <Card className="p-8 text-center shadow-card mt-12 bg-gradient-to-br from-pink-100 to-green-100">
            <h3 className="text-2xl font-bold mb-4">Love This Content?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Get more expert photography tips, privacy insights, and creative techniques delivered directly to your inbox. 
              Join our community of privacy-conscious creators.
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
              Privacy-first newsletter. Read our{' '}
              <a href="/privacy-policy" className="text-pink-600 hover:text-pink-700">
                privacy policy
              </a>{' '}
              to see how we protect your email.
            </p>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Brave Pink Hero Green. Empowering creative privacy through innovative photo editing tools.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default PhotographyTips;