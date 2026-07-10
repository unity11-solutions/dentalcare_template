import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Services } from "@/components/sections/Services";
import { Doctors } from "@/components/sections/Doctors";
import { ClinicExperience } from "@/components/sections/ClinicExperience";
import { Clinics } from "@/components/sections/Clinics";
import { PatientStories } from "@/components/sections/PatientStories";
import { DiscountPlan } from "@/components/sections/DiscountPlan";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <Doctors />
      <ClinicExperience />
      <Clinics />
      <PatientStories />
      <DiscountPlan />
      <AppointmentCTA />
      <Footer />
    </>
  );
}
