import "dotenv/config";
import express from "express";
import jwt from "jsonwebtoken";
import { ContentModel, LinkModel, UserModel } from "./db.js";
import { JWT_PASSWORD } from "./config.js";
import { userMiddleware } from "./middleware.js";
import { random } from "./utils.js";
import { processLink } from "./link/processLink.js";
import cors, { CorsOptions } from "cors";


const app = express()
app.use(express.json())

const normalizeOrigin = (origin: string) => origin.trim().replace(/\/+$/, "");

const configuredOrigins = [process.env.FRONTEND_URL, process.env.FRONTEND_URLS]
    .filter(Boolean)
    .reduce<string[]>((acc, value) => {
        acc.push(...(value as string).split(","));
        return acc;
    }, [])
    .map(normalizeOrigin)
    .filter(Boolean);

const defaultDevOrigins =
    process.env.NODE_ENV === "production" ? [] : ["http://localhost:5173"];

const allowedOrigins = Array.from(
    new Set([...defaultDevOrigins, ...configuredOrigins])
);

if (process.env.NODE_ENV === "production" && allowedOrigins.length === 0) {
    throw new Error("Set FRONTEND_URL or FRONTEND_URLS for CORS in production.");
}

const corsOptions: CorsOptions = {
    origin: (origin, callback) => {
        if (!origin) {
            callback(null, true);
            return;
        }

        const normalizedOrigin = normalizeOrigin(origin);
        if (allowedOrigins.includes(normalizedOrigin)) {
            callback(null, true);
            return;
        }

        callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true
};

app.use(cors(corsOptions));


app.post("/api/v1/signup", async (req, res) => {
    const { username, password } = req.body


    try {
        await UserModel.create({
            username: username,
            password: password
        })
        res.json({
            message: "user Created successfully"
        })
    } catch (e) {
        res.status(411).json({
            message: "user already exists"
        })
    }
})

app.post("/api/v1/signin", async (req, res) => {
    const { username, password } = req.body

    const existinguser = await UserModel.findOne({
        username: username,
        password: password
    })
    if (existinguser) {
        const token = jwt.sign({ id: existinguser._id }, JWT_PASSWORD)
        res.json({
            token
        })
    } else {
        res.status(403).json({
            message: "Incorrect Credentials"
        })
    }

})

app.post("/api/v1/content/preview", userMiddleware, async (req, res) => {
    const { link } = req.body;

    if (!link?.trim()) {
        res.status(400).json({ message: "Link is required" });
        return;
    }

    try {
        const preview = await processLink(link);
        res.json(preview);
    } catch (e) {
        if (e instanceof Error && e.message === "Invalid URL") {
            res.status(400).json({ message: "Invalid URL" });
            return;
        }

        console.error(e);
        res.status(500).json({ message: "Failed to preview link" });
    }
});

app.post("/api/v1/content", userMiddleware, async (req, res) => {
    const { link, title, description } = req.body;

    if (!link?.trim()) {
        res.status(400).json({ message: "Link is required" });
        return;
    }

    try {
        const enriched = await processLink(link);

        const content = await ContentModel.create({
            title: title?.trim() || enriched.title,
            description: description?.trim() || enriched.description,
            link: enriched.link,
            linkNormalized: enriched.linkNormalized,
            type: enriched.type,
            source: enriched.source,
            fetchStatus: enriched.fetchStatus,
            metadata: enriched.metadata,
            userId: req.userId,
            tags: [],
        });

        res.json({
            message: "content added",
            content,
        });
    } catch (e) {
        if (e instanceof Error && e.message === "Invalid URL") {
            res.status(400).json({ message: "Invalid URL" });
            return;
        }

        console.error(e);
        res.status(500).json({ message: "Failed to add content" });
    }
});

app.get("/api/v1/content", userMiddleware, async (req, res) => {
    const userId = req.userId

    const content = await ContentModel.find({
        userId: userId
    })
    res.json({
        content
    })
})

app.delete("/api/v1/content", userMiddleware, async (req, res) => {
    const contentId = req.body.contentId;

    await ContentModel.deleteMany({
        _id: contentId,
        userId: req.userId
    })
    res.json({
        message: "content deleted"
    })
})


app.post("/api/v1/share", userMiddleware, async (req, res) => {
    const share = req.body.share;
    if (share) {
        const existingLink = await LinkModel.findOne({
            userId: req.userId
        })
        if (existingLink) {
            res.json({
                hash: existingLink.hash
            })
            return
        }
        const hash = random(10);
        await LinkModel.create({
            userId: req.userId,
            hash: hash
        })

        res.json({
            hash
        })

    } else {
        await LinkModel.deleteOne({
            userId: req.userId
        })
        res.json({
            message: "removed link"
        })
    }

})

app.get("/api/v1/share/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;

    const link = await LinkModel.findOne({
        hash
    })

    if (!link) {
        res.status(411).json({
            message: "Sorry incorrect input"
        })
        return;
    }

    const user = await UserModel.findById(link.userId);
    if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
    }
    const content = await ContentModel.find({ userId: link.userId });

    res.json({
        username: user.username,
        content: content
    });
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})
