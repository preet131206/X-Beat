import { FaTruckFast } from "react-icons/fa6";
import { FaShieldAlt, FaCreditCard } from "react-icons/fa";
import { ImPriceTags } from "react-icons/im";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-[#121212] text-gray-400 w-320 sm:w-full px-30">

      {/* ADVANTAGES */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-8xl sm:text-3xl font-bold text-center mb-16">
          Our Advantages
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-4xl sm:text-sm">
          <Adv icon={<FaTruckFast />} title="Express Delivery" desc="Ships in 24 Hours" />
          <Adv icon={<FaShieldAlt />} title="Brand Warranty" desc="100% Original Products" />
          <Adv icon={<ImPriceTags />} title="Exciting Deals" desc="On all prepaid orders" />
          <Adv icon={<FaCreditCard />} title="Secure Payments" desc="SSL Certified" />
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="bg-black">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          <div>
            <h2 className="text-7xl sm:text-2xl font-bold mb-8 sm:mb-4">X-Beat</h2>
            <p className="text-4xl sm:text-sm mb-10 sm:mb-4">
              Subscribe to our email alerts to receive early discount offers and new product info.
            </p>
            <input
              type="email"
              placeholder="Email Address*"
              className="w-full px-10 sm:px-6 py-5 text-5xl sm:text-sm sm:py-2 bg-transparent border border-gray-600 rounded mb-8 sm:mb-4"
            />
            <button className="bg-red-700 hover:bg-red-600 w-full text-5xl sm:text-sm py-5 sm:py-2 rounded text-white font-semibold">
              Subscribe
            </button>
          </div>

          <FooterList title="Help" items={["FAQs", "Track Order", "Cancel Order", "Return Order", "Warranty Info"]} />
          <FooterList title="Policies" items={["Return Policy", "Security", "Sitemap", "Privacy Policy", "Terms & Conditions"]} />
          <FooterList title="Company" items={["About Us", "Contact Us", "Service Centres", "Careers", "Affiliates"]} />

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bg-black border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-4xl sm:text-sm text-center sm:text-left">
            © 2025 | XBeat. All Rights Reserved. Built by{" "}
            <a
              href="https://gulshansongara.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-gray-300"
            >
              Gulshan Songara
            </a>
          </p>

          <div className="flex gap-10 sm:gap-6 text-5xl sm:text-xl mb-20 sm:mb-2">
            <FaFacebookF className="cursor-pointer hover:text-white" />
            <FaTwitter className="cursor-pointer hover:text-white" />
            <FaInstagram className="cursor-pointer hover:text-white" />
            <FaLinkedinIn className="cursor-pointer hover:text-white" />
          </div>
        </div>
      </div>

    </footer>
  );
}
const Adv = ({ icon, title, desc }) => (
  <div className="flex gap-5 items-start">
    <div className="text-red-600 text-8xl sm:text-5xl">{icon}</div>
    <div>
      <h3 className="font-bold text-xl">{title}</h3>
      <p>{desc}</p>
    </div>
  </div>
);

const FooterList = ({ title, items }) => (
  <div>
    <h3 className="text-9xl sm:text-xl font-bold mb-4">{title}</h3>
    {items.map(item => (
      <p key={item} className="hover:text-gray-200 cursor-pointer text-7xl sm:text-sm mb-2">
        {item}
      </p>
    ))}
  </div>
);

export default Footer;
