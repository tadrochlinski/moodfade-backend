import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    console.log("🔎 ENV CHECK → CLIENT_ID:", process.env.SPOTIFY_CLIENT_ID);
    console.log("🔎 ENV CHECK → CLIENT_SECRET:", process.env.SPOTIFY_CLIENT_SECRET ? "SET" : "MISSING");
    console.log("🔎 ENV CHECK → REDIRECT_URI:", process.env.SPOTIFY_REDIRECT_URI);

    const { code, code_verifier } = req.body;

    const params = new URLSearchParams();
    params.append("client_id", process.env.SPOTIFY_CLIENT_ID!);
    params.append("client_secret", process.env.SPOTIFY_CLIENT_SECRET!);
    params.append("grant_type", "authorization_code");
    params.append("code", code);
    params.append("redirect_uri", process.env.SPOTIFY_REDIRECT_URI!);
    params.append("code_verifier", code_verifier);

    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params
    });

    const data = await response.json();
    return res.status(200).json(data);

  } catch (e) {
    console.error("Token exchange error:", e);
    return res.status(500).json({ error: "Token exchange failed" });
  }
}
