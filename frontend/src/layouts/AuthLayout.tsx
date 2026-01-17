import { Outlet } from 'react-router-dom'

function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      {/* Left Section - Modern Mesh Gradient Glass Design */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden auth-modern-bg">
        {/* Mesh Gradient Base */}
        <div className="absolute inset-0 auth-mesh-gradient"></div>
        
        {/* Organic Blob Shapes */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-400/40 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/40 rounded-full blur-[100px] animate-blob-delayed"></div>
        <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-purple-500/30 rounded-full blur-[90px] animate-blob-slow"></div>
        
        {/* Modern Glass Panels */}
        <div className="absolute top-16 right-24 w-72 h-72 bg-white/[0.03] backdrop-blur-xl rounded-[40px] border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] rotate-[15deg] glass-panel"></div>
        <div className="absolute bottom-20 left-20 w-56 h-56 bg-white/[0.04] backdrop-blur-xl rounded-[30px] border border-white/12 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] -rotate-[12deg] glass-panel-delayed"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        
        {/* Light Rays */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-white/20 via-white/5 to-transparent"></div>
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-white/15 via-white/5 to-transparent"></div>
        
        <div className="relative z-10 flex flex-col justify-center p-6 lg:p-8 xl:p-12 text-white">
          <div className="max-w-lg">
            {/* Logo */}
            <div className="flex items-center gap-2 lg:gap-3 mb-6 lg:mb-8">
              <img 
                src="/images/logos/logo_icon_white.png" 
                alt="Digi Parikshak Logo" 
                className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
              />
              <span className="text-2xl lg:text-3xl font-bold tracking-tight">Digi Parikshak</span>
            </div>
            
            {/* Main content */}
            <div>
              <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 lg:mb-6 leading-tight">
                Secure Biometric Authentication
              </h1>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right Section - White with form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AuthLayout

