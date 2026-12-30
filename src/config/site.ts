import type { SiteConfig, ThemeConfig, UmamiAnalyticsConfig, AnalyticsConfig } from "../types";

export const SITE: SiteConfig = {
    website: "https://portofoliorizall.vercel.app",
    author: "Miftakhul Rizal Muharomi",
    desc: "Digital Marketing Project Manager with experience managing 8 client accounts across SEO, PPC, social media, content, and website management, including AEO, GEO, and AI visibility.",
    title: "Miftakhul Rizal Muharomi | Digital Marketing Project Manager",
    ogImage: "/favicon.svg",
    favicon: "/favicon.svg",
    lang: "en",
};

export const THEME_CONFIG: ThemeConfig = {
    lightAndDark: true,
    themeLight: "light_default",
    themeDark: "dark_notepad",
};

const umami: UmamiAnalyticsConfig = {
    websiteId: "", // e.g., 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
    src: "https://cloud.umami.is/script.js", // Default Umami cloud script URL
}

export const ANALYTICS: AnalyticsConfig = {
    // Google Analytics 4 Measurement ID (e.g., 'G-XXXXXXXXXX')
    ga4Id: "",
    // Umami Analytics configuration
    umami: umami
};
