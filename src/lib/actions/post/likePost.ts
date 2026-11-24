"use server";
import getCurrentUser from "@/lib/getUser";
import { prisma } from "@/lib/prisma";
import createNotification from "../notification/createNotification";
type LikePostResult =
  | {
      success: true;
      isLiked: boolean;
      totalLikes: number;
    }
  | {
      success: false;
      message: string;
    };
export async function likePost(postId: string): Promise<LikePostResult> {
  const currUser = await getCurrentUser();

  if (!currUser) {
    return { success: false, message: "Unauthorized" };
  }
  const userId = currUser.id;
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: {
      likes: { where: { userId }, select: { id: true } },
    },
  });

  if (!post) return { success: false, message: "Post not found!" };

  if (post.likes.length > 0) {
    await prisma.like.delete({
      where: { id: post.likes[0].id },
    });
  } else {
    await prisma.like.create({
      data: { userId, postId },
    });

    try {
      await createNotification("LIKE", post.id);
    } catch (error) {
      console.error("Like notification failed:", error);
    }
  }

  const [userLikeCount, totalLikes] = await Promise.all([
    prisma.like.count({ where: { postId, userId } }),
    prisma.like.count({ where: { postId } }),
  ]);

  return {
    success: true,
    isLiked: userLikeCount > 0,
    totalLikes,
  };
}
