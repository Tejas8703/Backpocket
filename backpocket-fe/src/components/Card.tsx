import { ShareIcon } from "../icons/ShareIcon";
import { TrashIcon } from "../icons/TrashIcon";
import { TwitterTweetEmbed } from 'react-twitter-embed';
import { YoutubeIcon } from '../icons/YoutubeIcon';
import { TwitterIcon } from '../icons/twitterIcon';
import toast from 'react-hot-toast';




interface CardProps {
    title: string;
    description?: string;
    link?: string;
    type?: string;
    metadata?: {
        driveFileId?: string;
        driveFileType?: string;
        thumbnail?: string;
    };
    onDelete?: () => void;
}

function getYouTubeId(url: string) {
    const match = url.match(
        /(?:youtube\.com\/.*v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    if (match) {
        return match[1];
    } else {
        return null;
    }
}

function getTwitterStatusId(url: string) {
    // Extracts the status ID from a Twitter URL
    const match = url.match(/x\.com\/.+\/status\/(\d+)/);

    if (match) {
        return match[1];
    } else {
        return null;
    }
}

function getGoogleEmbedUrl(fileId: string, fileType?: string): string {
    switch (fileType) {
        case "spreadsheet":
            return `https://docs.google.com/spreadsheets/d/${fileId}/preview`;
        case "document":
            return `https://docs.google.com/document/d/${fileId}/preview`;
        case "presentation":
            return `https://docs.google.com/presentation/d/${fileId}/embed`;
        default:
            return `https://drive.google.com/file/d/${fileId}/preview`;
    }
}

export function Card(props: CardProps) {
    const videoId = props.link ? getYouTubeId(props.link) : null;
    const twitterStatusId = props.link ? getTwitterStatusId(props.link) : null;

    const isYouTube = videoId !== null;
    const isTwitter = twitterStatusId !== null;

    const isGoogleDrive = props.type === "google_drive";
    const driveFileId = props.metadata?.driveFileId;
    const driveFileType = props.metadata?.driveFileType;

    return (
        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 transition duration-200 hover:-translate-y-1 shadow-md hover:shadow-xl w-full">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center text-md font-semibold">
                    <div className="pr-2 text-gray-500">
                        {isYouTube ? <YoutubeIcon /> : isTwitter ? <TwitterIcon /> : <ShareIcon />}
                    </div>
                    {props.title}
                </div>

                <div className="flex items-center gap-3">
                    <div className="text-zinc-500 hover:text-zinc-300 transition cursor-pointer" onClick={() => {
                        if (props.link) {
                            navigator.clipboard.writeText(props.link);
                            toast.success("Link copied to clipboard!");
                        }
                    }}>
                        <ShareIcon />
                    </div>
                    <div className="text-zinc-500 hover:text-red-500 transition cursor-pointer" onClick={props.onDelete}>
                        <TrashIcon />
                    </div>
                </div>
            </div>




            <div className="mb-4">
                <div className="text-zinc-400 text-sm leading-relaxed">
                    {props.description}
                </div>

            </div>
            <div className="rounded-xl overflow-hidden border border-zinc-800/50 bg-zinc-950/50">
                {/*conditional rendering*/}
                {isYouTube ?
                    <iframe
                        width="100%"
                        height="315"
                        src={`https://www.youtube.com/embed/${videoId}`}
                        frameBorder="0"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                        title="YouTube Video"
                    /> : null
                }
                {isTwitter && twitterStatusId && (
                    <div className="mt-2 w-full">
                        <TwitterTweetEmbed tweetId={twitterStatusId} />
                    </div>
                )}{isGoogleDrive && driveFileId && (
                    <iframe
                        width="100%"
                        height="400"
                        src={getGoogleEmbedUrl(driveFileId, driveFileType)}
                        frameBorder="0"
                        allowFullScreen
                        title={props.title}
                    />
                )}
            </div>
        </div>



    );
}