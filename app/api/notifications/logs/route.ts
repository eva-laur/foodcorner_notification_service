import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    // Get ALL notifications
    const snapshot = await getDocs(collection(db, "notifications"));

    let notifications = snapshot.docs.map((doc) => {
      const data = doc.data();
      
      // Handle createdAt safely - it might be a timestamp or string or missing
      let createdAt = new Date().toISOString();
      if (data.createdAt) {
        if (typeof data.createdAt === 'string') {
          createdAt = data.createdAt;
        } else if (data.createdAt.toDate) {
          try {
            createdAt = data.createdAt.toDate().toISOString();
          } catch (e) {
            console.warn('Could not convert createdAt:', data.createdAt);
          }
        }
      }

      return {
        id: doc.id,
        title: data.title || "",
        message: data.message || "",
        status: data.status || "UNREAD",
        createdAt: createdAt,
        ...data,
      };
    });

    console.log(`Total notifications in DB: ${notifications.length}`);
    console.log("All notifications:", notifications);

    // Show notifications that match user ID or have no user restrictions
    if (userId) {
      notifications = notifications.filter((n: any) => 
        n.targetUserId === userId || 
        n.userId === userId ||
        (!n.targetUserId && !n.userId)
      );
      console.log(`After filtering for ${userId}: ${notifications.length}`);
    }

    // Sort by createdAt descending
    notifications.sort((a: any, b: any) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return dateB - dateA;
    });

    return new Response(JSON.stringify(notifications), { status: 200 });
  } catch (error: any) {
    console.error("Error fetching logs:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch logs", details: error.message }),
      { status: 500 }
    );
  }
}