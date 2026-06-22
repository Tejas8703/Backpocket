import {ContentType} from './types';

export function classifyUrl(link:string): ContentType{
    const url = new URL(link);

    const hostname = url.hostname.toLowerCase();
    const pathname = url.pathname.toLowerCase();

    //youtube
    if (
        hostname === "youtube.com" ||
        hostname === "www.youtube.com" ||
        hostname === "m.youtube.com" ||
        hostname === "youtu.be"
    ) {
        return 'youtube';
    }
    

    //twitter/x
    if (
        (hostname === "x.com" || hostname === "twitter.com") &&
        pathname.includes("/status/")
    ) {
        return "twitter";
    }


    //google drive
    if (
        hostname === "drive.google.com" ||
        hostname === "docs.google.com"
    ) {
        return "google_drive";
    }


    // LinkedIn Jobs
    if (
        hostname.includes("linkedin.com") &&
        pathname.includes("/jobs/")
    ) {
        return "job";
    }


    // Other job boards
    const jobDomains = [
        "indeed.com",
        "naukri.com",
        "glassdoor.com",
        "wellfound.com",
        "monster.com",
    ];

    if (jobDomains.some(domain => hostname.includes(domain))) {
        return "job";
    }

    // LinkedIn
    if (hostname.includes("linkedin.com")) {
        return "linkedin";
    }

    // Fallback
    return "generic";

}
