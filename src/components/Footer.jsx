import footerLogo from "../assets/images/footerlogo.png";

function Footer() {
  return (
    <footer className="py-20">
      <div className="grid md:grid-cols-3 gap-16">

        {/* Left */}
        <div>
          <img
            src={footerLogo}
            alt="FloraVision"
            className="w-40 mb-6"
          />

          <p className="text-gray-400 text-sm leading-7">
            From lush indoor greens to vibrant outdoor blooms,
            our plants are crafted to thrive and elevate your living
            environment.
          </p>

          <div className="flex gap-6 mt-8">
            <span>FB</span>
            <span>TW</span>
            <span>LI</span>
          </div>
        </div>

        {/* Center */}
        <div>
          <h3 className="font-bold mb-5">Quick Link's</h3>

          <ul className="space-y-3 text-gray-400">
            <li>Home</li>
            <li>Types Of Plants</li>
            <li>Contact</li>
            <li>Privacy</li>
          </ul>
        </div>

        {/* Right */}
        <div>
          <h3 className="font-bold mb-5">For Every Update.</h3>

          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              className="flex-1 bg-transparent border border-gray-500 px-3 py-2 rounded-l-md outline-none"
            />

            <button className="bg-white text-black px-4 rounded-r-md">
              SUBSCRIBE
            </button>
          </div>
        </div>

      </div>

      <p className="text-center text-gray-500 mt-16 text-sm">
        FloraVision © all rights reserve
      </p>
    </footer>
  );
}

export default Footer;