import { useEffect } from "react";

import Layout from "../components/Layout";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";
import ExperienceSection from "../components/ExperienceSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import BentoGrid from "../components/BentoGrid";
import BackgroundEffects from "../components/BackgroundEffects";
import Container from "../components/Container";

export default function Home() {

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/")
      .then((res) => res.json())
      .then((data) => console.log("Backend Connected:", data))
      .catch((err) => console.error("Backend Error:", err));
  }, []);

  return (
    <>
      <BackgroundEffects />

      <Header />

      <Layout>
        <HeroSection />
        <BentoGrid />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </Layout>

      <Footer />

    </>
  );
}