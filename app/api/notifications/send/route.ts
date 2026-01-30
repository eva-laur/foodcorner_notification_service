import { db } from "@/lib/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

export async function POST(req: Request) {
  try {
    const { title, message, targetUserId } = await req.json();

    if (!title || !message || !targetUserId) {
      return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
    }

    const docRef = await addDoc(collection(db, "notifications"), {
      title,
      message,
      targetUserId,
      status: "sent",
      createdAt: Timestamp.now(),
    });

    return new Response(
      JSON.stringify({ success: true, id: docRef.id }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to send notification" }),
      { status: 500 }
    );
  }
}
