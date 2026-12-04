import React from 'react';
import { Home, ArrowLeft, SearchX } from 'lucide-react';

export function NotFoundPage({ setActiveTab }) {
  return (
    <section className="min-h-[75vh] flex items-center justify-center px-6 py-20 bg-[#F8FAFC]">
      <div className="max-w-2xl w-full text-center">

        {/* 404 Illustration */}
        <div className="relative mb-8">
          <h1 className="text-[130px] sm:text-[180px] font-black leading-none text-[#E2E8F0]">
            404
          </h1>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white shadow-xl flex items-center justify-center">
              <SearchX size={48} className="text-[#D9AD32]" />
            </div>
          </div>
        </div>

        {/* Content */}
        <span className="inline-block px-4 py-2 rounded-full bg-[#D9AD32]/10 text-[#9A7415] text-sm font-bold mb-5">
          PAGE NOT FOUND
        </span>

        <h2 className="text-3xl sm:text-5xl font-bold text-[#050B14] mb-5">
          Oops! We Lost This Page.
        </h2>

        <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-lg mx-auto mb-9">
          The page you're looking for may have been moved, deleted,
          or the URL might be incorrect. Let's get you back on track.
        </p>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <button
            onClick={() => setActiveTab('home')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#D9AD32] text-[#050B14] font-bold hover:bg-[#C49A25] transition-all duration-300 shadow-lg shadow-yellow-600/10"
          >
            <Home size={19} />
            Back to Homepage
          </button>

          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold hover:border-[#D9AD32] transition-all duration-300"
          >
            <ArrowLeft size={19} />
            Go Back
          </button>

        </div>

        <p className="mt-12 text-sm text-gray-400">
          Need assistance? We're always happy to help.
        </p>

      </div>
    </section>
  );
}