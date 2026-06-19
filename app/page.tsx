import Hero         from "@/components/sections/Hero";
import About        from "@/components/sections/About";
import Work         from "@/components/sections/Work";
import SideProjects from "@/components/sections/SideProjects";
import Journey      from "@/components/sections/Journey";
import BadgeWall    from "@/components/sections/BadgeWall";
import Microblogs   from "@/components/sections/Microblogs";
import Contact      from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Work />
      <SideProjects />
      <Journey />
      <BadgeWall />
      <Microblogs />
      <Contact />
    </main>
  );
}
