import Image from "next/image";
import Header from "../../components/Header/page";
import Hero from "../../components/Hero/page";
import Serveces from "../../components/Serveces/page";
import About from "../../components/About/page";

export default function Home() {
  return (
    <div className="main">
      {/* <Header/> */}
      <Hero/>
      {/* <About/> */}
      <Serveces/>
    </div>
  );
}
