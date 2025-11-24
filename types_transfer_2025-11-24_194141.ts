export type Language = 'en' | 'ar';

export interface ContentSection {
  title: string;
  body: string | string[];
}

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
  };
  about: {
    title: string;
    intro: string;
    educationTitle: string;
    educationPoints: string[];
  };
  activism: {
    title: string;
    yazdaTitle: string;
    yazdaDesc: string;
    sinjarTitle: string;
    sinjarDesc: string;
    advocacyTitle: string;
    advocacyDesc: string;
  };
  philosophy: {
    title: string;
    quote: string;
    columns: {
      title: string;
      body: string;
    }[];
  };
  news: {
    title: string;
    date: string;
    headline: string;
    body: string;
    response: string;
  };
  footer: {
    copyright: string;
    social: string;
  };
}