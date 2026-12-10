// Turning raw requests into the categories the dashboard shows.

export type BotKind = "live" | "index" | "train";

// AI assistants and crawlers, by the user agent they announce.
//   live:  an assistant fetched the page right now to answer someone's
//          question. The closest real measure of "AI looked me up".
//   index: a search crawler building the index that AI answers draw on.
//   train: a crawler collecting pages for model training.
// Order matters: the more specific names come first.
const BOTS: { re: RegExp; name: string; kind: BotKind }[] = [
  { re: /ChatGPT-User/i, name: "ChatGPT", kind: "live" },
  { re: /Perplexity-User/i, name: "Perplexity", kind: "live" },
  { re: /Claude-User/i, name: "Claude", kind: "live" },
  { re: /MistralAI-User/i, name: "Mistral Le Chat", kind: "live" },
  { re: /Meta-ExternalFetcher/i, name: "Meta AI", kind: "live" },
  { re: /DuckAssistBot/i, name: "DuckDuckGo AI", kind: "live" },
  { re: /OAI-SearchBot/i, name: "ChatGPT Search", kind: "index" },
  { re: /PerplexityBot/i, name: "Perplexity", kind: "index" },
  { re: /Claude-SearchBot/i, name: "Claude Search", kind: "index" },
  { re: /bingbot/i, name: "Bing and Copilot", kind: "index" },
  { re: /Googlebot|Google-InspectionTool|GoogleOther/i, name: "Google and Gemini", kind: "index" },
  { re: /Applebot/i, name: "Apple Siri and Spotlight", kind: "index" },
  { re: /GPTBot/i, name: "OpenAI (GPTBot)", kind: "train" },
  { re: /ClaudeBot|anthropic-ai/i, name: "Anthropic (ClaudeBot)", kind: "train" },
  { re: /CCBot/i, name: "Common Crawl", kind: "train" },
  { re: /Bytespider/i, name: "ByteDance", kind: "train" },
  { re: /Amazonbot/i, name: "Amazon", kind: "train" },
  { re: /Meta-ExternalAgent|FacebookBot/i, name: "Meta", kind: "train" },
];

export function classifyBot(ua: string): { name: string; kind: BotKind } | null {
  for (const b of BOTS) if (b.re.test(ua)) return { name: b.name, kind: b.kind };
  return null;
}

export function isAnyBot(ua: string): boolean {
  return !ua || classifyBot(ua) !== null || /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|axios/i.test(ua);
}

export type SourceType = "ai" | "search" | "social" | "email" | "direct" | "other";

const AI: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
  [/^gemini\.google\.com$|^bard\.google\.com$/, "Gemini"],
  [/^copilot\.microsoft\.com$|^edgeservices\.bing\.com$/, "Copilot"],
  [/(^|\.)claude\.ai$/, "Claude"],
  [/(^|\.)meta\.ai$/, "Meta AI"],
  [/(^|\.)grok\.com$/, "Grok"],
  [/(^|\.)deepseek\.com$/, "DeepSeek"],
  [/(^|\.)you\.com$/, "You.com"],
];
const SEARCH: [RegExp, string][] = [
  [/(^|\.)google\.[a-z.]+$/, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo"],
  [/(^|\.)yahoo\.com$/, "Yahoo"],
  [/(^|\.)ecosia\.org$/, "Ecosia"],
];
const SOCIAL: [RegExp, string][] = [
  [/instagram\.com$/, "Instagram"],
  [/facebook\.com$|^fb\.me$|^m\.facebook\.com$/, "Facebook"],
  [/linkedin\.com$|^lnkd\.in$/, "LinkedIn"],
  [/^t\.co$|(^|\.)x\.com$|twitter\.com$/, "X"],
  [/tiktok\.com$/, "TikTok"],
  [/youtube\.com$|^youtu\.be$/, "YouTube"],
  [/threads\.net$/, "Threads"],
];
const EMAIL: [RegExp, string][] = [
  [/^mail\.google\.com$/, "Gmail"],
  [/outlook\.(live|office|office365)\.com$/, "Outlook"],
  [/^mail\.yahoo\.com$/, "Yahoo Mail"],
];
const AI_UTM: [RegExp, string][] = [
  [/chatgpt/i, "ChatGPT"],
  [/perplexity/i, "Perplexity"],
  [/gemini/i, "Gemini"],
  [/copilot/i, "Copilot"],
  [/claude/i, "Claude"],
];

const OWN = /(^|\.)emilyprebleauctions\.com$|\.vercel\.app$|^localhost$/;

export function classifySource(
  referrer: string,
  utmSource = "",
  utmMedium = "",
): { type: SourceType; name: string } | null {
  for (const [re, name] of AI_UTM) if (re.test(utmSource)) return { type: "ai", name };
  if (/email|newsletter/i.test(utmMedium)) return { type: "email", name: utmSource || "Email" };

  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname.replace(/^www\./, "").toLowerCase() : "";
  } catch {
    host = "";
  }
  if (host && OWN.test(host)) return null; // a click within the site, not a new arrival

  for (const [list, type] of [
    [AI, "ai"],
    [SEARCH, "search"],
    [SOCIAL, "social"],
    [EMAIL, "email"],
  ] as const) {
    for (const [re, name] of list) if (re.test(host)) return { type, name };
  }
  if (utmSource) {
    const u = utmSource.toLowerCase().replace(/^(www\.)?/, "").replace(/(\.com)?$/, ".com");
    for (const [re, name] of SOCIAL) if (re.test(u)) return { type: "social", name };
    if (/^(ig|fb|li)\.com$/.test(u)) return { type: "social", name: { ig: "Instagram", fb: "Facebook", li: "LinkedIn" }[u.slice(0, 2)]! };
    return { type: "other", name: utmSource };
  }
  if (!host) return { type: "direct", name: "Direct or typed in" };
  return { type: "other", name: host };
}

export function deviceOf(ua: string): "mobile" | "tablet" | "desktop" {
  if (/iPad|Tablet/i.test(ua)) return "tablet";
  if (/Mobi|iPhone|Android/i.test(ua)) return "mobile";
  return "desktop";
}
