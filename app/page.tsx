import Link from "next/link";

import { db } from "./lib/db";
const page = async () => {
  const incidents = await db.incident.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="">
      <h1 className="text-2xl text-slate-900 h-16 px-10 items-center flex">
        Incident Dashboard
      </h1>

      <hr className="text-slate-500" />
      <div className="px-10 my-10 items-center flex">
        <button className="text-xl border rounded-md p-2 border-slate-300 cursor-pointer hover:bg-slate-100 transition-colors ">
          <Link href={"/incident/new"}>Create Incident</Link>
        </button>
      </div>

      <div className="space-y-3 px-10 ">
        {incidents.length === 0 && <h2>No incidents yet.</h2>}

        {incidents.map((incident) => (
          <Link
            key={incident.id}
            href={`/incident/${incident.id}`}
            className="block border p-3 rounded hover:bg-gray-50"
          >
            <div className="font-semibold">{incident.title}</div>
            <div className="text-sm text-gray-600">
              Severity: {incident.severity} | Status: {incident.status}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default page;
