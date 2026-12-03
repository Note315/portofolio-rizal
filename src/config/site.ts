import type { SiteConfig, ThemeConfig, UmamiAnalyticsConfig, AnalyticsConfig } from "../types";

export const SITE: SiteConfig = {
    website: "http://localhost:4321",
    author: "Miftakhul Rizal Muharomi",
    desc: "Miftakhul Rizal Muharomi is a Digital Marketing Project Manager at Top4 Marketing, coordinating eight client accounts across SEO, paid advertising, content, and website projects.",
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
