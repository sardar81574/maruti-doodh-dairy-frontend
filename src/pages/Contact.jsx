
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Send
} from "lucide-react";
import toast from "react-hot-toast";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Your message has been received!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  const contactInfo = [
    {
      icon: <MapPin size={25} />,
      title: "Our Location",
      value: "Maruti Doodh Dairy, India"
    },
    {
      icon: <Phone size={25} />,
      title: "Phone Number",
      value: "Contact number coming soon"
    },
    {
      icon: <Mail size={25} />,
      title: "Email Address",
      value: "Email coming soon"
    }
  ];

  return (
    <main className="bg-[#fffdf5] min-h-screen">

      {/* Heading */}
      <section className="bg-green-950 text-white text-center py-20 px-6">
        <p className="text-yellow-400 font-bold tracking-[4px]">
          GET IN TOUCH
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-5">
          Contact Us
        </h1>

        <p className="text-green-100 mt-5">
          We would love to hear from you.
        </p>
      </section>

      {/* Contact Content */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">

        <div className="grid lg:grid-cols-2 gap-14">

          {/* Contact Details */}
          <div>
            <p className="text-yellow-700 font-bold tracking-[4px]">
              CONTACT INFORMATION
            </p>

            <h2 className="text-4xl font-extrabold mt-4">
              Let's Talk About Freshness!
            </h2>

            <p className="text-gray-500 mt-5 leading-8">
              Have questions about our milk, ghee or other dairy
              products? Send us a message.
            </p>

            <div className="flex flex-col gap-6 mt-10">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-5 bg-white p-5 rounded-2xl shadow-sm"
                >
                  <div className="w-14 h-14 rounded-xl bg-green-100 text-green-950 flex items-center justify-center">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-green-950">
                      {item.title}
                    </h3>

                    <p className="text-gray-500 mt-1">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-7 md:p-10 rounded-3xl shadow-lg">
            <h2 className="text-3xl font-extrabold text-green-950">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div>
                <label className="block font-semibold mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-green-900"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-green-900"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-green-900"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="4"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-green-900 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-950 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-yellow-600 transition"
              >
                Send Message <Send size={18} />
              </button>

            </form>
          </div>

        </div>

      </section>

    </main>
  );
}

export default Contact;
