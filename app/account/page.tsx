import Link from "next/link";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AccountPage() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      <Header />
      <Navbar />

      <main className="flex-1 py-14 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs & Welcome */}
          <div className="flex justify-between items-center mb-16">
            <div className="text-sm">
              <Link href="/" className="text-gray-500 hover:text-black">Home</Link>
              <span className="text-gray-500 mx-2">/</span>
              <span className="text-black font-medium">My Account</span>
            </div>
            <div className="text-sm text-black">
              Welcome! <span className="text-red-500">Md Rimel</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-10">
            {/* Sidebar */}
            <aside className="w-full md:w-64 flex-shrink-0">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-black mb-4">Manage My Account</h3>
                  <ul className="space-y-2 ml-6 text-sm">
                    <li><Link href="/account" className="text-red-500 font-medium">My Profile</Link></li>
                    <li><Link href="#" className="text-gray-500 hover:text-black">Address Book</Link></li>
                    <li><Link href="#" className="text-gray-500 hover:text-black">My Payment Options</Link></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-black mb-4">My Orders</h3>
                  <ul className="space-y-2 ml-6 text-sm">
                    <li><Link href="#" className="text-gray-500 hover:text-black">My Returns</Link></li>
                    <li><Link href="#" className="text-gray-500 hover:text-black">My Cancellations</Link></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-black hover:text-red-500 transition-colors cursor-pointer">
                    My WishList
                  </h3>
                </div>
              </div>
            </aside>

            {/* Main Form */}
            <div className="flex-1 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.04)] border border-gray-50 rounded shadow-sm px-12 py-10">
              <h2 className="text-xl font-medium text-red-500 mb-8">Edit Your Profile</h2>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-black font-medium">First Name</label>
                    <input
                      type="text"
                      defaultValue="Md"
                      className="bg-gray-100 border-none outline-none text-sm px-4 py-3 rounded text-gray-400"
                    />
                  </div>
                  {/* Last Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-black font-medium">Last Name</label>
                    <input
                      type="text"
                      defaultValue="Rimel"
                      className="bg-gray-100 border-none outline-none text-sm px-4 py-3 rounded text-gray-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-black font-medium">Email</label>
                    <input
                      type="email"
                      defaultValue="rimel1111@gmail.com"
                      className="bg-gray-100 border-none outline-none text-sm px-4 py-3 rounded text-gray-400"
                    />
                  </div>
                  {/* Address */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-black font-medium">Address</label>
                    <input
                      type="text"
                      defaultValue="Kingston, 5236, United State"
                      className="bg-gray-100 border-none outline-none text-sm px-4 py-3 rounded text-gray-400"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-4 mt-8">
                  <label className="text-sm text-black font-medium">Password Changes</label>
                  <input
                    type="password"
                    placeholder="Current Password"
                    className="bg-gray-100 border-none outline-none text-sm px-4 py-3 rounded placeholder-gray-400"
                  />
                  <input
                    type="password"
                    placeholder="New Password"
                    className="bg-gray-100 border-none outline-none text-sm px-4 py-3 rounded placeholder-gray-400"
                  />
                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    className="bg-gray-100 border-none outline-none text-sm px-4 py-3 rounded placeholder-gray-400"
                  />
                </div>

                <div className="flex justify-end items-center gap-6 pt-4">
                  <button type="button" className="text-sm text-black hover:text-gray-600 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-8 rounded text-sm transition-colors">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer showServices={false} />
    </div>
  );
}
