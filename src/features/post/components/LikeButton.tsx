"use client";
import { likePost } from "@/lib/actions/post/likePost";
import { ThumbsUp } from "lucide-react";
import { useEffect, useOptimistic, useState, useTransition } from "react";
import { toast } from "sonner";

type LikeButtonProps = {
  isLiked: boolean;
  postId: string;
  totalLikes: number;
  userId?: string | null;
};
type LikeState = {
  isLiked: boolean;
  totalLikes: number;
};
function LikeButton({ userId, postId, totalLikes, isLiked }: LikeButtonProps) {
  const [confirmed, setConfirmed] = useState<LikeState>({
    isLiked,
    totalLikes,
  });

  const [optimistic, setOptimistic] = useOptimistic(
    confirmed,
    (current, nextIsLiked: boolean) => ({
      isLiked: nextIsLiked,
      totalLikes: Math.max(0, current.totalLikes + (nextIsLiked ? 1 : -1)),
    }),
  );
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setConfirmed({ isLiked, totalLikes });
  }, [isLiked, totalLikes]);

  async function handleLikePost() {
    if (!userId) {
      toast.error("Register to like and comment on posts.");
      return;
    }
    if (isPending) return;
    const nextIsLiked = !optimistic.isLiked;

    startTransition(async () => {
      setOptimistic(nextIsLiked);
      try {
        const response = await likePost(postId);
        if (!response.success) {
          toast.error(response.message);
          return;
        }
        startTransition(() => {
          setConfirmed({
            isLiked: response.isLiked,
            totalLikes: response.totalLikes,
          });
        });
      } catch (error) {
        console.error("Like action failed:", error);
        toast.error("Couldn't update your like. Please try again.");
      }
    });
  }
  return (
    <div className="flex gap-1 cursor-pointer items-center">
      <button
        disabled={isPending}
        className="cursor-pointer"
        onClick={handleLikePost}
      >
        <ThumbsUp
          className={`${optimistic.isLiked ? "text-primary fill-primary" : "text-muted-foreground"} ${isPending && "opacity-75"} active:scale-105 transition-all duration-200`}
          size={20}
        />
      </button>
      <span className="mt-1 font-medium text-muted-foreground">
        {optimistic.totalLikes}
      </span>
    </div>
  );
}

export default LikeButton;
