import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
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

            {/* Right – Login form */}
            <div className="flex flex-col justify-center px-12 py-14 bg-white">
              <h1 className="text-3xl font-semibold text-black mb-2">
                Log in to Exclusive
              </h1>
              <p className="text-gray-500 text-sm mb-10">
                Enter your details below
              </p>

              <form className="flex flex-col gap-6">
                {/* Email or Phone */}
                <div className="border-b border-gray-300 pb-1">
                  <input
                    id="login-email"
                    type="text"
                    placeholder="Email or Phone Number"
                    className="w-full bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none py-1"
                  />
                </div>

                {/* Password */}
                <div className="border-b border-gray-300 pb-1">
                  <input
                    id="login-password"
                    type="password"
                    placeholder="Password"
                    className="w-full bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none py-1"
                  />
                </div>

                {/* Log In + Forget Password row */}
                <div className="flex items-center gap-6 mt-2">
                  <button
                    id="login-submit"
                    type="submit"
                    className="bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-10 rounded text-sm transition-colors"
                  >
                    Log In
                  </button>
                  <a
                    href="#"
                    className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors"
                  >
                    Forget Password?
                  </a>
                </div>
              </form>

              {/* Don't have account */}
              <p className="mt-8 text-sm text-gray-500">
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="text-black font-semibold underline underline-offset-2 hover:text-red-500 transition-colors"
                >
                  Sign Up
                </Link>
              </p>
            </div>

          </div>
        </div>
      </main>

      <Footer showServices={false} />
    </div>
  );
}
