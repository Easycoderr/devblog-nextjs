import { Prisma } from "@prisma/client";
import Comment from "./Comment";
import type { PostData } from "@/types/postTypes";

export type CommentData = Prisma.CommentGetPayload<{
  include: {
    user: true;
  };
}> & { replies: CommentData[] };

type CommentListProps = {
  comments: CommentData[];
  authorId: string;
  postId: string;
  userId?: string;
};
function CommentList({ comments, authorId, postId, userId }: CommentListProps) {
  return comments.map((comment) => (
    <Comment
      key={comment.id}
      postId={postId}
      authorId={authorId}
      userId={userId}
      comment={comment}
    />
  ));
}

export default CommentList;
