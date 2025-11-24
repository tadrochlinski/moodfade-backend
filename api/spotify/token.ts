import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const { code, code_verifier, redirect_uri } = req.body;

    console.log("🔵 BACKEND received redirect_uri:", redirect_uri);

    if (!redirect_uri) {
      return res.status(400).json({ error: "Missing redirect_uri" });
    }

    const params = new URLSearchParams();
    params.append("client_id", process.env.SPOTIFY_CLIENT_ID!);
    params.append("client_secret", process.env.SPOTIFY_CLIENT_SECRET!);
    params.append("grant_type", "authorization_code");
    params.append("code", code);
    params.append("redirect_uri", req.body.redirect_uri);
    params.append("code_verifier", code_verifier);

    console.log("🔵 TOKEN EXCHANGE USING redirect_uri:", req.body.redirect_uri);

    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    });

    const data = await response.json();
    return res.status(200).json(data);

  } catch (e) {
    console.error("Token exchange error:", e);
    return res.status(500).json({ error: "Token exchange failed" });
  }
}