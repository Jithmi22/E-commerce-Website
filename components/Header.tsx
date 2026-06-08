export default function Header() {
  return (
    <div className="bg-black text-white py-3 px-4">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex gap-2 text-sm">
          <span>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</span>
          <a href="#" className="underline font-bold">ShopNow</a>
        </div>
        <select className="bg-black text-white text-sm border-none">
          <option>English</option>
          <option>Spanish</option>
          <option>French</option>
        </select>
      </div>
    </div>
  );
}
