import mongoose, { model, Schema } from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is not set");
}
mongoose.connect(MONGODB_URI);

const UserSchema = new Schema({
    username: { type: String, unique: true },
    password: String
})

const ContentSchema = new Schema({
    title: String,
    description: String,
    link: String,
    linkNormalized: String,
    tags: [{ type: mongoose.Types.ObjectId, ref: 'Tag' }],
    type: String,
    source: String,
    fetchStatus: {
        type: String,
        enum: ["success", "partial", "failed"],
        default: "failed",
    },
    userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now },
    metadata: {
        thumbnail: String,
        siteName: String,
        author: String,
        favicon: String,
        embedHtml: String,
        jobTitle: String,
        company: String,
        location: String,
        driveFileType: {
            type: String,
            enum: ["video", "document", "spreadsheet", "presentation", "folder", "file"]
        },
        driveFileId: String,
    }
})

const LinkSchema = new Schema({
    hash: { type: String, required: true },
    userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true, unique: true },
})

const TagSchema = new Schema({
    title: { type: String, unique: true, required: true }
})

export const LinkModel = model("Links", LinkSchema);
export const ContentModel = model("Content", ContentSchema);
export const UserModel = model("User", UserSchema);
export const TagModel = model("Tag", TagSchema);