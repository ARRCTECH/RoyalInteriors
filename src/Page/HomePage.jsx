'use client';

import AboutPage from '../Components/Aboutus';
import ClientsSection from '../Components/ClientSection';
import ContactSection from '../Components/ContactSection';
import CreativeProjects from '../Components/CreativeProject';
import CreativeProject from '../Components/CreativeProject';
import ExpertiseSection from '../Components/ExpertiesSection';
import InteriorHero from '../Components/Hero';
import Hero from '../Components/Hero';
import InteriorDesignPage from '../Components/InteriorDesignPage';
// import InteriorProfile from '../Components/InteriorProfile';
import Premium5DComponent from '../Components/Premium5D';
import ServicesSection from '../Components/ServiceSection';
import VisionMission from '../Components/VisionMission';
import WhyChooseUs from '../Components/WhyChooseUs';
import Footer from '../Components/Footer';

export default function HomePage() {
  return (
    <main className="w-full">
      <InteriorHero />
     {/* <Premium5DComponent/> */}
     <AboutPage/>
     <VisionMission/>
     <ServicesSection/>
     <WhyChooseUs/>
     <ContactSection/>
     <ExpertiseSection/>
<CreativeProjects/>
<Footer/>
    </main>
  );
}
