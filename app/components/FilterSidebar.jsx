export default function FilterSidebar({ onFilter }) {
  // Back to your requested filters
  const categories = ["All", "Hoodies", "T-shirts"];

  return (
    <div className="bg-[#222] p-4 md:p-6 rounded-lg w-full md:w-64">
      <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4 uppercase text-white">
        Filter by Type
      </h3>
      <div className="flex flex-row md:flex-col gap-2 md:gap-3 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onFilter(cat)}
            className="whitespace-nowrap bg-gray-800 md:bg-transparent px-4 py-2 md:p-0 rounded-full md:rounded-none text-sm md:text-base text-left text-gray-400 hover:text-white transition-colors"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
