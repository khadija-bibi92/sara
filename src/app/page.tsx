"use client";

export default function Page() {
  return (
    <div className="scroll-smooth">
      {/* Navbar */}
      <header className="p-4 bg-blue-600 text-white flex gap-6 justify-center sticky top-0 shadow-md z-50">
        <a href="#home" className="hover:text-yellow-300">Home</a>
        <a href="#about" className="hover:text-yellow-300">About</a>
        <a href="#services" className="hover:text-yellow-300">Services</a>
        <a href="#contact" className="hover:text-yellow-300">Contact</a>
      </header>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200">
        <h1 className="text-5xl font-extrabold mb-6 text-blue-700">🏠 Welcome to Home</h1>
        <img src="/pic.jpg" alt="Home" className="rounded-2xl shadow-lg w-96 hover:scale-105 transition" />
        <p className="mt-4 text-lg text-gray-700 max-w-xl text-center">
          This is the home section of our Next.js + Tailwind project. Explore About, Services, and Contact below!
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-white to-gray-100">
        <h1 className="text-5xl font-extrabold mb-6 text-gray-800">ℹ About Us</h1>
        <img src="/kee.jpg" alt="About" className="rounded-2xl shadow-lg w-96 mb-6 hover:scale-105 transition" />
        <p className="max-w-2xl text-center text-gray-600 text-lg leading-relaxed mb-8">
          We are a passionate team dedicated to building modern and user-friendly web apps.
          Our mission is to create fast, reliable, and scalable solutions for everyone.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-gray-50 to-gray-200">
        <h1 className="text-5xl font-extrabold mb-10 text-green-700">🛠 Our Services</h1>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl">
          <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition">
            <h2 className="text-xl font-semibold mb-2">💻 Web Development</h2>
            <p>We build modern, fast, and scalable websites using Next.js, React, and Tailwind CSS.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition">
            <h2 className="text-xl font-semibold mb-2">🎨 UI/UX Design</h2>
            <p>Clean and user-friendly designs that improve user experience and engagement.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition">
            <h2 className="text-xl font-semibold mb-2">⚡ SEO Optimization</h2>
            <p>Rank higher in search results and reach more customers with optimized websites.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200">
        <h1 className="text-5xl font-extrabold mb-6 text-blue-800">📩 Contact Us</h1>
        <img src="/vc.jpg" alt="Contact" className="rounded-2xl shadow-lg w-96 mb-6 hover:scale-105 transition" />
        <div className="space-y-2 mb-6 text-center">
          <p>📞 Phone: +92 300 1234567</p>
          <p>📧 Email: info@example.com</p>
          <p>🏢 Address: Karachi, Pakistan</p>
        </div>
      </section>
    </div>
  );
}