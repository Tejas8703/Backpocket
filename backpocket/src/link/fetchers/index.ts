import { ContentType } from "../types";

import { fetchYoutubeMetadata } from "./youtube";
import { fetchTwitterMetadata } from "./twitter";
import { fetchLinkedinMetadata } from "./linkedin";
import { fetchGoogleDriveMetadata } from "./googleDrive";
import { fetchGenericMetadata } from "./generic";

export async function enrichLink(
    link: string,
    linkNormalized: string,
    type: ContentType
) {
    switch (type) {
        case "youtube":
            return fetchYoutubeMetadata(link, linkNormalized);

        case "twitter":
            return fetchTwitterMetadata(link, linkNormalized);

        case "linkedin":
            return fetchLinkedinMetadata(link, linkNormalized);

        case "google_drive":
            return fetchGoogleDriveMetadata(link, linkNormalized);

        case "job":
            return fetchGenericMetadata(link, linkNormalized, "job");

        default:
            return fetchGenericMetadata(link, linkNormalized);
    }
}