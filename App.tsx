import { VisualCarousel } from './components/VisualCarousel'

export default function App() {
  return (
    <div className="bg-background">
      {/* Header with Company Name */}
      <header className="absolute top-6 right-6 z-10">
        <h1 className="text-xs tracking-[0.2em] font-medium text-foreground/60 uppercase">
          Strange Computer
        </h1>
      </header>
      
      {/* Main Content - Split Layout */}
      <div className="flex min-h-screen">
        {/* Left Panel - Hero Content */}
        <div className="flex-1 flex flex-col px-8 lg:px-16">
          {/* Navigation Buttons */}
          <div className="flex items-center justify-start gap-8 pt-8 mb-16">
            <button className="text-sm tracking-wide text-foreground/70 hover:text-foreground transition-colors duration-200 relative group">
              Login
              <div className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full"></div>
            </button>
            <button className="text-sm tracking-wide text-foreground/70 hover:text-foreground transition-colors duration-200 relative group">
              Book a call
              <div className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full"></div>
            </button>
            <button className="text-sm tracking-wide px-4 py-2 border border-foreground/20 hover:border-foreground/40 text-foreground/80 hover:text-foreground transition-all duration-200 rounded-sm">
              See plans
            </button>
          </div>
          
          {/* Hero Content - Centered */}
          <div className="flex-1 flex items-center justify-center">
            <div className="max-w-lg">
              {/* Main Hero Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-6 text-foreground">
                Strange Designs
                <br />
                <span className="text-foreground/60">for Everyone</span>
              </h1>
              
              {/* Secondary Text */}
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Agency & Design using modern tools and tactics
              </p>
              
              {/* Accent Line */}
              <div className="w-16 h-0.5 bg-primary mt-8"></div>
            </div>
          </div>
        </div>
        
        {/* Right Panel - Visual Storytelling Carousel */}
        <div className="flex-1 p-6 lg:p-8">
          <div className="h-full min-h-[600px]">
            <VisualCarousel />
          </div>
        </div>
      </div>

      {/* Process Cards Section */}
      <section className="px-8 lg:px-16 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Subscribe Card */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 p-8 lg:p-10 hover:shadow-lg transition-all duration-300 border border-blue-100/50">
              <div className="flex flex-col h-full min-h-[280px] justify-end">
                <div className="space-y-4">
                  <h3 className="text-2xl font-medium text-foreground">Subscribe</h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Subscribe to a plan & let's get started on your designs & website
                  </p>
                </div>
              </div>
              <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-blue-200/40 group-hover:bg-blue-200/60 transition-colors duration-300"></div>
            </div>

            {/* Request Card */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 lg:p-10 hover:shadow-lg transition-all duration-300 border border-emerald-100/50">
              <div className="flex flex-col h-full min-h-[280px] justify-end">
                <div className="space-y-4">
                  <h3 className="text-2xl font-medium text-foreground">Request</h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    We build what you like, and make it work
                  </p>
                </div>
              </div>
              <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-emerald-200/40 group-hover:bg-emerald-200/60 transition-colors duration-300"></div>
            </div>

            {/* Receive Card */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-8 lg:p-10 hover:shadow-lg transition-all duration-300 border border-purple-100/50">
              <div className="flex flex-col h-full min-h-[280px] justify-end">
                <div className="space-y-4">
                  <h3 className="text-2xl font-medium text-foreground">Receive</h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Receive strange designs and website improvements/updates
                  </p>
                </div>
              </div>
              <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-purple-200/40 group-hover:bg-purple-200/60 transition-colors duration-300"></div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}