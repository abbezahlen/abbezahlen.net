import { NextResponse } from "next/server";

type TwitchChannelLive = {
  login: string;
  isLive: boolean;
  title: string | null;
  game: string | null;
  viewers: number | null;
  followers: number | null;
  logo: string | null;
};

async function fetchChannel(login: string): Promise<TwitchChannelLive> {
  try {
    const res = await fetch(
      `https://api.ivr.fi/v2/twitch/user?login=${encodeURIComponent(login)}`,
      {
        headers: { "User-Agent": "abbezahlen.net" },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );

    if (res.ok) {
      const data = await res.json();
      const user = Array.isArray(data) ? data[0] : data;
      const stream = user?.stream;
      return {
        login,
        isLive: Boolean(stream),
        title: typeof stream?.title === "string" ? stream.title : null,
        game: typeof stream?.game?.displayName === "string" ? stream.game.displayName : null,
        viewers: typeof stream?.viewersCount === "number" ? stream.viewersCount : null,
        followers: typeof user?.followers === "number" ? user.followers : null,
        logo: typeof user?.logo === "string" ? user.logo : null,
      };
    }
  } catch {
    // Fallback below
  }

  return {
    login,
    isLive: false,
    title: null,
    game: null,
    viewers: null,
    followers: null,
    logo: null,
  };
}

export async function GET() {
  const [abbezahlen, eltheodoro0, tthereal65] = await Promise.all([
    fetchChannel("abbezahlen"),
    fetchChannel("eltheodoro0"),
    fetchChannel("tthereal65"),
  ]);

  return NextResponse.json(
    {
      channels: {
        abbezahlen,
        eltheodoro0,
        tthereal65,
      },
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
      },
    },
  );
}
