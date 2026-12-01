import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types";
import HeroGallery from "@/components/sections/HeroGallery";
import AboutUs from "@/components/sections/AboutUs";
import OurPrograms from "@/components/sections/OurPrograms";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import StatsStrip from "@/components/sections/StatsStrip";
import CampusLife from "@/components/sections/CampusLife";
import OurFaculty from "@/components/sections/OurFaculty";
import Faqs from "@/components/sections/Faqs";
import ContactSection from "@/components/sections/ContactSection";

const websiteData = rawData as WebsiteData;
const category = websiteData.categories.EducationUniversity;
const homeComponents =
  category.templateComponents["template-1"].pages.home.components;

export default function HomePage() {
  const renderSection = (componentName: string) => {
    switch (componentName) {
      case "UniHero1":
        return <HeroGallery data={category.sections.Hero.variants.UniHero1} />;
      case "UniAbout1":
        return <AboutUs data={category.sections.About.variants.UniAbout1} />;
      case "UniPrograms1":
        return (
          <OurPrograms data={category.sections.Programs.variants.UniPrograms1} />
        );
      case "UniWhyChoose1":
        return (
          <WhyChooseUs
            data={category.sections.WhyChooseUs.variants.UniWhyChoose1}
          />
        );
      case "UniStats1":
        return <StatsStrip data={category.sections.Stats.variants.UniStats1} />;
      case "UniCampusLife1":
        return (
          <CampusLife
            data={category.sections.CampusLife.variants.UniCampusLife1}
          />
        );
      case "UniFaculty1":
        return (
          <OurFaculty data={category.sections.Faculty.variants.UniFaculty1} />
        );
      case "UniFaqs1":
        return <Faqs data={category.sections.Faqs.variants.UniFaqs1} />;
      case "UniContact1":
        return (
          <ContactSection
            data={category.sections.Contact.variants.UniContact1}
          />
        );
      default:
        return null;
    }
  };

  return (
    <main className="w-full overflow-x-hidden bg-white text-slate-900">
      {homeComponents.map((entry) => (
        <div key={entry.key}>{renderSection(entry.component)}</div>
      ))}
    </main>
  );
}