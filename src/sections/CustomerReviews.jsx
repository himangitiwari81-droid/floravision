// Pehle, ensure kijiye ki aapne safe images import ki hain (profile face-shots).
import review1 from "../assets/images/review1.png"; // Use clean avatar images
import review2 from "../assets/images/review2.png";
import review3 from "../assets/images/review3.png";

function CustomerReviews() {
  const reviews = [
    {
      image: review1, // clean face cutout
      name: "Shelly Russel",
      review: "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
    },
    {
      image: review2,
      name: "Lula Rolfson",
      review: "Each one has its own unique charm and personality, and they’ve already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    },
    {
      image: review3,
      name: "Carol Huels",
      review: "It’s like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!",
    },
  ];

  return (
    // SEAMLESS INTEGRATION: Hume yahan background transparent rakhna hai taaki pure page ka main background hi is page ka main background bane.
    // Ensure that your global styles or parent container sets the main page background to: #0a110b or similar deep dark-green.
    <section className="py-24 font-sans antialiased text-white bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* FIGMA HEADER: Clean brackets made with CSS, perfectly centered */}
        <div className="flex justify-center mb-16">
          <div className="relative px-6 py-2">
            {/* Elegant thin brackets */}
            <span className="absolute left-0 top-0 bottom-0 w-2.5 border-t border-b border-l border-[#52795d]/50 rounded-l-md"></span>
            
            <h2 className="text-4xl font-medium tracking-wide text-white">
              Customer Review
            </h2>
            
            <span className="absolute right-0 top-0 bottom-0 w-2.5 border-t border-b border-r border-[#52795d]/50 rounded-r-md"></span>
          </div>
        </div>

        {/* CARDS LAYOUT: Perfectly spaced in a single grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((item, index) => (
            <div
              key={index}
              // REFINED COLOR & SHADOW: Deep tone card background, border for focus, and soft shadow for seamless premium feel.
              className="bg-[#131e13] border border-white/5 rounded-[32px] p-8 flex flex-col gap-6 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Header: Avatar + Info */}
              <div className="flex items-center gap-4">
                {/* CLEAN AVATAR container */}
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 flex-shrink-0 bg-neutral-900">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-medium tracking-wide text-white antialiased">
                    {item.name}
                  </h3>
                  {/* Figma-style tiny, refined stars */}
                  <div className="text-amber-500 text-[10px] mt-1.5 tracking-wider flex gap-0.5">
                    ★★★★★
                  </div>
                </div>
              </div>

              {/* Review Text: Soft contrast grayish-green for better readability and a less "harsh" look. */}
              <p className="text-[#a3b3a6] text-[15px] leading-relaxed font-normal antialiased">
                {item.review}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomerReviews;