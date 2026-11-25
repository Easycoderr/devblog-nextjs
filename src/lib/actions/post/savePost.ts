"use server";
import { auth } from "@/auth";
import getCurrentUser from "@/lib/getUser";
import { prisma } from "@/lib/prisma";

type SavePostResponse =
  | { error: boolean; isSaved: boolean }
  | { error: boolean; message: string; isSaved: boolean };

export async function savePost(postId: string): Promise<SavePostResponse> {
  const session = await auth();
  const userId = session?.user.id;
  if (!userId) throw new Error("Unauthorized");
  try {
    const existing = await prisma.savedPost.findUnique({
      where: { userId_postId: { userId, postId } },
    });
    const isSaved = !existing;
    if (existing) {
      await prisma.savedPost.delete({
        where: { userId_postId: { userId, postId } },
      });
    } else {
      await prisma.savedPost.create({
        data: {
          userId,
          postId,
        },
      });
    }

    return {
      isSaved,
      error: false,
    };
  } catch (error) {
    console.error("Save post record failed:", error);
    return { isSaved: false, error: true, message: "Save post record failed" };
  }
}
