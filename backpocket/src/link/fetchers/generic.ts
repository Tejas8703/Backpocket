import * as cheerio from "cheerio";
import { ContentType, EnrichedLink } from "../types";

const DEFAULT_USER_AGENT = "Mozilla/5.0 (compatible; BrainlyBot/1.0)";

export async function fetchGenericMetadata(
    link: string,
    linkNormalized: string,
    typeOverride: ContentType = "generic"
): Promise<EnrichedLink> {
    const fallbackTitle =
        typeOverride === "job" ? "Job Posting" : "Untitled Link";

    try {
        const response = await fetch(linkNormalized, {
            headers: { "User-Agent": DEFAULT_USER_AGENT },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch page metadata");
        }

        const html = await response.text();

        const $ = cheerio.load(html);

        const title =
            $('meta[property="og:title"]').attr("content") ||
            $("title").text() ||
            fallbackTitle;

        const description =
            $('meta[property="og:description"]').attr("content") ||
            $('meta[name="description"]').attr("content");

        const siteName =
            $('meta[property="og:site_name"]').attr("content");

        const image =
            $('meta[property="og:image"]').attr("content");

        return {
            title,
            description,
            link,
            linkNormalized,
            type: typeOverride,
            fetchStatus: "success",
            metadata: {
                siteName,
                thumbnail: image,
                ...(typeOverride === "job" ? { jobTitle: title } : {}),
            },
        };
    } catch {
        return {
            title: fallbackTitle,
            link,
            linkNormalized,
            type: typeOverride,
            fetchStatus: "failed",
            metadata: {},
        };
    }
}