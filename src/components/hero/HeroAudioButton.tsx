import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2 } from "lucide-react";

type Props = {
  src?: string; // public içinden: "/audio/intro.mp3"
  className?: string;
};

export function HeroAudioButton({ src = "/audio/intro.mp3", className = "" }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const a = new Audio(src);
    a.preload = "auto";
    a.volume = 0.8;
    audioRef.current = a;

    const onCanPlay = () => setIsReady(true);
    const onEnded = () => setIsPlaying(false);

    a.addEventListener("canplay", onCanPlay);
    a.addEventListener("ended", onEnded);

    return () => {
      a.pause();
      a.removeEventListener("canplay", onCanPlay);
      a.removeEventListener("ended", onEnded);
      audioRef.current = null;
    };
  }, [src]);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;

    try {
      if (!isPlaying) {
        await a.play(); // autoplay engeline takılmaz; kullanıcı tıklıyor
        setIsPlaying(true);
      } else {
        a.pause();
        setIsPlaying(false);
      }
    } catch (e) {
      // Tarayıcı izin vermediyse (nadir), yine de sessizce kalalım
      setIsPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!isReady}
      className={[
        "inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/30 px-4 py-2",
        "text-white backdrop-blur-md transition hover:bg-black/40 disabled:opacity-50",
        className,
      ].join(" ")}
      aria-label={isPlaying ? "Müziği durdur" : "Müziği çal"}
    >
      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      <span className="text-sm font-light tracking-wide">
        {isPlaying ? "Durdur" : "Çal"}
      </span>
      <Volume2 className="h-4 w-4 opacity-70" />
    </button>
  );
}
