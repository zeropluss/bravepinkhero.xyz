import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes - in real implementation, you'd send this to a backend
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get in touch with our team. We'd love to hear from you and help with any questions you might have.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-pink-600" />
              Send us a message
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    required
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="subject">Subject *</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="What's this about?"
                  required
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us more about your inquiry..."
                  required
                  className="mt-1 min-h-[120px]"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-duotone hover:opacity-90"
              >
                Send Message
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5 text-green-600" />
                Email Support
              </h3>
              <p className="text-muted-foreground mb-2">
                For general inquiries and support:
              </p>
              <a 
                href="mailto:support@bravepinkhero.xyz" 
                className="text-pink-600 hover:text-pink-700 font-medium"
              >
                support@bravepinkhero.xyz
              </a>
              <p className="text-muted-foreground mt-3 text-sm">
                We typically respond within 24 hours during business days.
              </p>
            </Card>

            <Card className="p-6 shadow-card">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Response Times
              </h3>
              <div className="space-y-2 text-muted-foreground">
                <p><span className="font-medium">General Inquiries:</span> 24-48 hours</p>
                <p><span className="font-medium">Technical Support:</span> 12-24 hours</p>
                <p><span className="font-medium">Bug Reports:</span> 6-12 hours</p>
                <p><span className="font-medium">Feature Requests:</span> 3-5 business days</p>
              </div>
            </Card>

            <Card className="p-6 shadow-card">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-purple-600" />
                Office Location
              </h3>
              <p className="text-muted-foreground mb-2">
                Our development team is distributed globally, with our primary operations based in:
              </p>
              <address className="text-muted-foreground not-italic">
                San Francisco Bay Area<br />
                California, United States
              </address>
            </Card>

            {/* FAQ Quick Links */}
            <Card className="p-6 shadow-card bg-gradient-to-r from-pink-50 to-green-50">
              <h3 className="text-xl font-bold mb-4">Frequently Asked Questions</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-sm mb-1">Is my data safe?</h4>
                  <p className="text-xs text-muted-foreground">
                    Yes! All processing happens locally in your browser. Your images never leave your device.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">Can I use this for commercial projects?</h4>
                  <p className="text-xs text-muted-foreground">
                    Absolutely! Our tool is free to use for both personal and commercial projects.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">What image formats are supported?</h4>
                  <p className="text-xs text-muted-foreground">
                    We support JPEG, PNG, WebP, and most common image formats.
                  </p>
                </div>
              </div>
            </Card>

            {/* Social Links */}
            <Card className="p-6 shadow-card text-center">
              <h3 className="text-xl font-bold mb-4">Follow Our Updates</h3>
              <p className="text-muted-foreground mb-4 text-sm">
                Stay connected with us on social media for updates and tips:
              </p>
              <div className="flex justify-center space-x-4">
                <a 
                  href="https://instagram.com/marjono__" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-700 font-medium text-sm"
                >
                  @marjono__
                </a>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Brave Pink Hero Green. We value your privacy and appreciate your feedback.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default Contact;