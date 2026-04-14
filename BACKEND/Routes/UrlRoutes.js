import express from "express";
import dotenv from "dotenv";
import Url from "../models/url.Model.js";
import { nanoid } from "nanoid";
dotenv.config();

const router = express.Router();

const buildShortUrl = (shortUrl) => shortUrl;

const createShortLink = async (originalUrl) => {
    const shortUrl = nanoid(6);
    const newUrl = new Url({ longUrl: originalUrl, shortUrl });
    await newUrl.save();
    return shortUrl;
};

router.post("/shorten", async (req, res) => {
    try {
        const originalUrl = req.body.originalUrl;

        if (!originalUrl) {
            return res.status(400).json({ error: "Original URL is required" });
        }

        const shortUrl = await createShortLink(originalUrl);
        return res.status(201).json({ shortUrl });
    } catch (error) {
        return res.status(500).json({ error: "Server error" });
    }
});

router.get("/history", async (req, res) => {
    try {
        const urls = await Url.find().sort({ createdAt: -1 }).limit(10);
        return res.json(urls);
    } catch (error) {
        return res.status(500).json({ error: "Server error" });
    }
});

router.post("/ShortenUrl", async (req, res) => {
    try {
        const originalUrl = req.body.originalUrl || req.query.originalUrl;

        if (!originalUrl) {
            return res.status(400).json({ error: "Original URL is required" });
        }

        const shortUrl = await createShortLink(originalUrl);
        return res.status(201).json({ shortUrl });
    } catch (error) {
        return res.status(500).json({ error: "Server error" });
    }
});

router.get("/ShortenUrl", async (req, res) => {
    try {
        const originalUrl = req.query.originalUrl;

        if (!originalUrl) {
            return res.status(400).json({ error: "Original URL is required" });
        }

        const shortUrl = await createShortLink(originalUrl);
        return res.status(201).json({ shortUrl });
    } catch (error) {
        return res.status(500).json({ error: "Server error" });
    }
});

router.get("/:shortUrl", async (req, res) => {
    try {
        const { shortUrl } = req.params;
        const urlData = await Url.findOne({ shortUrl });

        if (!urlData) {
            return res.status(404).json({ error: "Short URL not found" });
        }

        urlData.clicks += 1;
        await urlData.save();

        return res.redirect(urlData.longUrl);
    } catch (error) {
        return res.status(500).json({ error: "Server error" });
    }
});

export default router;