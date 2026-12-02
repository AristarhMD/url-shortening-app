export default function LinkSection() {
  return (
    <section className="relative mb-38">
      <div className="mx-auto w-[87.2%] md:w-[91.66%] xl:w-[77.09%] relative">
        <form
          noValidate
          action="#"
          className="absolute w-full top-0 -translate-y-1/2 flex flex-col md:flex-row gap-4 md:gap-6 p-6 md:px-16 md:pt-14 md:pb-12.5 rounded-[10px] bg-purple-950 bg-[url(/images/bg-shorten-mobile.svg)] md:bg-[url(/images/bg-shorten-desktop.svg)] bg-no-repeat bg-position-[100%_10%] md:bg-position-[68%_50%]"
        >
          <label htmlFor="links" className=""></label>
          <input
            type="text"
            name="links"
            id="links"
            placeholder="Shorten a link here..."
            className="bg-white w-full px-4 py-2.5 preset-7-m rounded-[5px] text-gray-900 placeholder:text-gray-900/50"
          />
          <button
            type="submit"
            className="cursor-pointer preset-6-b text-white w-full md:w-47 md:shrink-0 md:preset-5-b bg-blue-400 hover:bg-blue-300 active:bg-blue-300 py-2.5 md:py-4 md:px-10 rounded-[5px]"
          >
            Shorten It!
          </button>
        </form>
      </div>
    </section>
  );
}
