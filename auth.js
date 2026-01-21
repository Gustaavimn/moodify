import { google } from "googleapis";
import fs from "fs";

const CLIENT_ID = "SEU_CLIENT_ID";
const CLIENT_SECRET = "SEU_CLIENT_SECRET";
const REDIRECT_URI = "http://localhost";

const TOKEN_PATH = "./token.json";

const oAuth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);

// carrega token salvo
if (fs.existsSync(TOKEN_PATH)) {
  const token = JSON.parse(fs.readFileSync(TOKEN_PATH));
  oAuth2Client.setCredentials(token);
} else {
  console.log("❌ token.json não encontrado. Gere o token primeiro.");
  process.exit(1);
}

export default oAuth2Client;
