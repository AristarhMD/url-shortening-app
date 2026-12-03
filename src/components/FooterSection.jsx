import FooterLits from "./reusable/FooterLits.jsx";
import FooterSocials from "./reusable/FooterSocials.jsx";
import Logo from "./reusable/Logo.jsx";

export default function FooterSection() {
  return (
    <footer className="bg-gray-950 py-14">
      <div className="mx-auto w-full xl:w-[77.09%] flex flex-col xl:flex-row items-center xl:items-start justify-center xl:justify-between gap-12 ">
        <Logo />
        <FooterLits />
        <FooterSocials />
      </div>
    </footer>
  );
}
