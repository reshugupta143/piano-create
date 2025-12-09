var audio = new Audio();
const sounds = [
  { key: "a", file: "trending-instagram-reels-trending-music-419311.mp3" },
  { key: "b", file: "piano-background-music-438656.mp3" },
  { key: "c", file: "peace-key-14402.mp3" },
  { key: "d", file: "piano-438549 (1).mp3.crdownload" },
   { key: "e", file: "-278271.mp3" },
    { key: "a", file: "trending-instagram-reels-trending-music-419311.mp3" },
  { key: "f", file: "piano-background-music-438656.mp3" },
  { key: "g", file: "peace-key-14402.mp3" },
  { key: "h", file: "piano-438549 (1).mp3.crdownload" },
   { key: "i", file: "-278271.mp3" },
    { key: "j", file: "trending-instagram-reels-trending-music-419311.mp3" },
  { key: "k", file: "piano-background-music-438656.mp3" },
  { key: "l", file: "peace-key-14402.mp3" },
  { key: "m", file: "piano-438549 (1).mp3.crdownload" },
   { key: "n", file: "-278271.mp3" },
    { key: "o", file: "trending-instagram-reels-trending-music-419311.mp3" },
  { key: "p", file: "piano-background-music-438656.mp3" },
  { key: "q", file: "peace-key-14402.mp3" },
  { key: "r", file: "piano-438549 (1).mp3.crdownload" },
   { key: "s", file: "-278271.mp3" },
    { key: "t", file: "trending-instagram-reels-trending-music-419311.mp3" },
  { key: "u", file: "piano-background-music-438656.mp3" },
  { key: "v", file: "peace-key-14402.mp3" },
  { key: "w", file: "piano-438549 (1).mp3.crdownload" },
   { key: "z", file: "-278271.mp3" },
]
sounds.forEach(sound => {
  document.querySelector(".pianokey").addEventListener("click", function(event) {
    if (event.target.tagName === "DIV" && event.target.textContent.toLowerCase() === sound.key) {
      audio.src = sound.file;
      audio.play();
    }
  });
});