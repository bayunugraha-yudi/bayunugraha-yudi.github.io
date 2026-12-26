import { useState } from "react";
export default function LikeButton() {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  return <button onClick={() => { setLikes(likes + (liked ? -1 : 1)); setLiked(!liked); }} className={`font-semibold ${liked ? "text-red-500" : "text-slate-600"}`}>{liked ? "❤️" : "🤍"} {likes}</button>;
}
