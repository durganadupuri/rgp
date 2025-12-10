export const metadata = {
  title: "Contact | RGP Swaadh Farms",
  description:
    "Get in touch with RGP Swaadh Farms for inquiries, collaborations, or to learn more about our services and projects.",
};

import ContactHero from "@/components/ContactHero";
import ContactForm from "@/components/ContactForm";
export default function contactPage() {
  return (
    <div>
      <ContactHero/>
      <ContactForm/>
    </div>
  );
}
