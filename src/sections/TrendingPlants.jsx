import trending1 from "../assets/images/trending1.png";
import trending2 from "../assets/images/trending2.png";

function TrendingPlants() {
  return (
    <section className="bg-[#132315] text-white py-20">
      <h2 className="text-3xl font-bold text-center mb-12">
        Our Trendy Plants
      </h2>

      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        {/* Card 1 */}
        <div className="bg-white/10 backdrop-blur-md rounded-[40px] p-8 flex justify-between items-center">
          <img src={trending1} alt="Plant" className="w-64" />

          <div>
            <h3 className="text-2xl font-semibold">
              For Your Desks Decorations
            </h3>

            <p className="text-gray-300 mt-3">
              Perfect indoor decoration plant.
            </p>

            <h4 className="text-2xl font-bold mt-5">Rs. 599/-</h4>

            <button className="border border-white px-6 py-2 rounded-full mt-4">
              Explore
            </button>
          </div>
        </div>

        {/* Card 2 */}

        <div className="bg-white/10 backdrop-blur-md rounded-[40px] p-8 flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-semibold">
              For Your Desks Decorations
            </h3>

            <p className="text-gray-300 mt-3">
              Perfect indoor decoration plant.
            </p>

            <h4 className="text-2xl font-bold mt-5">Rs. 399/-</h4>

            <button className="border border-white px-6 py-2 rounded-full mt-4">
              Explore
            </button>
          </div>

          <img src={trending2} alt="Plant" className="w-64" />
        </div>
      </div>
    </section>
  );
}

export default TrendingPlants;
