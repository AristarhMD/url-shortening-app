export default function StatisticCards() {
  const data = [
    {
      idx: "1SC",
      image: "/images/icon-brand-recognition.svg",
      header: "Brand Recognition",
      text: "Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.",
    },
    {
      idx: "2SC",
      image: "/images/icon-detailed-records.svg",
      header: "Detailed Records",
      text: "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.",
    },
    {
      idx: "3SC",
      image: "/images/icon-fully-customizable.svg",
      header: "Fully Customizable",
      text: "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
    },
  ];
  return (
    <div className="w-full flex items-center justify-between flex-col xl:flex-row gap-23 xl:gap-7.5 mb-22 relative">
      <div className="absolute -z-1 w-2 xl:w-full h-full xl:h-2 top-0 xl:top-[53%] right-1/2 xl:right-0 translate-x-1/2 xl:translate-x-0 xl:translate-y-1/2 bg-blue-400"></div>
      {data.map((card) => (
        <article
          key={card.idx}
          className={`bg-white w-81.75 md:max-w-87.5 xl:basis-87.5 flex flex-col items-center gap-8 rounded-[5px] px-5 md:px-8 h-66.75 ${card.idx === "2SC" ? "xl:mt-22" : card.idx === "3SC" ? "xl:mt-44" : ""}`}
        >
          <div className="size-22 rounded-full bg-purple-950 flex items-center justify-center -mt-11 xl:self-start">
            <img src={card.image} alt="icon" />
          </div>
          <div className="text-center xl:text-left">
            <h3 className="preset-4-b text-gray-900 mb-4">{card.header}</h3>
            <p className="preset-7-m text-gray-500">{card.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
