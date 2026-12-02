import StatisticCards from "./reusable/StatisticCards";

export default function StatisticSection() {
  return (
    <section>
      <div className="mx-auto w-[87.2%] md:w-[91.66%] xl:w-[77.09%] flex flex-col items-center gap-25 xl:gap-21">
        <div className="text-center max-w-135">
          <h2 className="preset-3 md:preset-2 text-gray-900 mb-8 md:mb-6">
            Advanced Statistics
          </h2>
          <p className="preset-7-m md:preset-6-m text-gray-500">
            Track how your links are performing across the web with our advanced
            statistics dashboard.
          </p>
        </div>
        <StatisticCards />
      </div>
    </section>
  );
}
