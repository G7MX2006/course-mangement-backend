export const extractYouTubeVideoId = (value) => {
  let url;
  try { url = new URL(value); } catch { throw new Error("Invalid YouTube URL"); }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Please provide a valid YouTube video URL");
  }

  const host = url.hostname.replace(/^www\./, "");
  let id = null;

  if (host === "youtu.be") id = url.pathname.split("/")[1];
  if (host === "youtube.com" || host === "m.youtube.com") {
    if (url.pathname === "/watch") id = url.searchParams.get("v");
    else if (url.pathname.startsWith("/embed/") || url.pathname.startsWith("/shorts/")) {
      id = url.pathname.split("/")[2];
    }
  }

  if (!id || !/^[a-zA-Z0-9_-]{11}$/.test(id)) throw new Error("Please provide a valid YouTube video URL");
  return id;
};
