import Image from "next/image";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-black container mx-auto px-12 py-4">
      <Navbar />
      <HeroSection />
      <br></br><br></br><br></br><br></br><br></br><br></br>
      <div>
        <span className="text-xl text-gray-500 font-medium">My Projects</span>
        <div className=" grid grid-cols-1 md:grid-cols-2 mt-10 gap-2"> 
          <Image  src='/phixix homepage.png' width={700} height={900} alt="phixix project homepage"/>
          <Image  src='/wordle.png' width={700} height={900} alt="wordle project homepage"/>
         </div>
      </div>
      
    </main>
  );
}
