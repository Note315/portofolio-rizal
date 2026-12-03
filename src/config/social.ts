import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/miftakhulrizal15",
        linkTitle: "Connect with Miftakhul Rizal Muharomi on LinkedIn",
        isActive: true,
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/rizall_315/",
        linkTitle: "Follow Miftakhul Rizal Muharomi on Instagram",
        isActive: true,
    },
    {
        name: "WhatsApp",
        href: "https://wa.me/6285730186747",
        linkTitle: "Contact Miftakhul Rizal Muharomi on WhatsApp",
        isActive: true,
    },
    {
    name: "Github",
    href: "https://github.com/Note315",
    linkTitle: "Visit Miftakhul Rizal Muharomi on GitHub",
    isActive: true,
},
{
    name: "Mail",
    href: "mailto:miftakhulrizal15@gmail.com",
    linkTitle: "Email Miftakhul Rizal Muharomi",
    isActive: true,
},
];

export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github",
    Mail: "Mail",
    LinkedIn: "LinkedIn",
    Instagram: "Instagram",
    WhatsApp: "WhatsApp",
};