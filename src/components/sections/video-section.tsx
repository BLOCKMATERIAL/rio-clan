"use client";

type VideoItem = {
  id: string;
  title: string;
  href: string; // посилання на відео (YouTube або прямий MP4)
};

const VIDEOS: VideoItem[] = [
  {
    id: "v1",
    title: "RIO — хайлайти PvP #1",
    href: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
  },
  {
    id: "v2",
    title: "Організований рейд — гайд",
    href: "https://youtu.be/aqz-KE-bpKQ",
  },
  {
    id: "v3",
    title: "Івент вихідного дня",
    href: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  {
    id: "v4",
    title: "Стратегія та комунікація",
    href: "https://www.youtube.com/watch?v=oUFJJNQGwhk",
  },
  {
    id: "v5",
    title: "Економіка сервера — поради",
    href: "https://youtu.be/oUFJJNQGwhk",
  },
  {
    id: "v6",
    title: "PvP хайлайти #2",
    href: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  },
];

// Витягуємо YouTube videoId і формуємо embed-URL
function toYouTubeEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      // https://www.youtube.com/watch?v=VIDEO_ID
      const v = u.searchParams.get("v");
      return v ? `https://www.youtube.com/embed/${v}` : null;
    }
    if (u.hostname === "youtu.be") {
      // https://youtu.be/VIDEO_ID
      const id = u.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

function isMp4(url: string): boolean {
  return /\.mp4($|\?)/i.test(url);
}

export function VideosSection() {
  return (
    <section id="videos" className="mx-auto max-w-6xl px-4 py-16">
      <header className="mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Відео RIO
        </h2>
        <p className="mt-2 text-sm text-zinc-300">
          Огляди рейдів, PvP-хайлайти, навчальні матеріали та івенти.
        </p>
      </header>

      <div
        className="
          grid gap-4
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {VIDEOS.map((v) => {
          const yt = toYouTubeEmbed(v.href);
          const mp4 = isMp4(v.href);

          return (
            <article
              key={v.id}
              className="rounded-xl border border-white/10 bg-white/5 overflow-hidden"
            >
              <div className="relative aspect-video">
                {yt ? (
                  <iframe
                    src={`${yt}?rel=0&modestbranding=1`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="absolute inset-0 h-full w-full"
                  />
                ) : mp4 ? (
                  <video
                    src={v.href}
                    controls
                    preload="metadata"
                    playsInline
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center text-sm text-zinc-400">
                    Непідтримуване посилання
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-medium">{v.title}</h3>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
