export type ContentType =
    | "youtube"
    | "twitter"
    | "linkedin"
    | "job"
    | "google_drive"
    | "generic";

export type FetchStatus = "success" | "partial" | "failed";

export type DriveFileType =
    | "video"
    | "document"
    | "spreadsheet"
    | "presentation"
    | "folder"
    | "file";

export interface ContentMetadata {
    thumbnail?: string;
    image?: string
    siteName?: string;
    author?: string;
    favicon?: string;
    embedHtml?: string;
    jobTitle?: string;
    company?: string;
    location?: string;
    driveFileType?: DriveFileType;
    driveFileId?: string;
}

export interface EnrichedLink {
    title: string;
    description?: string;
    link: string;
    linkNormalized: string;
    type: ContentType;
    source?: string;
    metadata: ContentMetadata;
    fetchStatus: FetchStatus;
}
