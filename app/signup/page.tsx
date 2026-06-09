import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SignUpPage() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />
      <Navbar />

      {/* Main content */}
      <main className="flex-1 py-10 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 shadow-sm">
            {/* Left – shopping image */}
            <div className="relative hidden md:block bg-[#cbe4e8] rounded-l-sm overflow-hidden min-h-[520px]">
              <Image
                src="/images/image1.png"
                alt="Shopping illustration"
                fill
                className="object-contain p-8"
                priority
              />
            </div>

            {/* Right – Sign Up form */}
            <div className="flex flex-col justify-center px-12 py-14 bg-white">
              <h1 className="text-3xl font-semibold text-black mb-2">
                Create an account
              </h1>
              <p className="text-gray-500 text-sm mb-8">
                Enter your details below
              </p>

              <form className="flex flex-col gap-6">
                {/* Name */}
                <div className="border-b border-gray-300 pb-1">
                  <input
                    id="signup-name"
                    type="text"
                    placeholder="Name"
                    className="w-full bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none py-1"
                  />
                </div>

                {/* Email or Phone */}
                <div className="border-b border-gray-300 pb-1">
                  <input
                    id="signup-email"
                    type="text"
                    placeholder="Email or Phone Number"
                    className="w-full bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none py-1"
                  />
                </div>

                {/* Password */}
                <div className="border-b border-gray-300 pb-1">
                  <input
                    id="signup-password"
                    type="password"
                    placeholder="Password"
                    className="w-full bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none py-1"
                  />
                </div>

                {/* Create Account button */}
                <button
                  id="signup-submit"
                  type="submit"
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 rounded text-sm transition-colors"
                >
                  Create Account
                </button>

                {/* Sign up with Google */}
                <button
                  id="signup-google"
                  type="button"
                  className="w-full border border-gray-300 hover:border-gray-400 text-gray-700 font-medium py-3 rounded text-sm flex items-center justify-center gap-3 transition-colors"
                >
                  {/* Google G logo */}
                  <svg className="w-5 h-5" viewBox="0 0 48 48">
                    <path fill="#EA4335" d="M24 9.5c3.14 0 5.95 1.08 8.17 2.85l6.1-6.1C34.36 2.99 29.44 1 24 1 14.82 1 7.07 6.48 3.7 14.22l7.13 5.54C12.57 13.27 17.83 9.5 24 9.5z"/>
                    <path fill="#4285F4" d="M46.1 24.55c0-1.64-.15-3.22-.42-4.73H24v8.96h12.43c-.54 2.9-2.18 5.36-4.63 7.01l7.19 5.59C42.93 37.27 46.1 31.4 46.1 24.55z"/>
                    <path fill="#FBBC05" d="M10.83 28.24A14.55 14.55 0 019.5 24c0-1.48.25-2.91.69-4.24l-7.13-5.54A23.9 23.9 0 001 24c0 3.86.92 7.5 2.55 10.72l7.28-6.48z"/>
                    <path fill="#34A853" d="M24 47c5.44 0 10.01-1.8 13.35-4.9l-7.19-5.59C28.3 38.05 26.27 38.5 24 38.5c-6.17 0-11.43-3.77-13.17-9.26l-7.28 6.48C7.07 43.52 14.82 47 24 47z"/>
                  </svg>
                  Sign up with Google
                </button>

                {/* Already have account */}
                <p className="text-center text-sm text-gray-500">
                  Already have account?{" "}
                  <Link href="/login" className="text-black font-semibold underline underline-offset-2 hover:text-red-500 transition-colors">
                    Log in
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer showServices={false} />
    </div>
  );
}
