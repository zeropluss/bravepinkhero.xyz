
import { useState, useCallback, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { DropzoneUploader } from "@/components/DropzoneUploader";
import { DuotoneCanvas } from "@/components/DuotoneCanvas";
import { ActionsBar } from "@/components/ActionsBar";
import { ReverseToggle } from "@/components/ReverseToggle";
import { ColorToggle } from "@/components/ColorToggle";
import { Card } from "@/components/ui/card";

interface ProcessedImage {
  url: string;
  filename: string;
  dimensions: { width: number; height: number };
}

const Index = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const [useClassicColors, setUseClassicColors] = useState(false);
  
  // Debounce the controls to prevent excessive processing
  const [debouncedIsReversed] = useDebounce(isReversed, 200);
  const [debouncedUseClassicColors] = useDebounce(useClassicColors, 200);

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    // Revoke previous processed image URL before setting new file
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(file);
    setIsProcessing(true);
  }, []);

  const handleReverseToggle = useCallback((checked: boolean) => {
    setIsReversed(checked);
  }, []);

  const handleColorToggle = useCallback((useClassic: boolean) => {
    setUseClassicColors(useClassic);
  }, []);

  const handleProcessingComplete = useCallback((url: string, dimensions: { width: number; height: number }) => {
    setProcessedImage(prev => {
      // Revoke previous URL before setting new one
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      
      return originalFile ? {
        url,
        filename: originalFile.name,
        dimensions
      } : null;
    });
    setIsProcessing(false);
  }, [originalFile]);

  const handleProcessingError = useCallback((errorMessage: string) => {
    setError(errorMessage);
    setIsProcessing(false);
  }, []);

  const handleReset = useCallback(() => {
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(null);
    setError(null);
    setIsProcessing(false);
    setIsReversed(false);
    setUseClassicColors(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setProcessedImage(prev => {
        if (prev?.url) {
          URL.revokeObjectURL(prev.url);
        }
        return null;
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-4xl">
        {/* Navigation */}
        <nav className="flex justify-center mb-8">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</a>
            <a href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
            <a href="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
            <a href="/terms-of-service" className="text-muted-foreground hover:text-foreground transition-colors">Terms</a>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="text-center mb-12">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-6">
            Brave Pink Hero Green
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto mb-6 px-2">
            Professional Duotone Photo Editor - Privacy-First & Browser-Based
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-4 px-2">
            Transform your photos with stunning pink and green duotone effects. Our advanced browser-based editor processes everything locally, ensuring your photos never leave your device. Experience professional-grade photo editing with complete privacy protection.
          </p>
          <p className="text-base text-muted-foreground max-w-3xl mx-auto mb-8 px-2">
            Perfect for photographers, designers, social media creators, and privacy-conscious users who demand both quality and security in their creative workflow.
          </p>
          
          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-lg">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">100% Private</h3>
              <p className="text-sm text-muted-foreground">All processing happens in your browser. Your photos never upload to any server, ensuring complete privacy and security.</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">Instant processing with real-time preview. No waiting, no delays - see your duotone effects applied immediately as you adjust settings.</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Professional Quality</h3>
              <p className="text-sm text-muted-foreground">Create stunning duotone effects with professional-grade algorithms. Perfect for social media, marketing materials, and artistic projects.</p>
            </div>
          </div>
        </header>
        
        {/* What is Duotone Section */}
        <section className="mb-16">
          <Card className="p-8 shadow-card">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">What are Duotone Effects?</h2>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-lg mb-4">
                    Duotone photography is a powerful artistic technique that transforms ordinary images into striking visual statements using just two colors. Originally developed for traditional printing processes, this method has found new life in the digital age.
                  </p>
                  <p className="text-base text-muted-foreground mb-6">
                    Our unique pink and green combination creates a perfect balance between warmth and coolness, making your photos stand out with professional sophistication. The pink highlights add warmth and creativity while the green shadows provide depth and tranquility.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      <span className="text-sm">Perfect for portrait photography and skin tones</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Ideal for landscape and nature photography</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Excellent for social media and marketing materials</span>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=600&h=400&fit=crop" 
                    alt="Professional duotone photography example showing pink and green color effects"
                    className="rounded-lg shadow-lg w-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-green-500/20 rounded-lg"></div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* How It Works Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works - Simple 3-Step Process</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Transform your photos into stunning duotone masterpieces with our intuitive, privacy-first editor. No software installation, no account creation, no photo uploads to external servers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Upload Your Photo</h3>
              <p className="text-muted-foreground mb-4">
                Drag and drop or click to select any image from your device. Supports JPEG, PNG, WebP, and most common formats. Your photo stays on your device throughout the entire process.
              </p>
              <img 
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=200&fit=crop" 
                alt="Upload photo interface showing drag and drop functionality"
                className="rounded-lg shadow-md w-full"
              />
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Customize Settings</h3>
              <p className="text-muted-foreground mb-4">
                Adjust the duotone effect with our intuitive controls. Switch between classic and color-blind friendly modes, reverse the color mapping, or fine-tune the intensity for perfect results.
              </p>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop" 
                alt="Photo editing controls and adjustment interface"
                className="rounded-lg shadow-md w-full"
              />
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Download & Share</h3>
              <p className="text-muted-foreground mb-4">
                Instantly download your processed image in high quality. Share directly to social media or save for use in your creative projects. No watermarks, no restrictions.
              </p>
              <img 
                src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop" 
                alt="Download and sharing options for processed photos"
                className="rounded-lg shadow-md w-full"
              />
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="mb-16">
          <Card className="p-8 shadow-card">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">Perfect for Every Creative Project</h2>
              <p className="text-lg text-center text-muted-foreground mb-12 max-w-4xl mx-auto">
                Our duotone editor serves photographers, designers, marketers, and content creators across industries. Discover how pink and green duotone effects can elevate your visual storytelling.
              </p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-lg">
                  <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">Portrait Photography</h3>
                  <p className="text-sm text-muted-foreground">
                    Create striking portrait effects that flatter skin tones. Pink highlights add warmth while green shadows provide depth and sophistication.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">Social Media</h3>
                  <p className="text-sm text-muted-foreground">
                    Make your Instagram, TikTok, and Facebook posts stand out. Consistent duotone aesthetic creates a recognizable brand identity.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">Marketing Materials</h3>
                  <p className="text-sm text-muted-foreground">
                    Create cohesive branding across brochures, websites, and advertisements. Duotone effects convey professionalism and creativity.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
                  <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4 4 4 0 004-4V5z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">Artistic Projects</h3>
                  <p className="text-sm text-muted-foreground">
                    Explore creative expression with unique color treatments. Perfect for exhibitions, portfolios, and experimental photography.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Privacy & Security Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Your Privacy is Our Priority</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Unlike other online editors, we never see your photos. Everything happens in your browser using advanced web technologies, ensuring complete privacy and security.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 shadow-card">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">Local Processing</h3>
                  <p className="text-muted-foreground mb-4">
                    All image processing happens directly in your browser using WebGL and Canvas APIs. Your photos never leave your device, eliminating privacy concerns completely.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                      <span>No server uploads required</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                      <span>Works completely offline</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                      <span>No data stored on external servers</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
            
            <Card className="p-8 shadow-card">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">GDPR Compliant</h3>
                  <p className="text-muted-foreground mb-4">
                    Our privacy-first approach ensures full compliance with GDPR, CCPA, and other data protection regulations. We collect minimal analytics data and never track personal information.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                      <span>No personal data collection</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                      <span>No cookies or tracking</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                      <span>Transparent privacy policy</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Editor Tool Section */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Try Our Duotone Editor</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Upload your photo below and start creating stunning duotone effects instantly. The editor will appear once you select an image.
            </p>
          </div>
        </section>

        {/* Main content */}
        <main className="space-y-4 sm:space-y-8 pb-20 sm:pb-8">
          {!originalFile && !processedImage && (
            <Card className="p-4 sm:p-8 shadow-card mx-2 sm:mx-0">
              <DropzoneUploader onFileSelect={handleFileSelect} />
            </Card>
          )}

          {error && (
            <Card className="p-4 sm:p-6 border-destructive bg-destructive/5 mx-2 sm:mx-0">
              <div className="text-center">
                <p className="text-destructive font-medium mb-4">{error}</p>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors min-h-[44px]"
                >
                  Try Again
                </button>
              </div>
            </Card>
          )}

          {originalFile && (
            <>
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <DuotoneCanvas
                  file={originalFile}
                  onProcessingComplete={handleProcessingComplete}
                  onProcessingError={handleProcessingError}
                  isProcessing={isProcessing}
                  isReversed={debouncedIsReversed}
                  useClassicColors={debouncedUseClassicColors}
                />
              </Card>
              
              {/* Controls - Mobile optimized */}
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <div className="space-y-4">
                  <ColorToggle
                    useClassicColors={useClassicColors}
                    onToggle={handleColorToggle}
                    disabled={isProcessing}
                  />
                  <ReverseToggle
                    checked={isReversed}
                    onCheckedChange={handleReverseToggle}
                    disabled={isProcessing}
                  />
                </div>
              </Card>
            </>
          )}
        </main>

        {/* Blog Preview Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Latest from Our Blog</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Discover expert tips, techniques, and insights about duotone photography, privacy-first editing, and creative visual storytelling.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="overflow-hidden shadow-card hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=400&h=240&fit=crop" 
                  alt="The Art of Duotone Photography blog post featured image"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <span className="text-xs text-pink-600 font-medium uppercase tracking-wide">Photography</span>
                <h3 className="text-lg font-bold mb-2 leading-tight">
                  <a href="/blog/art-of-duotone-photography" className="hover:text-pink-600 transition-colors">
                    The Art of Duotone Photography: Creating Mood with Two Colors
                  </a>
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Discover how duotone effects can transform your photography by using just two colors to create powerful emotional impact...
                </p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span>8 min read</span>
                  <span className="mx-2">•</span>
                  <span>Jan 15, 2025</span>
                </div>
              </div>
            </Card>
            
            <Card className="overflow-hidden shadow-card hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=240&fit=crop" 
                  alt="Privacy-First Photo Editing blog post featured image"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <span className="text-xs text-green-600 font-medium uppercase tracking-wide">Privacy</span>
                <h3 className="text-lg font-bold mb-2 leading-tight">
                  <a href="/blog/privacy-first-photo-editing" className="hover:text-green-600 transition-colors">
                    Privacy-First Photo Editing: Why Local Processing Matters
                  </a>
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Learn why client-side image processing is crucial for protecting your privacy and how our browser-based approach keeps...
                </p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span>6 min read</span>
                  <span className="mx-2">•</span>
                  <span>Jan 12, 2025</span>
                </div>
              </div>
            </Card>
            
            <Card className="overflow-hidden shadow-card hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=240&fit=crop" 
                  alt="Color Psychology blog post featured image"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <span className="text-xs text-purple-600 font-medium uppercase tracking-wide">Design</span>
                <h3 className="text-lg font-bold mb-2 leading-tight">
                  <a href="/blog/color-psychology-pink-green" className="hover:text-purple-600 transition-colors">
                    Color Psychology in Photo Editing: Pink and Green Combinations
                  </a>
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Explore the psychological impact of pink and green color combinations in photography and how they can evoke...
                </p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span>7 min read</span>
                  <span className="mx-2">•</span>
                  <span>Jan 10, 2025</span>
                </div>
              </div>
            </Card>
          </div>
          
          <div className="text-center mt-8">
            <a 
              href="/blog" 
              className="inline-flex items-center px-6 py-3 bg-gradient-duotone text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Read More Articles
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-16">
          <Card className="p-8 shadow-card bg-gradient-to-r from-pink-50 via-purple-50 to-green-50">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Photos?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
                Join thousands of photographers, designers, and creators who trust our privacy-first duotone editor. Start creating stunning visual effects today - no signup required, completely free.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>No account required</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>100% private & secure</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Instant results</span>
                </div>
              </div>
              
              <a 
                href="#editor" 
                className="inline-flex items-center px-8 py-4 bg-gradient-duotone text-white font-bold text-lg rounded-lg hover:opacity-90 transition-opacity shadow-lg"
              >
                Start Editing Now
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </Card>
        </section>

        {/* Enhanced Footer */}
        <footer className="mt-16 pt-12 border-t border-border">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              {/* About Column */}
              <div className="col-span-2">
                <h3 className="text-lg font-bold mb-4 bg-gradient-duotone bg-clip-text text-transparent">
                  Brave Pink Hero Green
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  The world's most privacy-focused duotone photo editor. Transform your images with stunning pink and green effects, all processed locally in your browser for complete security and privacy.
                </p>
                <div className="flex space-x-4">
                  <a 
                    href="https://instagram.com/marjono__" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.987-5.367 11.987-11.988C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.326-1.297L3.827 16.5l-.883-1.224 1.265-.96c-.315-.6-.49-1.297-.49-2.047 0-2.363 1.909-4.272 4.272-4.272s4.272 1.909 4.272 4.272c0 2.363-1.909 4.272-4.272 4.272z"/>
                    </svg>
                  </a>
                </div>
              </div>
              
              {/* Quick Links */}
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About Us</a></li>
                  <li><a href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</a></li>
                  <li><a href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a></li>
                </ul>
              </div>
              
              {/* Legal */}
              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a></li>
                  <li><a href="/terms-of-service" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a></li>
                </ul>
              </div>
            </div>
            
            <div className="pt-8 border-t border-border text-center">
              <p className="text-sm text-muted-foreground">
                © 2025 Brave Pink Hero Green. Privacy-first photo editing for everyone. All processing happens locally in your browser.
              </p>
              <p className="text-xs text-muted-foreground/70 mt-2">
                Developed with ❤️ by <a 
                  href="https://instagram.com/marjono__" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors underline"
                >
                  Marjono
                </a>
              </p>
            </div>
          </div>
        <p className="text-xs text-muted-foreground mt-2">
          <a
            href="https://crystalupscaler.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:text-primary/80"
          >
            CrystalUpscaler
          </a>
        </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
        
        {/* Mobile spacer to prevent sticky download from covering footer */}
        <div className="h-20 sm:hidden" aria-hidden="true" />
      </div>

      {/* Sticky bottom bar for mobile */}
      {processedImage && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border pb-safe sm:hidden">
          <div className="p-4 pb-6">
            <ActionsBar
              processedImage={processedImage}
              onReset={handleReset}
              isMobile={true}
            />
          </div>
        </div>
      )}

      {/* Desktop actions */}
      {processedImage && (
        <div className="hidden sm:block">
          <ActionsBar
            processedImage={processedImage}
            onReset={handleReset}
            isMobile={false}
          />
        </div>
      )}
    </div>
  );
};

export default Index;
