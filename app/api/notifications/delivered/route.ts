import { db } from "@/lib/firebase";
import { doc, updateDoc, getDoc, Timestamp } from "firebase/firestore";

export async function POST(req: Request) {
  try {
    const { id } = await req.json();

    if (!id) {
      return new Response(JSON.stringify({ error: "Missing id" }), { status: 400 });
    }

    const docRef = doc(db, "notifications", id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return new Response(
        JSON.stringify({ error: "Notification not found" }),
        { status: 404 }
      );
    }

    await updateDoc(docRef, {
      status: "delivered",
      deliveredAt: Timestamp.now(),
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to mark delivered" }),
      { status: 500 }
    );
  }
}
