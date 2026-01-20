
import Container from "@/componet/share/Contener/Contener";
import Image from "next/image";
import {
  Hero,
  Services,
  Process,
  CaseStudies,
  WorkingProcess,
  Testimonials,
  Contact,
  LogoCloud
} from "@/componet/Home";
export default function Home() {
  return (
    <>
      <Container>
        <Hero />
        <LogoCloud />
        <Services />
        <Process />
        <CaseStudies />
        <WorkingProcess />
        <Testimonials />
        <Contact />
      </Container>
    </>
  );
}
