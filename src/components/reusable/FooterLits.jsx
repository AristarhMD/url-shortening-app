export default function FooterLits() {
  const data = [
    {
      header: "Features",
      options: ["Link Shortening", "Branded Links", "Analytics"],
    },
    {
      header: "Resources",
      options: ["Blog", "Developers", "Support"],
    },
    {
      header: "Company",
      options: ["About", "Our Team", "Careers", "Contact"],
    },
  ];
  return (
    <div className="flex flex-col xl:flex-row gap-8 xl:gap-22.5 xl:ml-[15%] ">
      {data.map((col, idx) => (
        <article
          key={idx}
          className="text-center xl:text-left flex flex-col items-center xl:items-start gap-6"
        >
          <p className="preset-7-b text-white">{col.header}</p>
          <ul className="flex flex-col gap-2 preset-7-m text-gray-400">
            {col.options.map((option, idx) => (
              <li key={idx}>
                <a
                  href="#"
                  className="hover:text-blue-400 active:text-blue-400"
                >
                  {option}
                </a>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
