export default function S05_UrvashiTravels() {
  return (
    <section
      id="urvashi-travels"
      data-section="urvashi-travels"
      aria-label="The reveal"
      className="relative w-full h-[180vh] bg-black"
    >
      {/*
        Scroll stage: the persistent Urvashi layer travels across this distance
        while the background warms from night to ivory.
      */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#111111] to-[#FAF7F2]" />

        <div className="travel-backdrop-text relative z-10 text-center px-6 will-change-transform">
          <span className="text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#C09A6B] block mb-3 font-mono">
            The Reveal
          </span>
          <p className="heading-editorial text-3xl md:text-5xl text-white/90 font-light">
            An Iconic Horizon <span className="italic text-[#E6CFA8]">Unfolds</span>
          </p>
        </div>
      </div>
    </section>
  );
}
