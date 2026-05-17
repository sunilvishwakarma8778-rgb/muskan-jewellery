import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative h-[90vh] overflow-hidden flex items-center justify-center bg-black">
      <img
        src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1400"
        alt="hero"
        className="absolute w-full h-full object-cover opacity-40"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-4"
      >
        <h2 className="text-2xl md:text-4xl font-semibold text-[#D4AF37] mb-3 tracking-wider" style={{ fontFamily: "'Poppins', sans-serif", letterSpacing: "0.05em" }}>
          Muskan Jewellers
        </h2>

        <p className="text-[#D4AF37] tracking-[10px] uppercase mb-8">
          Premium Collection
        </p>

        <h1 className="text-5xl md:text-7xl font-light leading-tight">
          Luxury That <br />
          Defines Elegance
        </h1>

        <button className="mt-8 px-10 py-4 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black duration-500 rounded-full tracking-widest">
          Explore Collection
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
