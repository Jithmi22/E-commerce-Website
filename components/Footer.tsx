import Image from "next/image";

export default function Footer({ showServices = true }: { showServices?: boolean }) {
  return (
    <>
      {/* ── Services strip (white background) ── */}
      {showServices && (
      <section className="bg-white py-16 px-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {/* Free Delivery */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-gray-300 bg-black flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M1 3h11l4 9H5L1 3zm14 9l1.5 3H21" />
              </svg>
            </div>
            <div>
              <h3 className="text-black font-bold tracking-wide text-sm uppercase mb-1">FREE AND FAST DELIVERY</h3>
              <p className="text-gray-500 text-sm">Free delivery for all orders over $140</p>
            </div>
          </div>

          {/* 24/7 Customer Service */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-gray-300 bg-black flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3l2 4.5-2.5 1.5a11 11 0 005 5l1.5-2.5L19 13v3a2 2 0 01-2 2A16 16 0 013 5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-black font-bold tracking-wide text-sm uppercase mb-1">24/7 CUSTOMER SERVICE</h3>
              <p className="text-gray-500 text-sm">Friendly 24/7 customer support</p>
            </div>
          </div>

          {/* Money Back Guarantee */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-gray-300 bg-black flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h3 className="text-black font-bold tracking-wide text-sm uppercase mb-1">MONEY BACK GUARANTEE</h3>
              <p className="text-gray-500 text-sm">We reurn money within 30 days</p>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ── Dark footer ── */}
      <footer className="bg-[#1a1a1a] text-gray-400 py-14 px-6">
        <div className="max-w-7xl mx-auto">
          {/* 5-column grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

            {/* Col 1 – Exclusive / Subscribe */}
            <div className="lg:col-span-1">
              <h4 className="text-white font-bold text-lg mb-4">Exclusive</h4>
              <p className="text-white font-semibold mb-2">Subscribe</p>
              <p className="text-sm mb-5">Get 10% off your first order</p>
              {/* Email input */}
              <div className="flex items-center border border-gray-400 rounded-sm overflow-hidden w-full max-w-[240px]">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent text-white placeholder-gray-500 text-sm px-4 py-2.5 flex-1 outline-none min-w-0"
                />
                <button className="px-3 py-2.5 text-white hover:text-gray-300 transition-colors border-l border-gray-400 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Col 2 – Support */}
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Support</h4>
              <ul className="space-y-3 text-sm">
                <li>111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.</li>
                <li><a href="mailto:exclusive@gmail.com" className="hover:text-white transition-colors">exclusive@gmail.com</a></li>
                <li><a href="tel:+880158888899999" className="hover:text-white transition-colors">+88015-88888-9999</a></li>
              </ul>
            </div>

            {/* Col 3 – Account */}
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Account</h4>
              <ul className="space-y-3 text-sm">
                {["My Account", "Login / Register", "Cart", "Wishlist", "Shop"].map((item) => (
                  <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Col 4 – Quick Link */}
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Quick Link</h4>
              <ul className="space-y-3 text-sm">
                {["Privacy Policy", "Terms Of Use", "FAQ", "Contact"].map((item) => (
                  <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Col 5 – Download App */}
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Download App</h4>
              <p className="text-xs text-gray-500 mb-4">Save $3 with App New User Only</p>

              {/* QR + store badges */}
              <div className="flex gap-3 mb-6">
                {/* QR code */}
                <div className="flex-shrink-0">
                  <Image
                    src="/images/Qrcode .png"
                    alt="QR Code"
                    width={80}
                    height={80}
                    className="rounded"
                  />
                </div>

                {/* Google Play + App Store */}
                <div className="flex flex-col gap-2">
                  <a href="#" className="hover:opacity-80 transition-opacity">
                    <Image
                      src="/images/google-play.png"
                      alt="Get it on Google Play"
                      width={120}
                      height={40}
                      className="object-contain rounded"
                    />
                  </a>
                  <a href="#" className="hover:opacity-80 transition-opacity">
                    <Image
                      src="/images/apple-store.png"
                      alt="Download on the App Store"
                      width={120}
                      height={40}
                      className="object-contain rounded"
                    />
                  </a>
                </div>
              </div>

              {/* Social icons */}
              <div className="flex gap-4">
                {/* Facebook */}
                <a href="#" aria-label="Facebook" className="text-white hover:text-gray-300 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                </a>
                {/* Twitter / X */}
                <a href="#" aria-label="Twitter" className="text-white hover:text-gray-300 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                {/* Instagram */}
                <a href="#" aria-label="Instagram" className="text-white hover:text-gray-300 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                  </svg>
                </a>
                {/* LinkedIn */}
                <a href="#" aria-label="LinkedIn" className="text-white hover:text-gray-300 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-500">
            <p>© Copyright Rimel 2022. All right reserved</p>
          </div>
        </div>
      </footer>
    </>
  );
}
