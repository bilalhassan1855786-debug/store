export default function Navbar() {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-white shadow-md sticky top-0">
      <h1 className="text-2xl font-bold text-indigo-600">CraftyMarket</h1>
      <nav className="space-x-6 text-gray-600">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">Sell</a>
      </nav>
    </header>
  );
}