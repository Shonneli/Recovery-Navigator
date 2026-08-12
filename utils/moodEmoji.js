export default function moodEmoji(mood) {
  const map = {
    Tired: "😴",
    Okay: "😐",
    Frustrated: "😣",
    Hopeful: "🙂",
    Good: "😊",
    Positive: "😄",
    Great: "🤩",
  };
  return map[mood] || "🙂";
}