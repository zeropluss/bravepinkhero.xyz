import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, Eye, Database, Cookie, UserCheck, AlertCircle } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your privacy is our priority. Learn how we protect your data and respect your rights.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            <strong>Last updated:</strong> January 2025
          </p>
        </header>

        <main className="space-y-8">
          {/* Overview */}
          <Card className="p-8 shadow-card border-l-4 border-l-green-500">
            <div className="flex items-start gap-4">
              <Shield className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4 text-green-600">Privacy Overview</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  At Brave Pink Hero Green ("we," "our," or "us"), we are committed to protecting your privacy 
                  and handling your personal information with care. This Privacy Policy explains how we collect, 
                  use, and protect your information when you use our photo editing service.
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-green-800 font-medium text-sm">
                    ✓ Your images are processed locally in your browser<br />
                    ✓ We don't store or upload your photos to our servers<br />
                    ✓ Minimal data collection for essential functionality only
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Information We Collect */}
          <Card className="p-8 shadow-card">
            <div className="flex items-start gap-4">
              <Database className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-blue-600">Information We Collect</h2>
                
                <h3 className="text-lg font-semibold mb-3">Information You Provide</h3>
                <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-1">
                  <li>Contact information when you reach out to us (name, email address)</li>
                  <li>Feedback and messages you send through our contact form</li>
                  <li>Any other information you choose to provide</li>
                </ul>

                <h3 className="text-lg font-semibold mb-3">Information We Automatically Collect</h3>
                <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-1">
                  <li>Basic usage analytics (page views, feature usage)</li>
                  <li>Device information (browser type, operating system)</li>
                  <li>Technical data for error reporting and performance monitoring</li>
                </ul>

                <h3 className="text-lg font-semibold mb-3">Information We DON'T Collect</h3>
                <div className="bg-pink-50 p-4 rounded-lg">
                  <ul className="list-disc list-inside text-pink-800 space-y-1">
                    <li>Your photos or images (processed entirely in your browser)</li>
                    <li>Personal identification beyond what you voluntarily provide</li>
                    <li>Detailed browsing history or tracking across other websites</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          {/* How We Use Information */}
          <Card className="p-8 shadow-card">
            <div className="flex items-start gap-4">
              <Eye className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-purple-600">How We Use Your Information</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  We use the information we collect for the following purposes:
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Service Provision</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Operate and maintain our photo editing service</li>
                      <li>• Process images locally in your browser</li>
                      <li>• Provide customer support</li>
                    </ul>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Improvement</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Analyze usage patterns to improve features</li>
                      <li>• Fix bugs and technical issues</li>
                      <li>• Develop new functionality</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Google AdSense and Third-Party Services */}
          <Card className="p-8 shadow-card border-l-4 border-l-yellow-500">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-yellow-600">Third-Party Services</h2>
                
                <h3 className="text-lg font-semibold mb-3">Google AdSense</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  This website uses Google AdSense to display advertisements. AdSense may use cookies and 
                  other tracking technologies to serve ads based on your prior visits to this website or 
                  other websites. These ads help support the free availability of our service.
                </p>
                
                <div className="bg-yellow-50 p-4 rounded-lg mb-4">
                  <p className="text-yellow-800 text-sm">
                    <strong>Ad Personalization:</strong> You can opt out of personalized advertising by visiting 
                    <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="underline ml-1">
                      Google Ads Settings
                    </a>
                  </p>
                </div>

                <h3 className="text-lg font-semibold mb-3">Analytics Services</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may use analytics services to understand how users interact with our service. 
                  These services may collect information sent by your browser as part of a web page request.
                </p>
              </div>
            </div>
          </Card>

          {/* Cookies and Tracking */}
          <Card className="p-8 shadow-card">
            <div className="flex items-start gap-4">
              <Cookie className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-orange-600">Cookies and Tracking Technologies</h2>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  We and our third-party partners use cookies and similar tracking technologies to improve 
                  your browsing experience and analyze site traffic.
                </p>
                
                <h3 className="text-lg font-semibold mb-3">Types of Cookies We Use</h3>
                <div className="space-y-3">
                  <div className="border rounded-lg p-3">
                    <h4 className="font-medium text-sm mb-1">Essential Cookies</h4>
                    <p className="text-xs text-muted-foreground">
                      Required for basic website functionality and security
                    </p>
                  </div>
                  <div className="border rounded-lg p-3">
                    <h4 className="font-medium text-sm mb-1">Analytics Cookies</h4>
                    <p className="text-xs text-muted-foreground">
                      Help us understand how visitors use our website
                    </p>
                  </div>
                  <div className="border rounded-lg p-3">
                    <h4 className="font-medium text-sm mb-1">Advertising Cookies</h4>
                    <p className="text-xs text-muted-foreground">
                      Used by Google AdSense to serve relevant advertisements
                    </p>
                  </div>
                </div>
                
                <p className="text-muted-foreground text-sm mt-4">
                  You can control cookie preferences through your browser settings. Note that disabling 
                  certain cookies may affect website functionality.
                </p>
              </div>
            </div>
          </Card>

          {/* Data Protection */}
          <Card className="p-8 shadow-card">
            <div className="flex items-start gap-4">
              <UserCheck className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-indigo-600">Data Protection and Security</h2>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  We implement appropriate security measures to protect your personal information against 
                  unauthorized access, alteration, disclosure, or destruction.
                </p>
                
                <h3 className="text-lg font-semibold mb-3">Security Measures</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-6">
                  <li>All data transmission is secured with SSL/TLS encryption</li>
                  <li>Image processing happens entirely in your browser (no server upload)</li>
                  <li>Minimal data collection reduces privacy risks</li>
                  <li>Regular security reviews and updates</li>
                </ul>

                <h3 className="text-lg font-semibold mb-3">Data Retention</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We retain personal information only for as long as necessary to provide our services 
                  and comply with legal obligations. Contact form submissions are typically retained 
                  for up to 2 years for support purposes.
                </p>
              </div>
            </div>
          </Card>

          {/* Your Rights */}
          <Card className="p-8 shadow-card bg-gradient-to-r from-blue-50 to-purple-50">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">Your Rights and Choices</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              You have several rights regarding your personal information:
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Access and Correction</h4>
                <p className="text-sm text-muted-foreground">
                  Request access to or correction of your personal information
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Data Portability</h4>
                <p className="text-sm text-muted-foreground">
                  Request a copy of your data in a machine-readable format
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Deletion</h4>
                <p className="text-sm text-muted-foreground">
                  Request deletion of your personal information
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Opt-out</h4>
                <p className="text-sm text-muted-foreground">
                  Opt out of certain data collection and processing
                </p>
              </div>
            </div>
          </Card>

          {/* Contact Information */}
          <Card className="p-8 shadow-card text-center">
            <h2 className="text-2xl font-bold mb-4">Questions About This Policy?</h2>
            <p className="text-muted-foreground mb-6">
              If you have any questions about this Privacy Policy or our data practices, 
              please don't hesitate to contact us.
            </p>
            <div className="space-y-2">
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:privacy@bravepinkhero.xyz" className="text-pink-600 hover:text-pink-700">
                  privacy@bravepinkhero.xyz
                </a>
              </p>
              <p>
                <strong>General Contact:</strong>{' '}
                <a href="/contact" className="text-green-600 hover:text-green-700">
                  Contact Form
                </a>
              </p>
            </div>
          </Card>

          <Separator />

          {/* Updates to Policy */}
          <Card className="p-6 shadow-card bg-gray-50">
            <h3 className="text-lg font-semibold mb-2">Policy Updates</h3>
            <p className="text-sm text-muted-foreground">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page 
              with an updated "Last modified" date. We encourage you to review this policy periodically.
            </p>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Brave Pink Hero Green. Your privacy is our commitment.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default PrivacyPolicy;