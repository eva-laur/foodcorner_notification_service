"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export default function NotificationBell({ userId }) {
  const [count, setCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, "notifications"),
      where("userId", "==", userId),
      where("read", "==", false)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      setCount(snapshot.size);
    });

    return () => unsub();
  }, [userId]);

  const handleClick = () => {
    router.push('/user-notifications');
  };

  return (
    <div className="relative inline-block cursor-pointer" onClick={handleClick}>
      <Bell size={32} />
      {count > 0 && (
        <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs px-2 rounded-full">
          {count}
        </span>
      )}
    </div>
  );
}
