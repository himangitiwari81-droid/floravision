import o2plant from "../assets/images/o2plant.png";

function O2Plants() {
  return (
    <section className="pt-[0] py-24 text-white">
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[40px] p-10 flex flex-col lg:flex-row items-center justify-between gap-10">

        {/* Left Side */}
        <div className="max-w-lg">
          <h2 className="text-4xl font-bold mb-6">
            We Have Small And Best O₂ Plants Collection's
          </h2>

          <p className="text-gray-300 leading-8 mb-8">
            Bring nature into your home with our premium oxygen-rich indoor
            plants. They purify the air, improve your mood, and enhance your
            living space.
          </p>

          <button className="px-8 py-3 rounded-full border border-white hover:bg-white hover:text-[#132315] transition duration-300">
            Explore
          </button>
        </div>

        {/* Right Side */}
        <div>
          <img
            src={o2plant}
            alt="O2 Plant"
            className="w-[380px] object-contain"
          />
        </div>

      </div>
    </section>
  );
}

export default O2Plants;