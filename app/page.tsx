import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsGrid from "@/components/ProjectsGrid";
import BuildWithUs from "@/components/BuildWithUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProjectsGrid />
      <BuildWithUs />
      <Footer />
    </main>
  );
}
