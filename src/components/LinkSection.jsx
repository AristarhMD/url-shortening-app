import { useEffect, useState } from "react";
import LinkCard from "./reusable/LinkCard";

const isEmpty = (value) => String(value).trim() === "";

function generateId() {
  return crypto.randomUUID();
}

export default function LinkSection() {
  const [inputData, setInputData] = useState("");
  const [shortUrls, setShortUrls] = useState([]);
  const [errorInput, setErrorInput] = useState("");
  const [lastCopiedId, setLastCopiedId] = useState("");

  const handleCopy = (id) => {
    setShortUrls((prev) =>
      prev.map((url) => {
        if (url.id === id) {
          return { ...url, copied: true };
        } else if (url.id === lastCopiedId) {
          return { ...url, copied: false };
        } else {
          return url;
        }
      }),
    );

    setLastCopiedId(id);
  };

  useEffect(() => {
    async function tryShort() {
      try {
        if (isEmpty(inputData)) return;

        const res = await fetch("https://lnk.ua/api/v1/link/create", {
          method: "POST",
          headers: {
            Authorization: "Bearer public",
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ link: inputData }),
        });

        if (!res.ok) throw new Error("Failed to fetch short url");

        const data = await res.json();
        const link = await data.result.lnk;
        const id = generateId();

        setShortUrls((prev) => [
          ...prev,
          { initLink: inputData, link: link, copied: false, id: id },
        ]);
        setInputData("");
      } catch (error) {
        console.error(error.message);
      }
    }

    tryShort(inputData);
  }, [inputData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEmpty(e.target[0].value)) {
      setErrorInput("Please add a link");
      return;
    }

    const doubels = shortUrls.some(
      (data) => data.initLink === e.target[0].value,
    );

    if (doubels) {
      setErrorInput("Already shorted");
      e.target[0].value = "";
      return;
    }

    setInputData(e.target[0].value);
    e.target[0].value = "";
    setErrorInput(false);
  };

  return (
    <section className="relative ">
      <div className="mx-auto w-[87.2%] md:w-[91.66%] xl:w-[77.09%] relative pt-26 flex flex-col gap-6 mb-18">
        <form
          noValidate
          action="#"
          className="absolute w-full top-0 -translate-y-1/2 flex flex-col md:flex-row  md:gap-6 p-6 md:px-16 md:pt-14 md:pb-12.5 rounded-[10px] bg-purple-950 bg-[url(/images/bg-shorten-mobile.svg)] bg-cover md:bg-[url(/images/bg-shorten-desktop.svg)] bg-no-repeat bg-position-[100%_10%] md:bg-position-[68%_50%] md:grid md:grid-cols-[1fr_min-content] md:gap-y-0"
          onSubmit={handleSubmit}
        >
          <label htmlFor="links">
            <input
              aria-invalid={Boolean(errorInput)}
              type="text"
              name="links"
              id="links"
              placeholder="Shorten a link here..."
              className="bg-white w-full h-full px-4 py-2.5 preset-7-m rounded-[5px] text-gray-900 placeholder:text-gray-900/50 aria-invalid:ring-inset  aria-invalid:ring-red-400 aria-invalid:ring-[3px] aria-invalid:placeholder:text-red-400/50"
              defaultValue={inputData}
            />
          </label>
          <p
            className={`preset-7-m text-red-400 ${errorInput ? "" : "hidden"} md:mt-2 italic md:order-3 mt-2`}
            aria-invalid={errorInput}
          >
            {errorInput}
          </p>

          <button
            type="submit"
            className=" mt-4 md:mt-0 cursor-pointer preset-6-b text-white w-full md:w-47 md:shrink-0 md:preset-5-b bg-blue-400 hover:bg-blue-300 active:bg-blue-300 py-2.5 md:py-4 md:px-10 rounded-[5px]"
          >
            Shorten It!
          </button>
        </form>
        {shortUrls.length > 0 && (
          <div
            aria-invalid={errorInput}
            className={`${errorInput ? "mt-5" : ""} flex flex-col gap-6 xl:gap-4`}
          >
            {shortUrls.map((data) => (
              <LinkCard key={data.id} data={data} copy={handleCopy} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
