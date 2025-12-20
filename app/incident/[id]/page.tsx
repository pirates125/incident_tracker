import { db } from "@/app/lib/db";
import { redirect } from "next/navigation";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const incident = await db.incident.findUnique({
    where: { id },
  });
  console.log(incident);
  if (!incident) {
    return (
      <main>
        <div>İncident not found.</div>
      </main>
    );
  }

  async function updateHandler(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;

    const status = formData.get("status") as string;

    await db.incident.update({
      where: { id },
      data: { status },
    });

    redirect(`/incident/${id}`);
  }

  return (
    <main className="p-6 space-y-4 ">
      <h1 className="text-2xl font-bold">{incident.title}</h1>

      <div className="text-gray-600">
        Status: <b>{incident.status}</b>
      </div>

      <div className="text-gray-600">
        Severity: <b>{incident.severity}</b>
      </div>

      <div className="">
        <h2 className="text-lg font-semibold text-slate-700 mb-1">
          Description
        </h2>
        <p className="border p-5 rounded border-slate-300">
          {incident.description}
        </p>
      </div>
      <hr className="mt-10" />
      <div>
        <h2 className="text-lg font-semibold mb-1">Change Status</h2>

        <form action={updateHandler} className="space-x-2">
          <input type="hidden" name="id" value={incident.id} />

          <select
            name="status"
            defaultValue={incident.status}
            className="border px-3 py-2 rounded"
          >
            <option value="Created">Created</option>
            <option value="Investigating">Investigating</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>

          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            Update
          </button>
        </form>
      </div>
    </main>
  );
};

export default page;
