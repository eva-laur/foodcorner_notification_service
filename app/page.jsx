"use client";

import { useState, useEffect } from "react";
import { UtensilsCrossed } from "lucide-react";
import NotificationPanel from "@/components/NotificationPanel";
import NotificationBell from "@/components/NotificationBell";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function HomePage() {
  const [role, setRole] = useState("student");
  const [userId, setUserId] = useState("student1");
  const [connectionStatus, setConnectionStatus] = useState("testing...");

  // Test Firestore connection on component mount
  useEffect(() => {
    const testConnection = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "notifications"));
        setConnectionStatus(`✓ Connected! (${querySnapshot.size} notifications)`);
        console.log("✓ Connected to Firestore!", querySnapshot.size, "notifications found");
      } catch (error) {
        setConnectionStatus(`✗ Connection failed: ${error.message}`);
        console.error("✗ Connection failed:", error.message);
      }
    };

    testConnection();
  }, []);

  const sendNotification = async (targetUser) => {
    await fetch("/api/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: targetUser,
        title: "New Order Update",
        message: `Hello ${targetUser}, your order status changed!`,
        type: "order",
      }),
    });

    alert("Notification sent!");
  };

  return (
    <div className="min-h-screen bg-orange-900 p-6">
      <h1 className="text-2xl font-bold mb-4"> FoodCorner Notification Test</h1>

      {/* Firestore Connection Status */}
      <div className={`mb-4 p-3 rounded font-semibold ${connectionStatus.includes("✓") ? "bg-green-200 text-green-900" : "bg-red-200 text-red-900"}`}>
        Firestore Status: {connectionStatus}
      </div>

      {/* Role Selector */}
      <div className="mb-4">
        <label className="mr-2 font-semibold">Select Role:</label>
        <select
          className="border p-2 rounded bg-amber-100 text-amber-950"
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setUserId(e.target.value + "1");
          }}
        >
          <option value="student">Student</option>
          <option value="teacher">Student</option>
          <option value="vendor">Food Vendor</option>
        </select>
      </div>

      {/* Current User */}
      <p className="mb-4">
        Logged in as: <b>{userId}</b>
      </p>

      {/* Notification Components */}
      <NotificationBell userId={userId} />
      <NotificationPanel />

      {/* Send Test Notification */}
      <div className="mt-6 p-4 bg-amber-150 rounded">
        <h2 className="font-bold mb-2">Send Test Notification</h2>
        <button
          onClick={() => sendNotification()}
          className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
        >
          Send to {userId}
        </button>
      </div>
    </div>
  );
}