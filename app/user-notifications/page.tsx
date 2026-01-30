"use client";

import { useEffect, useState } from "react";

interface Notification {
  id: string;
  title: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function UserNotificationsPage() {
  const userId = "student1";

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connectionStatus, setConnectionStatus] = useState("");

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/notifications/logs?userId=${userId}`);
      
      if (!res.ok) {
        throw new Error(`API returned ${res.status}`);
      }
      
      const data = await res.json();
      console.log("API Response:", data);

      if (Array.isArray(data)) {
        setNotifications(data);
        setConnectionStatus(`✓ Connected - ${data.length} notifications`);
      } else {
        console.error("Invalid response format:", data);
        setNotifications([]);
        setError("Invalid response from server");
      }
    } catch (err: any) {
      setError(`Failed to fetch: ${err.message}`);
      setNotifications([]);
      setConnectionStatus("✗ Connection failed");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const markDelivered = async (id: string) => {
    try {
      await fetch("/api/notifications/delivered", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
    } catch (err) {
      console.error("Failed to mark as delivered:", err);
    }
  };

  const markRead = async (id: string) => {
    try {
      await fetch(`/api/notifications/read/${id}`, {
        method: "PUT",
      });
      fetchNotifications();
    } catch (err) {
      console.error("Failed to mark as read:", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    notifications.forEach((n) => {
      if (n.status === "sent") {
        markDelivered(n.id);
      }
    });
  }, [notifications]);

  if (loading) return <p className="p-6">Loading notifications...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Notifications</h1>

      {/* Connection Status */}
      {connectionStatus && (
        <div className={`mb-4 p-3 rounded font-semibold ${connectionStatus.includes("✓") ? "bg-green-200 text-green-900" : "bg-red-200 text-red-900"}`}>
          {connectionStatus}
        </div>
      )}

      {error && <p className="text-red-500">{error}</p>}

      {notifications.length === 0 && <p>No notifications yet.</p>}

      <ul className="space-y-4">
        {notifications.map((n) => (
          <li
            key={n.id}
            className="border p-4 rounded cursor-pointer hover:bg-gray-100"
            onClick={() => markRead(n.id)}
          >
            <h2 className="font-semibold">{n.title}</h2>
            <p>{n.message}</p>
            <p className="text-sm text-gray-800">Status: {n.status}</p>
            <p className="text-xs text-gray-400">
              {new Date(n.createdAt).toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}