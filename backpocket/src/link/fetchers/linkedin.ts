import { EnrichedLink } from "../types";
import { fetchGenericMetadata } from "./generic";

export async function fetchLinkedinMetadata(
    link: string,
    linkNormalized: string
): Promise<EnrichedLink> {
    const result = await fetchGenericMetadata(link, linkNormalized, "linkedin");

    if (result.fetchStatus === "success") {
        return {
            ...result,
            metadata: {
                ...result.metadata,
                siteName: result.metadata.siteName ?? "LinkedIn",
            },
        };
    }

    return {
        title: "LinkedIn Link",
        link,
        linkNormalized,
        type: "linkedin",
        fetchStatus: "partial",
        metadata: {
            siteName: "LinkedIn",
        },
    };
}
