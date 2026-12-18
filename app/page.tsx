import Hero from "../components/sections/Hero";
import Verticals from "../components/sections/Verticals";
import Process from "../components/sections/Process";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Verticals />
      <Process />
    </main>
  );
}