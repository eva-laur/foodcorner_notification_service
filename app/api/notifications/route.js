import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function POST(req) {
  try {
    const { userId, title, message, type } = await req.json();

    if (!userId || !title || !message) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    await addDoc(collection(db, "notifications"), {
      targetUserId: userId,
      title,
      message,
      type: type || "general",
      status: "sent",
      read: false,
      createdAt: serverTimestamp(),
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}