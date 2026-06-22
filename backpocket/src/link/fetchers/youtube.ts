import { EnrichedLink } from "../types";

export async function fetchYoutubeMetadata(
    link: string,
    linkNormalized: string
): Promise<EnrichedLink> {
    try {
        const response = await fetch(
            `https://www.youtube.com/oembed?url=${encodeURIComponent(linkNormalized)}&format=json`
        );

        if (!response.ok) {
            throw new Error("YouTube oEmbed request failed");
        }

        const data = await response.json();

        return {
            title: data.title,
            link,
            linkNormalized,
            type: "youtube",
            fetchStatus: "success",
            metadata: {
                siteName: "YouTube",
                author: data.author_name,
                thumbnail: data.thumbnail_url,
            },
        };
    } catch {
        return {
            title: "YouTube Video",
            link,
            linkNormalized,
            type: "youtube",
            fetchStatus: "partial",
            metadata: {},
        };
    }
}