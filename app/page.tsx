"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [data, setData] = useState<any>(null);

  const load = async () => {
    const res = await fetch("/api/streak");
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    load();
  }, []);

  const study = async () => {

    const res = await fetch("/api/study", {
      method: "POST"
    });

    const json = await res.json();

    alert(json.message);

    load();
  };

  if (!data) return <p>Loading...</p>;

  return (

    <div className="flex flex-col items-center mt-20 gap-6">

      <h1 className="text-3xl font-bold">
        Daily Learning Tracker
      </h1>

      <div className="bg-white p-6 shadow rounded">

        <p>Current Streak: {data.currentStreak}</p>
        <p>Total Days: {data.totalDays}</p>
        <p>Last Study: {data.lastStudyDate}</p>

      </div>

      <button onClick={study} className="bg-green-500 text-white px-6 py-3 rounded">
        I Studied Today
      </button>

      <a href="/history" className="text-blue-500 underline">
        View History
      </a>

    </div>

  );
}