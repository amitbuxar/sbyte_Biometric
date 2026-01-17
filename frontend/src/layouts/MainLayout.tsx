import { Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="bg-primary shadow-md border-b border-light">
        <div className="container">
          <div className="flex justify-between items-center h-12 lg:h-14">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04c.026-.885.086-1.8.211-2.741m.956 3.587c-1.15.073-2.3.149-3.44.229C5.373 19.25 3 15.862 3 12c0-4.97 3.806-9.028 8.677-9.499.093-.016.188-.03.283-.043C10.752 2.678 11 3.14 11 3.625V6.5c0 .276.224.5.5.5h4.5c.276 0 .5-.224.5-.5v-2.875c0-.485.248-.947.64-1.167.093-.013.188-.027.283-.043C21.194 2.972 25 7.03 25 12c0 3.862-2.373 7.25-5.768 8.617-.14-.08-.28-.156-.44-.229m.956-3.587c.125.941.185 1.856.211 2.741m-3.44 2.04C16.009 18.799 17 15.517 17 12c0-3.517-.991-6.799-2.753-9.571m-3.44 2.04c.026.885.086 1.8.211 2.741m.956-3.587c-1.15-.073-2.3-.149-3.44-.229C5.373 4.75 3 8.138 3 12c0 4.97 3.806 9.028 8.677 9.499.093.016.188.03.283.043.392.22.64.682.64 1.167V21.5c0 .276-.224.5-.5.5H7.5c-.276 0-.5-.224-.5-.5v2.875c0 .485-.248.947-.64 1.167-.093.013-.188.027-.283.043C2.806 21.028-1 16.97-1 12c0-4.97 3.806-9.028 8.677-9.499z" />
                </svg>
              </div>
              <h1 className="heading-4 text-primary">Digi Parikshak</h1>
            </div>
            <nav className="flex items-center gap-4">
              {/* Add navigation items here */}
            </nav>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container py-4 lg:py-6">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout

