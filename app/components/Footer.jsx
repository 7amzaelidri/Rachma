export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-800 bg-[#111] p-6 mt-8 text-center text-gray-500 text-sm flex flex-col items-center justify-center gap-2">
      <p>
        &copy; 2026{" "}
        <span className="text-blue-400 font-bold tracking-wider">RACHMA</span>.
        All rights reserved.
      </p>

      {/* Developer Credit */}
      <p className="text-xs text-gray-600">
        Created by{" "}
        <span className="text-gray-400 font-semibold">Hamza Elidrissi</span>{" "}
        &bull;{" "}
        <a
          href="mailto:hamzael777@outlook.fr"
          className="hover:text-blue-400 transition-colors underline decoration-gray-800 underline-offset-4"
        >
          hamzael777@outlook.fr
        </a>
      </p>
    </footer>
  );
}
