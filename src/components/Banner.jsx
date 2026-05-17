const Banner = () => {
  return (
    <section className="py-24 px-6 bg-[#111]">
      <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?q=80&w=1400"
          className="w-full h-[500px] object-cover"
        />

        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center px-6">
          <div>
            <p className="text-[#D4AF37] tracking-[8px] uppercase mb-5">
              New Arrivals
            </p>

            <h2 className="text-5xl md:text-6xl font-light leading-tight">
              Timeless Luxury
            </h2>

            <button className="mt-8 px-10 py-4 bg-[#D4AF37] text-black rounded-full hover:scale-105 duration-500">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
