
import React from 'react';

const icons = {
  report: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>,
  track: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  participate: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
};

type CitizenView = 'home' | 'report' | 'track' | 'participate';

interface HomePageProps {
  setView: (view: CitizenView) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setView }) => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl font-display">
                  <span className="block xl:inline">Your Voice,</span>{' '}
                  <span className="block text-vibrant-teal xl:inline">Our Action.</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Help us build a better city. Report issues, track progress, and see the impact of your contributions in real-time.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <a
                      onClick={() => setView('report')}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-vibrant-teal hover:bg-teal-600 md:py-4 md:text-lg md:px-10 cursor-pointer"
                    >
                      Report an Issue Now
                    </a>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" src="https://picsum.photos/1000/800?random=1" alt="Happy citizens in a clean city" />
        </div>
      </div>

      {/* Counter Widget */}
      <div className="bg-teal-50">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8">
            <div className="text-center">
                <p className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                    <span className="block">4,721</span>
                </p>
                <p className="text-lg font-medium text-teal-600">
                    Issues Resolved in the Last 30 Days
                </p>
            </div>
        </div>
      </div>


      {/* Feature Cards Section */}
      <div className="py-12 bg-white">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8">
          <h2 className="sr-only">How you can contribute.</h2>
          <div className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
            <div onClick={() => setView('report')} className="group relative p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-vibrant-teal bg-gray-50 rounded-lg cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-vibrant-teal text-white group-hover:bg-teal-600 transition-colors">
                    {icons.report}
                </div>
                <div className="mt-8">
                    <h3 className="text-lg font-medium text-gray-900">
                        <span className="absolute inset-0" aria-hidden="true"></span>
                        Report an Issue
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                        Spotted a pothole, graffiti, or broken streetlight? Let us know with our simple, quick reporting form.
                    </p>
                </div>
            </div>
            <div onClick={() => setView('track')} className="group relative p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-vibrant-teal bg-gray-50 rounded-lg cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-vibrant-teal text-white group-hover:bg-teal-600 transition-colors">
                    {icons.track}
                </div>
                <div className="mt-8">
                    <h3 className="text-lg font-medium text-gray-900">
                        <span className="absolute inset-0" aria-hidden="true"></span>
                        Track Your Reports
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                        See the status of your submissions in real-time, from "Submitted" to "Resolved," and get estimated resolution times.
                    </p>
                </div>
            </div>
            <div onClick={() => setView('participate')} className="group relative p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-vibrant-teal bg-gray-50 rounded-lg cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-vibrant-teal text-white group-hover:bg-teal-600 transition-colors">
                    {icons.participate}
                </div>
                <div className="mt-8">
                    <h3 className="text-lg font-medium text-gray-900">
                        <span className="absolute inset-0" aria-hidden="true"></span>
                        Participate & View Data
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                        Explore public data, see where issues are most common, and understand how the city is performing.
                    </p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
