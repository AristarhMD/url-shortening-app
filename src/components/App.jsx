import Header from "./Header.jsx";
import HeroSection from "./HeroSection.jsx";
import LinkSection from "./LinkSection.jsx";
import StatisticSection from "./StatisticSection.jsx";
import ActSection from "./ActSection.jsx";
import FooterSection from "./FooterSection.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <LinkSection />
        <StatisticSection />
        <ActSection />
      </main>
      <FooterSection />
    </>
  );
}
export default App;
