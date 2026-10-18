import Hero from "../components/sections/Hero";
import Portfolio from "../components/sections/Portfolio";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Portfolio />
      
      {/* Simple Inline Footer */}
      <footer className="bg-[#1A1A1A] text-[#F9F8F6] py-24 px-6 text-center mt-20">
        <h2 className="font-serif text-3xl md:text-4xl mb-8">Ready to transform your space?</h2>
        <a href="mailto:hello@renaissanceart.com" className="inline-block bg-[#C5A880] text-[#1A1A1A] px-8 py-4 text-sm tracking-widest uppercase hover:bg-[#F9F8F6] transition-all duration-300 mb-16">
          Start a Conversation
        </a>
        <div className="text-[#8C857B] text-sm font-sans">
          &copy; {new Date().getFullYear()} Renaissance Art. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}