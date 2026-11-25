"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical } from "lucide-react";
import Link from "next/link";
import DeleteAlertDialog from "./DeleteAlertDialog";
// import { savePost } from "@/lib/actions/post";
import { toast } from "sonner";
import { useTransition } from "react";
import ConfirmDeletePostAction from "./ConfirmDeletePostAction";
import { savePost } from "@/lib/actions/post/savePost";
import { PostCardProps } from "./PostCard";
type PostActionsProps = {
  id: string;
  slug: string;
  title: string;
  authorId: string;
  userId?: string;
  savedPosts: {
    id: string;
  }[];
  style?: boolean;
};
function PostActions({
  userId,
  savedPosts,
  title,
  authorId,
  id,
  slug,
  style,
}: PostActionsProps) {
  const [isPending, startTransition] = useTransition();

  function handleSavePost() {
    if (!userId) toast.info(`Sign in to save ${title} post.`);
    startTransition(async () => {
      await savePost({ id, slug });
    });
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="icon"
          size="icon"
          className={`${style ? "bg-card text-foreground rounded-md! hover:bg-gray-500" : ""}`}
        >
          <EllipsisVertical
            className={`${style ? "text-foreground!" : "text-black"} size-5!`}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem
            disabled={!userId || isPending}
            asChild
            onSelect={(e) => e.preventDefault()}
          >
            <button onClick={handleSavePost} className="w-full">
              {!userId
                ? "Save"
                : isPending
                  ? "Updating..."
                  : savedPosts?.length !== 0
                    ? "Unsave"
                    : "Save"}
            </button>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {/* Display edit/delete options only if the current user is the author */}
        {userId === authorId && (
          <div>
            {/* edit */}
            <DropdownMenuItem asChild onSelect={(e) => e.preventDefault()}>
              <Link href={`/blogs/edit/${id}`} className="flex gap-1 w-full">
                Edit
              </Link>
            </DropdownMenuItem>
            {/* delete */}
            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
              <DeleteAlertDialog
                title={title}
                message="Are you sure? This will permanently delete this post. This action
            cannot be undone"
              >
                <ConfirmDeletePostAction title={title} id={id} />
              </DeleteAlertDialog>
            </DropdownMenuItem>
          </div>
        )}
        <DropdownMenuItem disabled>Report</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default PostActions;
