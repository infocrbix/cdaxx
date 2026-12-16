// Shared button styles so every page uses the same look.
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm sm:text-base font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 disabled:opacity-50 disabled:cursor-not-allowed";

export const btnPrimary = `${base} bg-blue-600 text-white shadow-md hover:bg-blue-700`;
export const btnOutline = `${base} border border-blue-600 text-blue-700 bg-transparent hover:bg-blue-100`;
export const btnLight = `${base} bg-white text-blue-700 shadow-md hover:bg-blue-50`;
export const btnWhatsApp = `${base} bg-[#25D366] text-white shadow-md hover:bg-[#1ebe5b]`;

export const inputCls =
  "w-full p-3 border border-gray-300 rounded-md bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500";
