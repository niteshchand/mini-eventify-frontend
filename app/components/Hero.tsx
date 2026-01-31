export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white">
      
      {/* Decorative blur */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-pink-500 opacity-30 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500 opacity-30 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
        
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Discover & Book <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
            Amazing Events
          </span>
        </h1>

        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-white/90">
          Find concerts, workshops, meetups, and experiences —  
          curated just for you, all in one place.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/events"
            className="px-8 py-4 rounded-xl bg-white text-indigo-700 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition"
          >
            Explore Events
          </a>

          <a
            href="/register"
            className="px-8 py-4 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition"
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  );
}
