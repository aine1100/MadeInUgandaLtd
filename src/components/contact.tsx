import { FaGoogle, FaLinkedin, FaPhone } from "react-icons/fa";

export default function ContactUs() {
  const contact = [
    { icon: <FaGoogle />, info: "madeinuganda@gmail.com", link: "" },
    { icon: <FaPhone />, info: "+250 000 000 000", link: "" },
    { icon: <FaLinkedin />, info: "Made in Uganda Ltd", link: "" },
  ];
  const inputData = [
    {
      name: "Full Name",
      className: "h-10",
      type: "text",
    },
    {
      name: "Email",
      className: "h-10",
      type: "email",
    },
    {
      name: "Message",
      className: "h-[100px] text-start items-start",
      type: "textarea",
    },
  ];

  return (
    <div className="p-4 md:p-10 flex flex-col gap-5">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between py-10 gap-10">
        <div className="flex flex-col gap-6 md:gap-10 flex-1">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-600">
            Want to Tell us anything
          </h1>
          <p className="text-base md:text-xl font-medium text-gray-500 max-w-full lg:max-w-[750px]">
            Have you got any problem of how our company made in uganda works ?
            or you want to partner with our company and also you want to know
            many about our company
          </p>
          <ul className="flex flex-col sm:flex-row gap-4 md:gap-10 text-primary-color">
            {contact.map((item, index) => (
              <li
                key={index}
                className="flex gap-2 items-center text-sm md:text-base"
              >
                {item.icon}
                <a href={item.link} className="hover:underline break-all">
                  {item.info}
                </a>
              </li>
            ))}
          </ul>
          <h1 className="text-lg md:text-xl font-semibold text-gray-600">
            Contact us
          </h1>
          <div className="flex flex-col justify-center bg-white p-4 md:p-6 shadow-md rounded-md items-start gap-5 w-full max-w-full lg:max-w-[520px]">
            {inputData.map((field, index) =>
              field.type === "textarea" ? (
                <textarea
                  key={index}
                  placeholder={field.name}
                  className={`w-full px-4 py-2 text-sm text-black placeholder:text-gray-500 focus:outline-none border border-gray-300 rounded-md shadow-sm focus:border-primary-color hover:bg-gray-50 ${field.className}`}
                ></textarea>
              ) : (
                <input
                  key={index}
                  type={field.type}
                  placeholder={field.name}
                  className={`w-full px-4 py-2 text-sm text-black placeholder:text-gray-500 focus:outline-none border border-gray-300 rounded-md shadow-sm focus:border-primary-color hover:bg-gray-50 ${field.className}`}
                />
              )
            )}
            <button className="w-full sm:w-32 h-10 text-white font-semibold rounded-md bg-primary-color transition-all duration-300 hover:bg-green-700">
              Submit
            </button>
          </div>
        </div>
        <div className="flex-1 flex justify-center lg:justify-end">
          <img
            src="/call.webp"
            alt="Contact illustration"
            className="w-full max-w-[400px] md:max-w-[500px] lg:max-w-[600px] h-auto"
          />
        </div>
      </div>
    </div>
  );
}
