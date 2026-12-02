import heroImg from "/images/illustration-working.svg";

export default function HeroSection() {
  return (
    <section className="bg-white py-39">
      <div className="flex flex-col xl:flex-row-reverse items-center gap-10 md:gap-14 xl:gap-0 xl:ml-[11.45%]">
        <div className="w-full overflow-hidden">
          <img
            src={heroImg}
            alt="Picture of the lady that stay on the chair near the table"
            className=" ml-[7.5%] w-[136%] md:ml-[18.88%] md:w-[95.44%] max-w-none"
          />
        </div>
        <div className="text-center xl:text-left w-[87.2%] md:w-[73.56%]">
          <h1 className="preset-2 md:preset-1 text-gray-900 mb-4">
            More than just shorter links
          </h1>
          <p className="preset-6-m md:preset-4-m text-gray-500 mb-8">
            Build your brand’s recognition and get detailed insights on how your
            links are performing.
          </p>
          <button className="cursor-pointer preset-5-b text-white bg-blue-400 hover:bg-blue-300 active:bg-blue-300 py-4 px-10 rounded-full">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
