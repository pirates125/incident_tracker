"use client";

import { useFormState } from "react-dom";
type ActionState = {
  errors?: string[];
} | null;

type ServerAction = (
  prevState: ActionState,
  formData: FormData
) => Promise<ActionState>;

const CreateIncidentForm = ({ action }: { action: ServerAction }) => {
  const [state, FormData] = useFormState(action, null);
  return (
    <main className="p-6">
      <h1 className="text-2xl text-slate-800 h-12">Create New Incident</h1>
      <hr />

      <form
        action={FormData}
        className="my-12 flex gap-8 flex-col border border-slate-300 rounded-md px-6 py-8"
      >
        {state?.errors && (
          <div className="bg-red-100 border border-red-400 text-red-700 p-3 rounded">
            <ul className="list-disc ml-6">
              {state.errors.map((msg, i) => (
                <li key={i}>{msg}</li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <label className="block mb-2 font-medium">Title</label>
          <input
            name="title"
            type="text"
            placeholder="Something went wrong."
            className="w-full border px-3 py-2 border-slate-400 rounded-md"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Description</label>
          <textarea
            name="description"
            rows={4}
            placeholder="Explain what happened."
            className="w-full border px-3 py-2 border-slate-400 rounded-md"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Severity</label>
          <select
            name="severity"
            className="w-full border rounded-md px-2 py-2"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </div>

        <button
          className="px-4 py-2 border border-slate-400 bg-gray-600 text-white rounded-md cursor-pointer"
          type="submit"
        >
          Create
        </button>
      </form>
    </main>
  );
};

export default CreateIncidentForm;
