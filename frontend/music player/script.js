const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const title = document.getElementById("title");

const songs = [
  { name: "song1.mp3", title: "Song 1" },
  { name: "song2.mp3", title: "Song 2" },
  { name: "song3.mp3", title: "Song 3" }
];

let currentSong = 0;
let isPlaying = false;

// Load song
function loadSong(song) {
  title.textContent = song.title;
  audio.src = `music/${song.name}`;
}

loadSong(songs[currentSong]);

// Play / Pause
function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.innerHTML = "⏸";
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.innerHTML = "▶";
}

playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

// Next / Previous
nextBtn.addEventListener("click", () => {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(songs[currentSong]);
  playSong();
});

prevBtn.addEventListener("click", () => {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(songs[currentSong]);
  playSong();
});

// Progress Bar
audio.addEventListener("timeupdate", () => {
  const { currentTime, duration } = audio;
  progress.value = (currentTime / duration) * 100;

  // Format time
  const formatTime = (t) => {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = isNaN(duration) ? "0:00" : formatTime(duration);
});

// Seek
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value * audio.duration) / 100;
});

// Volume
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});
