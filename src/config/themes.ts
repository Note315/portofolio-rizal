import type { Theme, ThemeColors, ThemeName } from "../types/themes";

export { type Theme, type ThemeName, type ThemeColors };

export const THEMES: Record<string, Theme> = {
    light_default: {
        background: "#F5F5F5",
        foreground: "#262626",
        accent: "#111111",
        muted: "#666666",
        border: "#DADADA",
        surface: "#FFFFFF",
        isDark: false,
    },
    dark_default: {
        background: "#181818",
        foreground: "#E0E0E0",
        accent: "#FFFFFF",
        muted: "#9E9E9E",
        border: "#303030",
        surface: "#222222",
        isDark: true,
    },
    light_notepad: {
        isDark: false,
        background: "#F7F7F7",
        surface: "#FFFFFF",
        foreground: "#292929",
        muted: "#707070",
        border: "#E0E0E0",
        accent: "#171717",
    },
    dark_notepad: {
        isDark: true,
        background: "#121212",
        surface: "#1E1E1E",
        foreground: "#E0E0E0",
        muted: "#9E9E9E",
        border: "#2E2E2E",
        accent: "#FFFFFF",
    }
};