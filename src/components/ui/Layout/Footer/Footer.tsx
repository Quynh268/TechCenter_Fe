const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-10 pb-6 px-4">
      <div className="w-full max-w-[1360px] mx-auto flex flex-col items-center">
        {/* Logo & title */}
        <div className="flex items-center gap-4 mb-6">
          <img
            src="/totc-logo.png"
            alt="TOTC Logo"
            className="h-10 w-10 object-contain"
          />
          <span className="text-gray-800 font-semibold text-lg">
            Virtual Class
            <br className="hidden md:block" /> for Zoom
          </span>
        </div>
        {/* Newsletter */}
        <div className="mb-6 w-full max-w-md">
          <div className="text-center text-gray-700 font-medium mb-3">
            Subscribe to get our Newsletter
          </div>
          <form className="flex items-center gap-2">
            <input
              type="email"
              placeholder="Your Email"
              className="flex-1 rounded-full border border-gray-200 px-4 py-2 focus:outline-none focus:border-cyan-400 bg-gray-50 text-gray-700"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-cyan-400 to-cyan-500 text-white rounded-full px-6 py-2 font-semibold hover:from-cyan-500 hover:to-cyan-600 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
        {/* Links */}
        <div className="flex flex-wrap justify-center gap-4 text-gray-400 text-sm mb-2">
          <a href="#" className="hover:text-cyan-500 transition">
            Careers
          </a>
          <span>|</span>
          <a href="#" className="hover:text-cyan-500 transition">
            Privacy Policy
          </a>
          <span>|</span>
          <a href="#" className="hover:text-cyan-500 transition">
            Terms & Conditions
          </a>
        </div>
        {/* Copyright */}
        <div className="text-gray-300 text-xs mt-2">
          © 2021 Class Technologies Inc.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
