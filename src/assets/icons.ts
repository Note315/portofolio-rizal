const rawIcons = import.meta.glob('./icons/*.svg', {
    query: '?raw',
    import: 'default',
    eager: true,
}) as Record<string, string>;


export const ICONS: Record<string, string> = Object.keys(rawIcons).reduce((acc, filePath) => {
    const fileName = filePath
        .replace('./icons/', '')
        .replace('.svg', '');

    // Strip the root <svg> wrapper: Icon.astro provides the outer <svg> element.
    acc[fileName] = rawIcons[filePath]
        .replace(/^[\s\S]*?<svg[^>]*>/i, '')
        .replace(/<\/svg>\s*$/i, '')
        .trim();
    return acc;
}, {} as Record<string, string>);

export type IconName = keyof typeof ICONS;
