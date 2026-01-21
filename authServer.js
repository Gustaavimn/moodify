import "dotenv/config";
import express from "express";
import fs from "fs";
import open from "open";
import { oauth2Client } from "./youtubeAuth.js";

const app = express();

app.get("/login", (req, res) => {
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: ["https://www.googleapis.com/auth/youtube"],
    prompt: "consent", // força refresh token
  });
  open(url);
  res.send("Abrindo login Google...");
});

app.get("/oauth2callback", async (req, res) => {
  const { code } = req.query;

  const { tokens } = await oauth2Client.getToken(code);

  // 🔥 SALVA O TOKEN
  fs.writeFileSync("token.json", JSON.stringify(tokens, null, 2));

  oauth2Client.setCredentials(tokens);

  res.send("Login OK! Token salvo com sucesso ✅");
});

app.listen(3000, () =>
  console.log("👉 http://localhost:3000/login")
);
