export default function LinkCard({ data, copy }) {
  const style = data.copied
    ? "bg-purple-950"
    : "bg-blue-400 hover:bg-blue-300 active:bg-blue-300";

  const handleCopy = () => {
    navigator.clipboard.writeText(data.link);
    copy(data.id);
  };
  return (
    <div className="bg-white w-full rounded-[5px] p-4 xl:px-6.5 flex flex-col xl:flex-row xl:items-center gap-4 xl:gap-6 preset-7-m">
      <div className="w-full flex flex-col items-start justify-between xl:flex-row gap-2 xl:flex-1 min-w-0">
        <p className=" text-gray-900 inline w-full min-w-0 truncate">
          {data.initLink}
        </p>
        <hr className="border-gray-500/25 w-full xl:hidden" />
        <a
          className="cursor-pointer text-blue-400 shrink-0"
          target="_blank"
          rel="noopener noreferrer"
          href={data.link}
        >
          {data.link}
        </a>
      </div>
      <button
        className={`cursor-pointer preset-7-b text-white  py-2 rounded-[5px] xl:basis-26  ${style} disabled:cursor-not-allowed`}
        onClick={handleCopy}
        disabled={data.copied}
      >
        {data.copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}
