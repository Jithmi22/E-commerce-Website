import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      <Header />
      <Navbar />

      <main className="flex-1">
        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="text-sm">
            <Link href="/" className="text-gray-500 hover:text-black">Home</Link>
            <span className="text-gray-500 mx-2">/</span>
            <span className="text-black font-medium">About</span>
          </div>
        </div>

        {/* Our Story Section */}
        <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-24">
          <div className="pr-10">
            <h1 className="text-[54px] font-semibold text-black tracking-tight leading-tight mb-8">
              Our Story
            </h1>
            <p className="text-black text-[15px] leading-relaxed mb-6">
              Launced in 2015, Exclusive is South Asia&apos;s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region.
            </p>
            <p className="text-black text-[15px] leading-relaxed">
              Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging from consumer.
            </p>
          </div>
          <div className="relative w-full h-[550px] rounded overflow-hidden">
            <Image
              src="/images/girls.png"
              alt="Two women shopping"
              fill
              className="object-cover"
              priority
            />
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {/* Card 1 */}
          <div className="border border-gray-300 rounded flex flex-col items-center justify-center py-8 hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors group cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-gray-300 group-hover:bg-red-400 flex items-center justify-center mb-4 transition-colors">
              <div className="w-11 h-11 rounded-full bg-black group-hover:bg-white flex items-center justify-center transition-colors">
                <svg className="w-6 h-6 text-white group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-1 text-black group-hover:text-white transition-colors">10.5k</h3>
            <p className="text-sm text-black group-hover:text-white transition-colors">Sellers active our site</p>
          </div>

          {/* Card 2 (Active state) */}
          <div className="border border-red-500 bg-red-500 text-white rounded flex flex-col items-center justify-center py-8 cursor-pointer shadow-lg shadow-red-500/30">
            <div className="w-16 h-16 rounded-full bg-white/30 flex items-center justify-center mb-4">
              <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center">
                <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-1">33k</h3>
            <p className="text-sm">Mopnthly Produduct Sale</p>
          </div>

          {/* Card 3 */}
          <div className="border border-gray-300 rounded flex flex-col items-center justify-center py-8 hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors group cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-gray-300 group-hover:bg-red-400 flex items-center justify-center mb-4 transition-colors">
              <div className="w-11 h-11 rounded-full bg-black group-hover:bg-white flex items-center justify-center transition-colors">
                <svg className="w-6 h-6 text-white group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-1 text-black group-hover:text-white transition-colors">45.5k</h3>
            <p className="text-sm text-black group-hover:text-white transition-colors">Customer active in our site</p>
          </div>

          {/* Card 4 */}
          <div className="border border-gray-300 rounded flex flex-col items-center justify-center py-8 hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors group cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-gray-300 group-hover:bg-red-400 flex items-center justify-center mb-4 transition-colors">
              <div className="w-11 h-11 rounded-full bg-black group-hover:bg-white flex items-center justify-center transition-colors">
                <svg className="w-6 h-6 text-white group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-1 text-black group-hover:text-white transition-colors">25k</h3>
            <p className="text-sm text-black group-hover:text-white transition-colors">Anual gross sale in our site</p>
          </div>
        </section>

        {/* Team Section */}
        <section className="max-w-7xl mx-auto px-6 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="flex flex-col">
              <div className="bg-[#f5f5f5] rounded pt-8 px-8 h-[400px] flex items-end justify-center overflow-hidden mb-6">
                <Image src="/images/image 2.png" alt="Tom Cruise" width={400} height={400} className="w-full h-full object-contain object-bottom" />
              </div>
              <h3 className="text-2xl font-semibold text-black mb-1">Tom Cruise</h3>
              <p className="text-black text-sm mb-3">Founder & Chairman</p>
              <div className="flex gap-4">
                <a href="#" className="text-black hover:text-red-500"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></a>
                <a href="#" className="text-black hover:text-red-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
                <a href="#" className="text-black hover:text-red-500"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="flex flex-col">
              <div className="bg-[#f5f5f5] rounded pt-8 px-8 h-[400px] flex items-end justify-center overflow-hidden mb-6">
                <Image src="/images/image 3.png" alt="Emma Watson" width={400} height={400} className="w-full h-full object-contain object-bottom" />
              </div>
              <h3 className="text-2xl font-semibold text-black mb-1">Emma Watson</h3>
              <p className="text-black text-sm mb-3">Managing Director</p>
              <div className="flex gap-4">
                <a href="#" className="text-black hover:text-red-500"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></a>
                <a href="#" className="text-black hover:text-red-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
                <a href="#" className="text-black hover:text-red-500"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="flex flex-col">
              <div className="bg-[#f5f5f5] rounded pt-8 px-8 h-[400px] flex items-end justify-center overflow-hidden mb-6">
                <Image src="/images/image 4.png" alt="Will Smith" width={400} height={400} className="w-full h-full object-contain object-bottom" />
              </div>
              <h3 className="text-2xl font-semibold text-black mb-1">Will Smith</h3>
              <p className="text-black text-sm mb-3">Product Designer</p>
              <div className="flex gap-4">
                <a href="#" className="text-black hover:text-red-500"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></a>
                <a href="#" className="text-black hover:text-red-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
                <a href="#" className="text-black hover:text-red-500"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
              </div>
            </div>
          </div>
          
          {/* Carousel indicators */}
          <div className="flex justify-center gap-3 mt-10">
            <button className="w-3 h-3 rounded-full bg-gray-300"></button>
            <button className="w-3 h-3 rounded-full bg-gray-300"></button>
            <button className="w-3 h-3 rounded-full bg-red-500 ring-4 ring-red-500/30"></button>
            <button className="w-3 h-3 rounded-full bg-gray-300"></button>
            <button className="w-3 h-3 rounded-full bg-gray-300"></button>
          </div>
        </section>

      </main>

      <Footer showServices={true} />
    </div>
  );
}
