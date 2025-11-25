import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            About Brave Pink Hero Green
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn about our mission to provide privacy-first photo editing tools that respect your data
          </p>
        </header>

        <main className="space-y-8">
          {/* Mission Section */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4 text-pink-600">Our Mission</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              At Brave Pink Hero Green, we believe that photo editing should be both powerful and private. 
              Our mission is to provide high-quality, professional-grade photo editing tools that process 
              everything locally in your browser, ensuring your photos never leave your device.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We're committed to creating innovative duotone effects that transform your images with beautiful 
              pink highlights and green shadows, all while maintaining the highest standards of privacy and security.
            </p>
          </Card>

          {/* What We Do */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4 text-green-600">What We Do</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Privacy-First Photo Editing</h3>
                <p className="text-muted-foreground">
                  All image processing happens directly in your browser using advanced web technologies. 
                  Your photos are never uploaded to our servers, ensuring complete privacy.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Professional Duotone Effects</h3>
                <p className="text-muted-foreground">
                  Create stunning duotone images with our signature pink and green color scheme, 
                  perfect for social media, marketing materials, and artistic projects.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Accessible Design</h3>
                <p className="text-muted-foreground">
                  Our tools are designed with accessibility in mind, including color-blind friendly options 
                  and intuitive controls that work seamlessly on both desktop and mobile devices.
                </p>
              </div>
            </div>
          </Card>

          {/* Technology */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4 text-purple-600">Our Technology</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Built with cutting-edge web technologies, our editor leverages HTML5 Canvas API and WebGL 
              for high-performance image processing. We use React and TypeScript for a robust, type-safe 
              user experience, while Tailwind CSS ensures responsive design across all devices.
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Client-side image processing for maximum privacy</li>
              <li>Real-time preview with debounced controls</li>
              <li>High-quality output with lossless processing</li>
              <li>Cross-browser compatibility and mobile optimization</li>
            </ul>
          </Card>

          {/* Team */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">Our Team</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              We're a passionate team of developers, designers, and photo editing enthusiasts dedicated 
              to creating tools that empower creativity while respecting user privacy.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-duotone rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">MJ</span>
                </div>
                <h3 className="font-semibold text-lg">Marjono</h3>
                <p className="text-muted-foreground text-sm">Lead Developer</p>
                <p className="text-muted-foreground text-sm mt-2">
                  Passionate about creating privacy-first web applications and innovative photo editing solutions.
                </p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">BPH</span>
                </div>
                <h3 className="font-semibold text-lg">Design Team</h3>
                <p className="text-muted-foreground text-sm">Creative Vision</p>
                <p className="text-muted-foreground text-sm mt-2">
                  Focused on creating beautiful, accessible interfaces that make photo editing enjoyable for everyone.
                </p>
              </div>
            </div>
          </Card>

          <Separator />

          {/* Contact CTA */}
          <Card className="p-8 shadow-card text-center bg-gradient-to-r from-pink-50 to-green-50">
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
            <p className="text-muted-foreground mb-6">
              Have questions, suggestions, or feedback? We'd love to hear from you.
            </p>
            <a 
              href="/contact" 
              className="inline-block px-6 py-3 bg-gradient-duotone text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Contact Us
            </a>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Brave Pink Hero Green. Privacy-first photo editing for everyone.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default About;