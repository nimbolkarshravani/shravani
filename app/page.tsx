import Hero    from "@/components/sections/Hero";
import Work    from "@/components/sections/Work";
import Writing from "@/components/sections/Writing";
import About   from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Work />
      <Writing />
      <About />
      <Contact />
    </main>
  );
}
