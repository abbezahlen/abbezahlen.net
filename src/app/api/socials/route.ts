import { NextResponse } from "next/server";

type SocialMetrics = {
  twitch: { followers: number | null };
  tiktok: { followers: number | null };
  instagram: { followers: number | null };
  github: { followers: number | null; repos: number | null };
};

async function fetchTwitchFollowers(): Promise<number | null> {
  try {
    const res = await fetch("https://api.ivr.fi/v2/twitch/user?login=abbezahlen", {
      headers: { "User-Agent": "abbezahlen.net" },
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const user = Array.isArray(data) ? data[0] : data;
    return typeof user?.followers === "number" ? user.followers : null;
  } catch {
    return null;
  }
}

async function fetchGitHubStats(): Promise<{ followers: number | null; repos: number | null }> {
  try {
    const res = await fetch("https://api.github.com/users/abbezahlen", {
      headers: {
        "User-Agent": "abbezahlen.net",
        Accept: "application/vnd.github+json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return { followers: null, repos: null };
    const data = await res.json();
    return {
      followers: typeof data?.followers === "number" ? data.followers : null,
      repos: typeof data?.public_repos === "number" ? data.public_repos : null,
    };
  } catch {
    return { followers: null, repos: null };
  }
}

async function fetchTikTokFollowers(): Promise<number | null> {
  try {
    const res = await fetch("https://www.tiktok.com/@abbezahlen", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept-Language": "de-DE,de;q=0.9,en;q=0.8",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return null;
    const html = await res.text();
    const match = html.match(/"followerCount"\s*:\s*(\d+)/);
    return match ? Number(match[1]) : null;
  } catch {
    return null;
  }
}

async function fetchInstagramFollowers(): Promise<number | null> {
  try {
    const res = await fetch(
      "https://i.instagram.com/api/v1/users/web_profile_info/?username=abbezahlen",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          "x-ig-app-id": "936619743392459",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(4500),
      },
    );
    if (!res.ok) return null;
    const data = await res.json();
    const count = data?.data?.user?.edge_followed_by?.count;
    return typeof count === "number" ? count : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const [twitchFollowers, github, tiktokFollowers, instagramFollowers] =
    await Promise.all([
      fetchTwitchFollowers(),
      fetchGitHubStats(),
      fetchTikTokFollowers(),
      fetchInstagramFollowers(),
    ]);

  const payload: SocialMetrics = {
    twitch: { followers: twitchFollowers },
    tiktok: { followers: tiktokFollowers },
    instagram: { followers: instagramFollowers },
    github,
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
    },
  });
}
