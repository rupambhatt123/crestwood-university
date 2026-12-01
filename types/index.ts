// types/index.ts

export interface SocialLinkItem {
  id: string;
  label: string;
  mark: string;
  href: string;
}

export interface CommonData {
  logo: string;
  footerLogo: string;
  siteNamePrimary: string;
  siteNameAccent: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  socialLinks: SocialLinkItem[];
}

export interface NavLinkItem {
  label: string;
  href: string;
  id?: string;
}

export interface UniHeader1Data {
  logo: string;
  homeHref: string;
  homeAriaLabel: string;
  menuAriaLabel: string;
  defaultActiveNav: string;
  navLinks: NavLinkItem[];
  ctaButton: {
    label: string;
    href: string;
  };
}

export interface HeroStudentCard {
  id: number;
  image: string;
  alt: string;
  offset: string;
  height: string;
}

export interface UniHero1Data {
  sectionId: string;
  eyebrow: string;
  headlinePrefix: string;
  headlineBlue: string;
  headlineMiddle: string;
  headlineRed: string;
  subheadline: string;
  students: HeroStudentCard[];
}

export interface UniAbout1Data {
  sectionId: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitleLine1: string;
  subtitleLine2: string;
  bgImage: string;
  bgImageAlt: string;
  paragraphs: string[];
}

export interface ProgramCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: "graduation" | "book" | "award";
  accent: "red" | "blue";
}

export interface UniPrograms1Data {
  sectionId: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  cards: ProgramCardItem[];
}

export interface WhyChooseFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: "graduation" | "users" | "book";
  accent: "navy" | "red";
  offsetClass: string;
}

export interface UniWhyChoose1Data {
  sectionId: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  bgImage: string;
  bgImageAlt: string;
  features: WhyChooseFeatureItem[];
}

export interface StatCardItem {
  id: string;
  value: string;
  label: string;
  icon: "graduation" | "users" | "award" | "bookCheck";
  accent: "blue" | "orange";
}

export interface UniStats1Data {
  sectionId: string;
  items: StatCardItem[];
}

export interface CampusGalleryItem {
  id: string;
  src: string;
  alt: string;
}

export interface UniCampusLife1Data {
  sectionId: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  col1: CampusGalleryItem[];
  col2: CampusGalleryItem;
  col3Top: CampusGalleryItem;
  col3Mid: CampusGalleryItem;
  col3Bottom: CampusGalleryItem[];
  col4: CampusGalleryItem[];
}

export interface FacultyMemberItem {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface UniFaculty1Data {
  sectionId: string;
  badge: string;
  titleFirst: string;
  titleItalic: string;
  titleHighlight: string;
  description: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  members: FacultyMemberItem[];
}

export interface FaqAccordionItem {
  question: string;
  answer: string;
}

export interface UniFaqs1Data {
  sectionId: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  image: string;
  imageAlt: string;
  defaultOpenIndex: number;
  items: FaqAccordionItem[];
}

export interface UniContact1Data {
  sectionId: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  form: {
    fields: {
      name: string;
      email: string;
      phone: string;
      courseDefault: string;
      message: string;
    };
    courses: { value: string; label: string }[];
    submitLabel: string;
    successMessage: string;
  };
}

export interface UniFooter1Data {
  logo: string;
  quickLinksHeading: string;
  moreLinksHeading: string;
  contactHeading: string;
  quickLinks: NavLinkItem[];
  moreLinks: NavLinkItem[];
  copyrightPrefix: string;
  copyrightBrand: string;
  copyrightSuffix: string;
  poweredByPrefix: string;
  poweredByName: string;
  poweredByHref: string;
}

export interface TemplateComponentEntry {
  key: string;
  component: string;
}

export interface WebsiteData {
  common: CommonData;
  categories: {
    EducationUniversity: {
      templateComponents: {
        "template-1": {
          shared: {
            Header: string;
            Footer: string;
          };
          pages: {
            home: {
              components: TemplateComponentEntry[];
            };
          };
        };
      };
      sections: {
        Header: { variants: { UniHeader1: UniHeader1Data } };
        Hero: { variants: { UniHero1: UniHero1Data } };
        About: { variants: { UniAbout1: UniAbout1Data } };
        Programs: { variants: { UniPrograms1: UniPrograms1Data } };
        WhyChooseUs: { variants: { UniWhyChoose1: UniWhyChoose1Data } };
        Stats: { variants: { UniStats1: UniStats1Data } };
        CampusLife: { variants: { UniCampusLife1: UniCampusLife1Data } };
        Faculty: { variants: { UniFaculty1: UniFaculty1Data } };
        Faqs: { variants: { UniFaqs1: UniFaqs1Data } };
        Contact: { variants: { UniContact1: UniContact1Data } };
        Footer: { variants: { UniFooter1: UniFooter1Data } };
      };
    };
  };
}