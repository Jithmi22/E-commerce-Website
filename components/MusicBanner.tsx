'use client';

import Image from 'next/image';

export default function MusicBanner() {
  const timeUnits = [
    { value: 23, label: 'Hours' },
    { value: 5, label: 'Days' },
    { value: 59, label: 'Minutes' },
    { value: 35, label: 'Seconds' },
  ];

  return (
    <section className="py-16 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div>
            <p className="text-green-500 font-semibold mb-4 text-sm">Categories</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
              Enhance Your Music Experience
            </h2>
            
            {/* Countdown Circles */}
            <div className="flex gap-6 mb-8">
              {timeUnits.map((unit, idx) => (
                <div key={idx} className="bg-white rounded-full w-20 h-20 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-black">{String(unit.value).padStart(2, '0')}</span>
                  <span className="text-xs text-black font-semibold">{unit.label}</span>
                </div>
              ))}
            </div>

            {/* Buy Now Button */}
            <button className="bg-green-500 hover:bg-green-600 text-black px-8 py-3 rounded font-bold text-lg transition">
              Buy Now!
            </button>
          </div>

          {/* Right Image */}
          <div className="flex justify-center items-center">
            <div className="w-full h-80 relative">
              <Image
                src="/images/jbl.png"
                alt="JBL Music Speaker"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
