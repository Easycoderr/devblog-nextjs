"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ShareButton from "./ShareButton";
import LikeButton from "./LikeButton";
import { PostCardPostData } from "./PostCard";
import { UserType } from "@/types/userType";
import { memo } from "react";

type PostCardFooterProps = {
  postId: string;
  slug: string;
  title: string;
  description: string;
  isLiked: boolean;
  totalLikes: number;
  totalShares: number;
  userId?: string | null;
};
function PostCardFooter({
  postId,
  slug,
  title,
  description,
  isLiked,
  totalLikes,
  totalShares,
  userId,
}: PostCardFooterProps) {
  console.count("FOOTER-REANDRNG");
  return (
    <div className="text-sm mt-auto px-3 pb-3">
      <div className="flex justify-between">
        <Link
          href={`/blogs/${slug}`}
          className="group font-mono flex text-md items-center gap-0.5 text-foreground transition-all duration-200 font-semibold hover:-translate-y-0.5 tracking-wider hover:text-primary"
        >
          Read Article{" "}
          <ArrowRight className="transition duration-200" size={19} />
        </Link>
        {/* like and share */}
        <div className="flex gap-3 items-center place-content-center text-sm">
          <ShareButton
            postId={postId}
            totalShares={totalShares}
            slug={slug}
            title={title}
            text={description}
          />
          <LikeButton
            userId={userId}
            isLiked={isLiked}
            totalLikes={totalLikes}
            postId={postId}
          />
        </div>
      </div>
    </div>
  );
}

export default memo(PostCardFooter);
