import hero from "../assets/images/hero.png";
import background from "../assets/images/backgroundplant.svg";

function Hero() {
  return (
    <section className="relative min-h-screen bg-[#132315] overflow-hidden text-white">

      {/* Background Plant */}
      <img
        src={background}
        alt="Background"
        className="absolute left-1/2 top-16 -translate-x-1/2 w-[700px] opacity-20"
      />

      <div className="relative max-w-7xl mx-auto px-8 pt-16 flex items-center justify-between">

        {/* LEFT SIDE */}
        <div className="max-w-xl z-20">

          <h1 className="text-[88px] font-bold leading-[90px]">
            Earth's
            <br />
            Exhale
          </h1>

          <p className="text-gray-300 text-lg mt-8 leading-8 max-w-md">
            Earth Exhale symbolizes the purity and vitality of nature.
            Bring freshness into your home with our premium indoor plants.
          </p>

          <div className="flex items-center gap-6 mt-10">

            <button className="border border-white rounded-full px-8 py-3 hover:bg-white hover:text-black transition">
              Buy Now
            </button>

            <button className="flex items-center gap-2 text-lg">
              ▶ Live Demo
            </button>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative w-[560px] h-[560px]">

          {/* Glass Card */}
          <div
            className="
              absolute
              right-0
              top-[90px]
              w-[330px]
              h-[310px]
              rounded-[30px]
              bg-white/10
              backdrop-blur-xl
              border
              border-white/20
              p-8
              z-10
            "
          >

            <div className="mt-28">

              <p className="text-gray-300 text-sm">
                Indoor Plant
              </p>

              <h2 className="text-3xl font-semibold mt-2">
                Aglaonema Plant
              </h2>

              <button className="mt-6 border border-white rounded-full px-7 py-3 hover:bg-white hover:text-black transition">
                Buy Now
              </button>

              <div className="flex justify-between items-center mt-8">

                <span className="text-xl">
                  •••
                </span>

                <span className="text-2xl">
                  →
                </span>

              </div>

            </div>

          </div>

          {/* Hero Plant */}
          <img
            src={hero}
            alt="Hero Plant"
            className="
  absolute
  right-[64px]
top-[53px]
w-[200px]
h-[200px]
  
  
  z-20
"
              
            
          />          {/* Review Card */}
          <div
            className="
              absolute
              left-[-530px]
top-[626px]
              
              bg-white/10
              backdrop-blur-xl
              border
              border-white/20
              rounded-3xl
              p-5
              w-[250px]
              z-30
            "
          >
            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                😊
              </div>

              <div>
                <h4 className="font-semibold">
                  Ronnie Hamill
                </h4>

                <p className="text-yellow-400 text-sm">
                  ★★★★★
                </p>
              </div>

            </div>

            <p className="text-sm text-gray-300 mt-4 leading-6">
              I can't express how much I love my new plant!
              It arrived healthy and beautiful.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;