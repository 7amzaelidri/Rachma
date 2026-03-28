export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-800 bg-[#111] p-4 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
      <div className="flex gap-6 text-sm font-bold order-2 sm:order-1">
        <a
          href="https://www.instagram.com/rachma_7k"
          className="hover:text-pink-400 transition-colors"
        >
          Instagram
        </a>
        <a
          href="https://wa.me/212763241643"
          className="hover:text-green-400 transition-colors"
        >
          WhatsApp
        </a>
      </div>
      <div className="text-2xl sm:text-3xl font-bold tracking-widest text-blue-400 order-1 sm:order-2">
        RACHMA
      </div>
      <div className="flex gap-4 text-sm font-bold items-center order-3 hidden sm:flex">
        {/* Keeping your placeholders intact but hidden on very small screens to save space */}
        <a href="#"></a>
        <span></span>
      </div>
    </header>
  );
}
