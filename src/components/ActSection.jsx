export default function ActSection() {
  return (
    <section>
      <div className="h-62.5 bg-purple-950 bg-[url(/images/bg-boost-mobile.svg)] md:bg-[url(/images/bg-boost-desktop.svg)] bg-no-repeat bg-cover bg-position-[0%_75%] flex flex-col items-center justify-center gap-6">
        <h2 className="preset-3 md:preset-2 text-white">
          Boost your links today
        </h2>
        <button className="cursor-pointer preset-5-b text-white bg-blue-400 hover:bg-blue-300 active:bg-blue-300 py-4 px-10 rounded-full">
          Get Started
        </button>
      </div>
    </section>
  );
}
