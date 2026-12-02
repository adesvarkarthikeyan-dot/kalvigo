import { db } from './index.ts';
import { notes } from './schema.ts';
import { eq, and, desc } from 'drizzle-orm';

export async function getUserNotes(userUid: string) {
  try {
    return await db.select()
      .from(notes)
      .where(eq(notes.userUid, userUid))
      .orderBy(desc(notes.pinned), desc(notes.updatedAt));
  } catch (error) {
    console.error("Database fetch notes failed:", error);
    throw new Error("Database query failed while fetching user notes.", { cause: error });
  }
}

export async function createNote(data: { userUid: string; title: string; content: string; summary?: string; category?: string; pinned?: boolean }) {
  try {
    const result = await db.insert(notes)
      .values({
        userUid: data.userUid,
        title: data.title,
        content: data.content,
        summary: data.summary || null,
        category: data.category || 'General',
        pinned: data.pinned || false,
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error("Database note creation failed:", error);
    throw new Error("Database operation failed while creating note.", { cause: error });
  }
}

export async function updateNote(id: number, userUid: string, data: Partial<{ title: string; content: string; summary: string; category: string; pinned: boolean }>) {
  try {
    const result = await db.update(notes)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(and(eq(notes.id, id), eq(notes.userUid, userUid)))
      .returning();
    return result[0];
  } catch (error) {
    console.error("Database note update failed:", error);
    throw new Error("Database operation failed while updating note.", { cause: error });
  }
}

export async function deleteNote(id: number, userUid: string) {
  try {
    const result = await db.delete(notes)
      .where(and(eq(notes.id, id), eq(notes.userUid, userUid)))
      .returning();
    return result[0];
  } catch (error) {
    console.error("Database note deletion failed:", error);
    throw new Error("Database operation failed while deleting note.", { cause: error });
  }
}
