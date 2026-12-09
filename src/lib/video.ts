/**
 * Interpreta la URL de `videoUrl` (Sanity / mockData) y devuelve cómo
 * reproducirla: embed de YouTube, embed de Vimeo o archivo de video nativo.
 */
export type VideoSource =
  | { kind: "youtube"; id: string; embedUrl: string }
  | { kind: "vimeo"; id: string; embedUrl: string }
  | { kind: "file"; src: string; type: string };

const FILE_TYPES: Record<string, string> = {
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/mp4",
};

export function parseVideoUrl(raw?: string | null): VideoSource | null {
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m)\./, "");
  const parts = url.pathname.split("/").filter(Boolean);

  // YouTube: watch?v=ID · youtu.be/ID · /embed/ID · /shorts/ID · /live/ID
  if (["youtube.com", "youtube-nocookie.com", "youtu.be", "music.youtube.com"].includes(host)) {
    let id: string | null = null;
    if (host === "youtu.be") id = parts[0] ?? null;
    else if (parts[0] === "watch") id = url.searchParams.get("v");
    else if (["embed", "shorts", "live", "v"].includes(parts[0] ?? "")) id = parts[1] ?? null;
    if (id && /^[\w-]{6,20}$/.test(id)) {
      const params = new URLSearchParams({ autoplay: "1", rel: "0", modestbranding: "1", playsinline: "1" });
      const start = parseYoutubeStart(url.searchParams.get("t") ?? url.searchParams.get("start"));
      if (start) params.set("start", String(start));
      return { kind: "youtube", id, embedUrl: `https://www.youtube-nocookie.com/embed/${id}?${params}` };
    }
    return null;
  }

  // Vimeo: vimeo.com/ID · vimeo.com/ID/HASH · player.vimeo.com/video/ID?h=HASH · …/channels/x/ID
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const idIndex = parts.findIndex((p) => /^\d+$/.test(p));
    if (idIndex === -1) return null;
    const id = parts[idIndex];
    const hash = url.searchParams.get("h") ?? (/^[a-f0-9]{6,}$/i.test(parts[idIndex + 1] ?? "") ? parts[idIndex + 1] : null);
    const params = new URLSearchParams({ autoplay: "1", dnt: "1", title: "0", byline: "0", portrait: "0" });
    if (hash) params.set("h", hash);
    return { kind: "vimeo", id, embedUrl: `https://player.vimeo.com/video/${id}?${params}` };
  }

  // Archivo directo (.mp4 / .webm / .mov)
  const ext = url.pathname.split(".").pop()?.toLowerCase() ?? "";
  if (ext in FILE_TYPES) return { kind: "file", src: url.toString(), type: FILE_TYPES[ext] };

  return null;
}

function parseYoutubeStart(t: string | null) {
  if (!t) return 0;
  if (/^\d+$/.test(t)) return Number(t);
  const m = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  if (!m) return 0;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}
