import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FileText, Users, Shield, AlertTriangle, Scale, RefreshCw } from "lucide-react";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Terms of Service
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Please read these terms carefully before using our photo editing service.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            <strong>Last updated:</strong> January 2025
          </p>
        </header>

        <main className="space-y-8">
          {/* Acceptance of Terms */}
          <Card className="p-8 shadow-card border-l-4 border-l-blue-500">
            <div className="flex items-start gap-4">
              <FileText className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4 text-blue-600">Acceptance of Terms</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  By accessing and using Brave Pink Hero Green ("the Service"), you accept and agree 
                  to be bound by the terms and provision of this agreement. These Terms of Service 
                  govern your use of our privacy-first photo editing service.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-blue-800 font-medium text-sm">
                    If you do not agree with any part of these terms, you may not access or use our service.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Description of Service */}
          <Card className="p-8 shadow-card">
            <div className="flex items-start gap-4">
              <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-green-600">Description of Service</h2>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Brave Pink Hero Green provides a web-based photo editing service that allows users to 
                  apply duotone effects to their images. Our service is characterized by:
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Privacy-First</h4>
                    <p className="text-sm text-muted-foreground">
                      All image processing occurs locally in your browser. Your photos never leave your device.
                    </p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Free to Use</h4>
                    <p className="text-sm text-muted-foreground">
                      Our core photo editing functionality is provided free of charge for all users.
                    </p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">No Account Required</h4>
                    <p className="text-sm text-muted-foreground">
                      You can use our service without creating an account or providing personal information.
                    </p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Cross-Platform</h4>
                    <p className="text-sm text-muted-foreground">
                      Compatible with modern web browsers on desktop and mobile devices.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* User Responsibilities */}
          <Card className="p-8 shadow-card">
            <div className="flex items-start gap-4">
              <Users className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-purple-600">User Responsibilities</h2>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  By using our service, you agree to:
                </p>
                
                <h3 className="text-lg font-semibold mb-3">Acceptable Use</h3>
                <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-1">
                  <li>Use the service only for lawful purposes and in accordance with these Terms</li>
                  <li>Not upload or process images that violate others' intellectual property rights</li>
                  <li>Not attempt to harm, disable, or overload our service or infrastructure</li>
                  <li>Not use automated tools to access the service beyond normal usage</li>
                  <li>Respect the privacy and rights of others</li>
                </ul>

                <h3 className="text-lg font-semibold mb-3">Content Ownership</h3>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-purple-800 text-sm">
                    You retain full ownership of all images you process using our service. We do not 
                    claim any rights to your original images or the edited versions.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Prohibited Content */}
          <Card className="p-8 shadow-card border-l-4 border-l-red-500">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-red-600">Prohibited Content</h2>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  You may not use our service to process images that contain:
                </p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-red-700">Illegal Content</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Copyrighted material without permission</li>
                      <li>• Child exploitation material</li>
                      <li>• Content promoting illegal activities</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-red-700">Harmful Content</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Hate speech or discriminatory content</li>
                      <li>• Violent or threatening material</li>
                      <li>• Content that violates others' privacy</li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-red-50 p-4 rounded-lg mt-4">
                  <p className="text-red-800 text-sm">
                    <strong>Note:</strong> While we process images locally in your browser and don't see 
                    your content, you are responsible for ensuring your use complies with all applicable laws.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Intellectual Property */}
          <Card className="p-8 shadow-card">
            <div className="flex items-start gap-4">
              <Scale className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-indigo-600">Intellectual Property</h2>
                
                <h3 className="text-lg font-semibold mb-3">Our Rights</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  The Brave Pink Hero Green service, including its design, functionality, code, and 
                  branding, is owned by us and protected by copyright, trademark, and other intellectual 
                  property laws.
                </p>
                
                <h3 className="text-lg font-semibold mb-3">Your Rights</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  You retain all rights to images you upload and process through our service. We do not 
                  claim ownership of your content and do not store your images on our servers.
                </p>
                
                <h3 className="text-lg font-semibold mb-3">License to Use Service</h3>
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <p className="text-indigo-800 text-sm">
                    We grant you a limited, non-exclusive, non-transferable license to use our service 
                    for personal and commercial purposes in accordance with these Terms.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Disclaimer and Limitation of Liability */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4 text-orange-600">Disclaimer and Limitation of Liability</h2>
            
            <h3 className="text-lg font-semibold mb-3">Service Availability</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We strive to maintain high service availability, but we do not guarantee uninterrupted 
              access to our service. We may need to perform maintenance, updates, or address technical issues.
            </p>
            
            <h3 className="text-lg font-semibold mb-3">Limitation of Liability</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              To the fullest extent permitted by law, Brave Pink Hero Green shall not be liable for any 
              indirect, incidental, special, consequential, or punitive damages, including but not limited 
              to loss of data, loss of profits, or business interruption.
            </p>
            
            <div className="bg-orange-50 p-4 rounded-lg">
              <p className="text-orange-800 text-sm">
                <strong>Important:</strong> Our service is provided "as is" without warranties of any kind. 
                We recommend keeping backups of important images before processing.
              </p>
            </div>
          </Card>

          {/* Privacy and Data Protection */}
          <Card className="p-8 shadow-card bg-gradient-to-r from-green-50 to-blue-50">
            <h2 className="text-2xl font-bold mb-4 text-green-600">Privacy and Data Protection</h2>
            
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Your privacy is fundamental to our service design. All image processing occurs locally 
              in your browser, ensuring your photos never leave your device.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">What We Don't Collect</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Your photos or processed images</li>
                  <li>• Personal identification information</li>
                  <li>• Detailed usage tracking</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">What We May Collect</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Basic analytics for service improvement</li>
                  <li>• Contact information if you reach out</li>
                  <li>• Technical data for error reporting</li>
                </ul>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mt-4">
              For complete details, please read our{' '}
              <a href="/privacy-policy" className="text-green-600 hover:text-green-700 underline">
                Privacy Policy
              </a>.
            </p>
          </Card>

          {/* Modification of Terms */}
          <Card className="p-8 shadow-card">
            <div className="flex items-start gap-4">
              <RefreshCw className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-teal-600">Modification of Terms</h2>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  We reserve the right to modify these Terms of Service at any time. When we make changes, 
                  we will update the "Last updated" date at the top of this document and post the revised 
                  terms on our website.
                </p>
                
                <div className="bg-teal-50 p-4 rounded-lg">
                  <p className="text-teal-800 text-sm">
                    <strong>Your continued use</strong> of the service after any modifications constitutes 
                    acceptance of the updated terms. We recommend reviewing these terms periodically.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Termination */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">Termination</h2>
            
            <p className="text-muted-foreground mb-4 leading-relaxed">
              You may stop using our service at any time. We may suspend or terminate access to our 
              service for users who violate these Terms of Service or engage in harmful activities.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              Upon termination, your right to use the service will cease immediately. These Terms will 
              survive termination to the extent necessary to resolve any disputes or enforce our rights.
            </p>
          </Card>

          {/* Governing Law */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4 text-slate-700">Governing Law and Dispute Resolution</h2>
            
            <p className="text-muted-foreground mb-4 leading-relaxed">
              These Terms of Service shall be governed by and construed in accordance with the laws of 
              the State of California, United States, without regard to its conflict of law provisions.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              Any disputes arising from these terms or your use of the service will be resolved through 
              good faith negotiation. If resolution cannot be reached, disputes may be subject to binding 
              arbitration in accordance with the rules of the American Arbitration Association.
            </p>
          </Card>

          {/* Contact Information */}
          <Card className="p-8 shadow-card text-center">
            <h2 className="text-2xl font-bold mb-4">Questions About These Terms?</h2>
            <p className="text-muted-foreground mb-6">
              If you have any questions or concerns about these Terms of Service, 
              please don't hesitate to contact us.
            </p>
            <div className="space-y-2">
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:legal@bravepinkhero.xyz" className="text-pink-600 hover:text-pink-700">
                  legal@bravepinkhero.xyz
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

          {/* Acknowledgment */}
          <Card className="p-6 shadow-card bg-gray-50">
            <p className="text-sm text-muted-foreground text-center">
              By using Brave Pink Hero Green, you acknowledge that you have read, understood, and agree 
              to be bound by these Terms of Service and our Privacy Policy.
            </p>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Brave Pink Hero Green. These terms are designed to protect both users and our service.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default TermsOfService;