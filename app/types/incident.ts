export type Severity = "Low" | "Medium" | "High" | "Critical";

export type Status = "Created" | "Investigating" | "Resolved" | "Closed";

export type Incident = {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  status: Status;
  createdAt: Date;
};

export type NewIncidentInput = {
  title: string;
  description: string;
  severity: Severity;
};
