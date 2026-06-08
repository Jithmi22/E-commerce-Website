import Image from "next/image";

export default function NewArrival() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-5 h-10 bg-red-500 rounded-sm"></div>
          <span className="text-red-500 font-semibold">Featured</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-black">New Arrival</h2>

        {/* Main Grid */}
        <div
          className="grid gap-6"
          style={{
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "auto auto",
          }}
        >
          {/* ── LEFT: PlayStation 5 (spans 2 rows) ── */}
          <div
            className="relative bg-black text-white rounded-lg overflow-hidden"
            style={{ gridRow: "1 / 3", minHeight: "500px" }}
          >
            {/* PS5 image – anchored bottom-center */}
            <div className="absolute inset-0 flex items-end justify-center pb-24">
              <Image
                src="/images/playstation.png"
                alt="PlayStation 5"
                width={340}
                height={340}
                className="object-contain drop-shadow-2xl"
                style={{ maxHeight: "72%" }}
              />
            </div>

            {/* Text overlay – bottom-left */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                PlayStation 5
              </h3>
              <p className="text-gray-300 text-sm mb-4 max-w-[220px]">
                Black and White version of the PS5 coming out on sale.
              </p>
              <a
                href="#"
                className="text-white font-semibold underline underline-offset-4 hover:text-gray-300 transition-colors"
              >
                Shop Now
              </a>
            </div>
          </div>

          {/* ── TOP-RIGHT: Women's Collections ── */}
          <div
            className="relative bg-black text-white rounded-lg overflow-hidden"
            style={{ minHeight: "240px" }}
          >
            {/* Women image – anchored right */}
            <div className="absolute inset-0 flex items-center justify-end">
              <Image
                src="/images/women.png"
                alt="Women's Collections"
                width={220}
                height={260}
                className="object-contain h-full"
                style={{ maxHeight: "100%" }}
              />
            </div>

            {/* Text overlay – bottom-left */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl font-bold mb-1">Women&apos;s Collections</h3>
              <p className="text-gray-300 text-xs mb-3 max-w-[180px]">
                Featured woman collections that give you another vibe.
              </p>
              <a
                href="#"
                className="text-white font-semibold underline underline-offset-4 hover:text-gray-300 transition-colors text-sm"
              >
                Shop Now
              </a>
            </div>
          </div>

          {/* ── BOTTOM-RIGHT: 2-column sub-grid (Speakers + Perfume) ── */}
          <div className="grid grid-cols-2 gap-6">
            {/* Speakers */}
            <div
              className="relative bg-black text-white rounded-lg overflow-hidden"
              style={{ minHeight: "220px" }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/images/speakers.png"
                  alt="Speakers"
                  width={160}
                  height={160}
                  className="object-contain"
                  style={{ maxHeight: "55%" }}
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-base font-bold mb-1">Speakers</h3>
                <p className="text-gray-300 text-xs mb-2">
                  Amazon wireless speakers
                </p>
                <a
                  href="#"
                  className="text-white font-semibold underline underline-offset-4 hover:text-gray-300 transition-colors text-xs"
                >
                  Shop Now
                </a>
              </div>
            </div>

            {/* Perfume */}
            <div
              className="relative bg-black text-white rounded-lg overflow-hidden"
              style={{ minHeight: "220px" }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/images/perfume.png"
                  alt="Perfume"
                  width={120}
                  height={160}
                  className="object-contain"
                  style={{ maxHeight: "55%" }}
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-base font-bold mb-1">Perfume</h3>
                <p className="text-gray-300 text-xs mb-2">
                  GUCCI INTENSE OUD EDP
                </p>
                <a
                  href="#"
                  className="text-white font-semibold underline underline-offset-4 hover:text-gray-300 transition-colors text-xs"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

