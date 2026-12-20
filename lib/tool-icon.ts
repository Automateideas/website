/** Tools whose current (2026) icon is a colour PNG. The rest are SVGs. */
const PNG = new Set(["gmail", "googlesheets", "googledrive", "googleforms", "googlecalendar"]);

export const toolIcon = (name: string) => `/tools/${name}.${PNG.has(name) ? "png" : "svg"}`;
