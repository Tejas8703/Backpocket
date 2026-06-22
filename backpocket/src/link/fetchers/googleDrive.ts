import { DriveFileType, EnrichedLink } from "../types";

function getDriveInfo(url: URL): {
    fileId?: string;
    fileType?: DriveFileType;
} {
    const path = url.pathname;

    const fileId =
        path.match(/\/d\/([^/]+)/)?.[1] ??
        path.match(/\/folders\/([^/?]+)/)?.[1];

    if (path.includes("/document/")) {
        return { fileId, fileType: "document" };
    }

    if (path.includes("/spreadsheets/")) {
        return { fileId, fileType: "spreadsheet" };
    }

    if (path.includes("/presentation/")) {
        return { fileId, fileType: "presentation" };
    }

    if (path.includes("/folders/")) {
        return { fileId, fileType: "folder" };
    }

    return { fileId, fileType: "file" };
}

export async function fetchGoogleDriveMetadata(
    link: string,
    linkNormalized: string
): Promise<EnrichedLink> {
    const url = new URL(linkNormalized);

    const { fileId, fileType } = getDriveInfo(url);

    return {
        title: "Google Drive File",
        link,
        linkNormalized,
        type: "google_drive",
        fetchStatus: "partial",
        metadata: {
            driveFileId: fileId,
            driveFileType: fileType,
            thumbnail: fileId
                ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w400`
                : undefined,
        },
    };
}