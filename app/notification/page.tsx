"use client";
import { useEffect, useState } from "react";

export default function NotificationLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch("/api/notifications/logs")
      .then(res => res.json())
      .then(setLogs);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Notification Logs</h1>

      <table className="border w-full">
        <thead>
          <tr className="border">
            <th>Title</th>
            <th>User</th>
            <th>Sent At</th>
            <th>Delivered At</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((n:any) => (
            <tr key={n.id} className="border">
              <td>{n.title}</td>
              <td>{n.targetUserId}</td>
              <td>{new Date(n.sentAt).toLocaleString()}</td>
              <td>{n.deliveredAt ? new Date(n.deliveredAt).toLocaleString() : "-"}</td>
              <td>{n.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
