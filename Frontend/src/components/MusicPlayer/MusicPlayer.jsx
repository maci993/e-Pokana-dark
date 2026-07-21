import { useEffect, useRef, useState } from "react";
import musicTrack from "../../assets/music.mp3";
import classes from "./MusicPlayer.module.css";

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.5;

    const tryPlay = () => audio.play().then(() => setIsPlaying(true));

    tryPlay().catch(() => {
      const startOnInteraction = () => {
        tryPlay().catch(() => {});
        events.forEach((event) => window.removeEventListener(event, startOnInteraction));
      };
      const events = ["pointerdown", "keydown", "touchstart", "scroll"];
      events.forEach((event) => window.addEventListener(event, startOnInteraction, { once: true }));
    });
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={musicTrack} loop />
      <button
        className={classes.musicButton}
        onClick={toggleMusic}
        aria-label={isPlaying ? "Паузирај музика" : "Пушти музика"}
        title={isPlaying ? "Паузирај музика" : "Пушти музика"}
      >
        <span className={`${classes.ring} ${isPlaying ? classes.spinning : ""}`} />
        <span className={classes.note}>♪</span>
      </button>
    </>
  );
};

export default MusicPlayer;