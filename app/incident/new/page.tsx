import { redirect } from "next/navigation";
import { randomUUID } from "crypto";
import { db } from "@/app/lib/db";
import { newIncidentSchema } from "@/app/types/incidentSchema";
import CreateIncidentForm from "@/components/CreateIncidentForm";

type ActionState = {
  errors?: string[];
} | null;

const page = () => {
  async function handleSubmit(
    prevState: ActionState,
    formData: FormData
  ): Promise<ActionState> {
    "use server";

    const rawData = {
      title: formData.get("title"),
      description: formData.get("description"),
      severity: formData.get("severity"),
    };

    const result = newIncidentSchema.safeParse(rawData);

    if (!result.success) {
      return {
        errors: result.error.issues.map((issue) => issue.message),
      };
    }

    const data = result.data;

    await db.incident.create({
      data: {
        id: randomUUID(),
        title: data.title,
        description: data.description,
        severity: data.severity,
        status: "Created",
      },
    });

    redirect("/");
  }

  return (
    <main className="p-6">
      <CreateIncidentForm action={handleSubmit} />
    </main>
  );
};

export default page;
