import { EnrichedLink } from "../types";

export async function fetchTwitterMetadata(
    link: string,
    linkNormalized: string
): Promise<EnrichedLink> {
    try {
        const response = await fetch(
            `https://publish.twitter.com/oembed?url=${encodeURIComponent(linkNormalized)}`
        );

        if (!response.ok) {
            throw new Error("Twitter oEmbed request failed");
        }

        const data = await response.json();
        const author = data.author_name as string | undefined;
        const title = author ? `Tweet by ${author}` : "Tweet";

        return {
            title,
            link,
            linkNormalized,
            type: "twitter",
            fetchStatus: "success",
            metadata: {
                siteName: "X",
                author,
                embedHtml: data.html,
            },
        };
    } catch {
        return {
            title: "Tweet",
            link,
            linkNormalized,
            type: "twitter",
            fetchStatus: "partial",
            metadata: {},
        };
    }
}