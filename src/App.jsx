import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import StudentResources from "./components/StudentResources/StudentResources";
import HealthSciences from "./components/HealthSciences/HealthSciences";
import Approvals from "./components/Approvals/Approvals";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StudentResources />
        <HealthSciences />
        <Approvals />
      </main>
      <Footer />
    </>
  );
}
