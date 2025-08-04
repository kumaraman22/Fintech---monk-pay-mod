import React from "react";
import {Header} from "./components/layout/Header";
import{HeroSection} from "./components/layout/HeroSection";
import { FeaturesSection } from "./components/sections/FeaturesSection";
import { ProcessSection } from "./components/sections/ProcessSection";
import { SecuritySection } from "./components/sections/SecuritySection";
import { PricingSection } from "./components/sections/PricingSection";
import {TestimonialsSection} from "./components/sections/TestimonialsSection";
import { CTASection } from "./components/sections/CTASection";
import { FooterSection } from "./components/sections/FooterSection";

const App:React.FC = () => {
  return(
    <>
      <Header/>
      <HeroSection/>
      <FeaturesSection/>
      <ProcessSection/>
      <SecuritySection/>
      <PricingSection/>
      <TestimonialsSection/>
      <CTASection/>
      <FooterSection/>
    </>
  ) 
};
export default App;