import Background from "../components/layout/Background";
import SmoothScroll from "../components/layout/SmoothScroll";
import Footer from "../components/sections/footer/Footer";
import Navbar from "../components/sections/navbar/Navbar";
import Projects from "../components/sections/projects/Projects";

export default function Home() {
  return (
    <SmoothScroll>
      <Background>
        <main>
          <Navbar />
          <Projects />
        </main>
        <Footer />
      </Background>
    </SmoothScroll>
  );
}
