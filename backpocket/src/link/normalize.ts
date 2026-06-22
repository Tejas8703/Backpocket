export function normalizeURL(link: string) {
    let url = link.trim();
    
    if (!/^https?:\/\//i.test(url)) {
        url = `https://${url}`;
    }

    let parsedUrl: URL;

    try{
        parsedUrl = new URL(url);
    }catch(e){
        throw new Error ("Invalid URL")
    }

    parsedUrl.hostname = parsedUrl.hostname.toLowerCase();

    if (parsedUrl.hostname === "twitter.com" || parsedUrl.hostname === "www.twitter.com") {
        parsedUrl.hostname = "x.com";
    }

    const trackingParams = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_content",
        "utm_term",
        "fbclid",
        "gclid",
        "si",
    ];

    for (const param of trackingParams) {
        parsedUrl.searchParams.delete(param);
    }

    return parsedUrl.toString();
}
