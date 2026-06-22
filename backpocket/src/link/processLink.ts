import { classifyUrl } from "./classify.js";
import { enrichLink } from "./fetchers/index.js";
import { normalizeURL } from "./normalize.js";
import { ContentType, EnrichedLink } from "./types.js";

function getSource(normalizedUrl: string, type: ContentType): string | undefined {
    if (type !== "job") {
        return undefined;
    }

    const hostname = new URL(normalizedUrl).hostname.toLowerCase();

    if (hostname.includes("linkedin.com")) {
        return "linkedin_jobs";
    }

    const jobSources: Record<string, string> = {
        "indeed.com": "indeed",
        "naukri.com": "naukri",
        "glassdoor.com": "glassdoor",
        "wellfound.com": "wellfound",
        "monster.com": "monster",
    };

    for (const [domain, source] of Object.entries(jobSources)) {
        if (hostname.includes(domain)) {
            return source;
        }
    }

    return undefined;
}

export async function processLink(rawLink: string): Promise<EnrichedLink> {
    const link = rawLink.trim();

    if (!link) {
        throw new Error("Link is required");
    }

    const linkNormalized = normalizeURL(link);
    const type = classifyUrl(linkNormalized);
    const enriched = await enrichLink(link, linkNormalized, type);
    const source = getSource(linkNormalized, type);

    return {
        ...enriched,
        source,
    };
}
