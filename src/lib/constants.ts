export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Our Services" },
  { href: "#doctors", label: "Doctors" },
  { href: "#clinics", label: "Our Clinics" },
  { href: "#contact", label: "Contact" },
] as const;

export const IMAGES = {
  service1:
    "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85",
  service2:
    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=85",
  service3:
    "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=85",
  clinicLobby:
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85",
  clinicRoom:
    "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=900&q=85",
  clinicTech:
    "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=900&q=85",
  clinicCare:
    "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=85",
  patient:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
  doctor1:
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85",
  doctor2:
    "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85",
  doctor3:
    "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=85",
} as const;

export const TRUST_STATS = [
  { value: 170, suffix: "", label: "Performed surgeries" },
  { value: 85, suffix: "", label: "Satisfied Patients" },
  { value: 176, suffix: "", label: "Staff Members" },
  { value: 98, suffix: "", label: "Yearly Surgeries" },
] as const;

export const SERVICES = [
  {
    title: "Vibrant Checkups",
    description:
      "Comprehensive exams and digital diagnostics to keep your smile healthy year-round.",
    image: IMAGES.service1,
  },
  {
    title: "Revitalized Cleaning",
    description:
      "Deep cleaning treatments that refresh your gums and restore natural brightness.",
    image: IMAGES.service2,
  },
  {
    title: "Reinforced Fillings",
    description:
      "Durable, natural-looking restorations crafted for comfort and long-term strength.",
    image: IMAGES.service3,
  },
] as const;

export const DOCTORS = [
  {
    name: "Dr. Daniel Carter",
    role: "Lead Orthodontist",
    experience: "12+ Years",
    rating: 4.9,
    image: IMAGES.doctor1,
    focus: "Smile design & aligners",
  },
  {
    name: "Dr. Sophia Bennett",
    role: "Cosmetic Dentist",
    experience: "10+ Years",
    rating: 4.9,
    image: IMAGES.doctor2,
    focus: "Veneers & whitening",
  },
  {
    name: "Dr. James Rivera",
    role: "Implant Specialist",
    experience: "15+ Years",
    rating: 5.0,
    image: IMAGES.doctor3,
    focus: "Implants & surgery",
  },
] as const;

export const CLINICS = [
  {
    name: "Dentiva Mayfair",
    address: "42 Bond Street, London W1S",
    hours: "09 AM – 18 PM",
    phone: "+44 20 7946 0123",
    image: IMAGES.clinicLobby,
    tag: "Flagship Studio",
  },
  {
    name: "Dentiva Chelsea",
    address: "18 King's Road, London SW3",
    hours: "09 AM – 19 PM",
    phone: "+44 20 7946 0456",
    image: IMAGES.clinicRoom,
    tag: "Family Care",
  },
  {
    name: "Dentiva Canary Wharf",
    address: "7 Canada Square, London E14",
    hours: "08 AM – 18 PM",
    phone: "+44 20 7946 0789",
    image: IMAGES.clinicTech,
    tag: "Express Clinic",
  },
] as const;

export const CLINIC_FEATURES = [
  {
    title: "Digital 3D Imaging",
    description: "Precise scans for safer, faster treatment planning.",
  },
  {
    title: "Calm Private Suites",
    description: "Quiet rooms designed for a spa-like dental visit.",
  },
  {
    title: "Same-Day Emergency",
    description: "Priority slots when you need urgent dental care.",
  },
  {
    title: "Sterile Modern Labs",
    description: "Hospital-grade hygiene across every treatment space.",
  },
] as const;
