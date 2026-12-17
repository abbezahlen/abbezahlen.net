import { NextResponse } from "next/server";

type MinecraftStatus = {
  online: boolean;
  playersOnline: number | null;
  playersMax: number | null;
};

type DiscordStatus = {
  online: number | null;
  members: number | null;
};

async function fetchMinecraftStatus(): Promise<MinecraftStatus> {
  try {
    const res = await fetch("https://api.mcsrvstat.us/3/hanamismp.net", {
      headers: { "User-Agent": "abbezahlen.net" },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const data = await res.json();
      return {
        online: Boolean(data?.online),
        playersOnline: typeof data?.players?.online === "number" ? data.players.online : null,
        playersMax: typeof data?.players?.max === "number" ? data.players.max : null,
      };
    }
  } catch {
    // Fallback below
  }

  try {
    const res = await fetch("https://api.mcstatus.io/v2/status/java/hanamismp.net", {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const data = await res.json();
      return {
        online: Boolean(data?.online),
        playersOnline: typeof data?.players?.online === "number" ? data.players.online : null,
        playersMax: typeof data?.players?.max === "number" ? data.players.max : null,
      };
    }
  } catch {
    // Ignore and return offline fallback
  }

  return { online: false, playersOnline: null, playersMax: null };
}

async function fetchDiscordStatus(): Promise<DiscordStatus> {
  try {
    const res = await fetch(
      "https://discord.com/api/v10/invites/hanamismp?with_counts=true",
      {
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );
    if (res.ok) {
      const data = await res.json();
      return {
        online:
          typeof data?.approximate_presence_count === "number"
            ? data.approximate_presence_count
            : null,
        members:
          typeof data?.approximate_member_count === "number"
            ? data.approximate_member_count
            : null,
      };
    }
  } catch {
    // Ignore and return null counts
  }

  return { online: null, members: null };
}

export async function GET() {
  const [minecraft, discord] = await Promise.all([
    fetchMinecraftStatus(),
    fetchDiscordStatus(),
  ]);

  return NextResponse.json(
    { minecraft, discord },
    {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
      },
    },
  );
}
