export type Medication = {
  id: string;
  name: string;
  instructions: string | null;
  reminderTimes: string[]; // "HH:mm", chosen by the patient
  note: string | null;
  createdAtMs: number;
};
