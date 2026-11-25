import Image from "next/image";
import PostActions from "./PostActions";
import categoryColorPicker from "@/lib/utils/categoryColorPicker";
import { Eye } from "lucide-react";
import type { UserType } from "@/types/userType";
import type { PostCardPostData } from "./PostCard";
type PostCardHeaderProps = {
  id: string;
  slug: string;
  title: string;
  authorId: string;
  category: string;
  imageUrl: string;
  savedPosts: {
    id: string;
  }[];
  _count: {
    viewLog: number;
    likes?: number;
    shares: number;
  };
  userId?: string;
  isLcp: boolean;
};
function PostCardHeader({
  id,
  slug,
  title,
  authorId,
  category,
  imageUrl,
  _count,
  savedPosts,
  userId,
  isLcp,
}: PostCardHeaderProps) {
  const categoryColor = categoryColorPicker(category);
  return (
    <>
      <div className="relative h-67.5 md:h-60  w-full">
        <Image
          className="object-cover"
          src={imageUrl}
          fill
          sizes="auto, (max-width: 639px) calc(100vw - 32px), (max-width: 767px) 608px, (max-width: 1023px) 372px, (max-width: 1279px) 238px, (max-width: 1535px) 302px, 346px"
          alt={title}
          quality={70}
          loading={isLcp ? "eager" : "lazy"}
          fetchPriority={isLcp ? "high" : "auto"}
        />
        <div className="absolute bottom-2 left-2 flex gap-4 text-xs capitalize tracking-wide font-sora font-medium  items-center">
          <span className={`${categoryColor} px-2 py-0.5 rounded-full`}>
            {category}
          </span>
          <div className="flex items-center gap-1 bg-muted-foreground/20 text-white rounded-full px-2 py-0.5">
            <Eye className="size-5" />
            <span className="text-md!">{_count?.viewLog}</span>
          </div>
        </div>
      </div>
      {/* post actions */}
      <div className="absolute top-0 right-0">
        <PostActions
          id={id}
          slug={slug}
          title={title}
          authorId={authorId}
          savedPosts={savedPosts}
          userId={userId}
        />
      </div>
    </>
  );
}

export default PostCardHeader;
