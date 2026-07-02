import plant1 from "../assets/images/plant1.png";
import plant2 from "../assets/images/plant2.png";
import plant3 from "../assets/images/plant3.png";
import plant4 from "../assets/images/plant4.png";
import plant5 from "../assets/images/plant5.png";
import plant6 from "../assets/images/plant6.png";

function TopSelling() {
  return (
    <section className="bg-[#132315] text-white py-20">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center mb-16">
          Top Selling Plants
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Card 1 */}
          <div className="bg-[#1C2F20] rounded-3xl p-6 text-center hover:scale-105 transition duration-300">
            <img
              src={plant1}
              alt="Plant"
              className="w-56 h-56 object-contain mx-auto"
            />

            <h3 className="text-2xl font-semibold mt-6">
              Calathea Plant
            </h3>

            <p className="text-gray-400 mt-2">
              Indoor Decorative Plant
            </p>

            <h4 className="text-2xl font-bold mt-5">
              ₹599
            </h4>

            <button className="mt-5 px-6 py-2 border rounded-full hover:bg-white hover:text-black transition">
              Buy Now
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-[#1C2F20] rounded-3xl p-6 text-center hover:scale-105 transition duration-300">
            <img
              src={plant2}
              alt="Plant"
              className="w-56 h-56 object-contain mx-auto"
            />

            <h3 className="text-2xl font-semibold mt-6">
              Monstera
            </h3>

            <p className="text-gray-400 mt-2">
              Indoor Decorative Plant
            </p>

            <h4 className="text-2xl font-bold mt-5">
              ₹499
            </h4>

            <button className="mt-5 px-6 py-2 border rounded-full hover:bg-white hover:text-black transition">
              Buy Now
            </button>
          </div>
                    {/* Card 3 */}
          <div className="bg-[#1C2F20] rounded-3xl p-6 text-center hover:scale-105 transition duration-300">
            <img
              src={plant3}
              alt="Plant"
              className="w-56 h-56 object-contain mx-auto"
            />

            <h3 className="text-2xl font-semibold mt-6">
              Aloe Vera
            </h3>

            <p className="text-gray-400 mt-2">
              Indoor Decorative Plant
            </p>

            <h4 className="text-2xl font-bold mt-5">
              ₹399
            </h4>

            <button className="mt-5 px-6 py-2 border rounded-full hover:bg-white hover:text-black transition">
              Buy Now
            </button>
          </div>

          {/* Card 4 */}
          <div className="bg-[#1C2F20] rounded-3xl p-6 text-center hover:scale-105 transition duration-300">
            <img
              src={plant4}
              alt="Plant"
              className="w-56 h-56 object-contain mx-auto"
            />

            <h3 className="text-2xl font-semibold mt-6">
              Swiss Cheese Plant
            </h3>

            <p className="text-gray-400 mt-2">
              Indoor Decorative Plant
            </p>

            <h4 className="text-2xl font-bold mt-5">
              ₹699
            </h4>

            <button className="mt-5 px-6 py-2 border rounded-full hover:bg-white hover:text-black transition">
              Buy Now
            </button>
          </div>
                    {/* Card 5 */}
          <div className="bg-[#1C2F20] rounded-3xl p-6 text-center hover:scale-105 transition duration-300">
            <img
              src={plant5}
              alt="Plant"
              className="w-56 h-56 object-contain mx-auto"
            />

            <h3 className="text-2xl font-semibold mt-6">
              Sansevieria
            </h3>

            <p className="text-gray-400 mt-2">
              Indoor Decorative Plant
            </p>

            <h4 className="text-2xl font-bold mt-5">
              ₹799
            </h4>

            <button className="mt-5 px-6 py-2 border rounded-full hover:bg-white hover:text-black transition">
              Buy Now
            </button>
          </div>

          {/* Card 6 */}
          <div className="bg-[#1C2F20] rounded-3xl p-6 text-center hover:scale-105 transition duration-300">
            <img
              src={plant6}
              alt="Plant"
              className="w-56 h-56 object-contain mx-auto"
            />

            <h3 className="text-2xl font-semibold mt-6">
              Agave Plant
            </h3>

            <p className="text-gray-400 mt-2">
              Indoor Decorative Plant
            </p>

            <h4 className="text-2xl font-bold mt-5">
              ₹899
            </h4>

            <button className="mt-5 px-6 py-2 border rounded-full hover:bg-white hover:text-black transition">
              Buy Now
            </button>
          </div>

        </div>

      </div>
    </section>
    
  );
}

export default TopSelling;