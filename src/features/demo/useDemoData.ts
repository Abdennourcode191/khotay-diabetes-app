import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  writeBatch,
  deleteDoc,
} from "firebase/firestore";
import { auth, db } from "../../lib/firebase";
import { formatRange, todayKey } from "../../utils/date";

const SAMPLE_COLLECTIONS = [
  "glucoseRecords",
  "medicationLogs",
  "activityLogs",
  "habitLogs",
  "dailyNotes",
  "notifications",
  "medications",
  "reminders",
] as const;

const pad = (value: number) => String(value).padStart(2, "0");

function atDate(base: Date, daysAgo: number, hour: number, minute = 0) {
  const date = new Date(base);
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hour, minute, 0, 0);
  return date;
}

async function commitSets(
  uid: string,
  writes: { collectionName: string; id: string; data: Record<string, unknown> }[]
) {
  for (let start = 0; start < writes.length; start += 400) {
    const batch = writeBatch(db);
    for (const item of writes.slice(start, start + 400)) {
      batch.set(
        doc(db, "users", uid, item.collectionName, item.id),
        item.data,
        { merge: false }
      );
    }
    await batch.commit();
  }
}

export async function seedDemoData() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");

  const profileRef = doc(db, "users", uid);
  const profileSnap = await getDoc(profileRef);
  const profile = profileSnap.exists() ? profileSnap.data() : {};
  const profileUpdates: Record<string, unknown> = {};

  if (!profile.fullName) profileUpdates.fullName = "سارة محمد";
  if (!profile.age) profileUpdates.age = 34;
  if (!profile.diabetesProfile) {
    profileUpdates.diabetesProfile = {
      type: "type2",
      diagnosisTimeframe: "1-5-years",
      diagnosisYear: new Date().getFullYear() - 3,
    };
  }
  if (!profile.onboardingStep) profileUpdates.onboardingStep = "done";
  if (!profile.planStatus) profileUpdates.planStatus = "done";
  if (!profile.followUpPreferences) {
    profileUpdates.followUpPreferences = {
      glucose: true,
      medication: true,
      activity: true,
      habits: true,
      notes: true,
    };
  }
  if (!profile.reminderPreference) {
    profileUpdates.reminderPreference = { enabled: true, time: "20:00" };
  }
  if (!profile.notificationPreferences) {
    profileUpdates.notificationPreferences = {
      medication: true,
      glucose: true,
      activity: true,
    };
  }
  if (Object.keys(profileUpdates).length > 0) {
    await setDoc(profileRef, profileUpdates, { merge: true });
  }

  const activeMedications = await getDocs(
    query(collection(db, "users", uid, "medications"), where("active", "==", true))
  );
  let medicationId = "sample_evening-medication";
  if (!activeMedications.docs.length) {
    await setDoc(doc(db, "users", uid, "medications", medicationId), {
      name: "دوائي المسائي",
      instructions: "اتبع تعليمات وصفتي.",
      reminderTimes: ["20:00"],
      note: "دواء تجريبي للتجربة",
      active: true,
      isSample: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    const realMedication = activeMedications.docs.find((item) => item.data().isSample !== true);
    medicationId = realMedication?.id ?? activeMedications.docs[0].id;
  }

  const remindersSnap = await getDocs(collection(db, "users", uid, "reminders"));
  const reminderIds = new Set(remindersSnap.docs.map((item) => item.id));
  const writes: { collectionName: string; id: string; data: Record<string, unknown> }[] = [];
  if (!reminderIds.has("sample_glucose-reminder")) {
    writes.push({
      collectionName: "reminders",
      id: "sample_glucose-reminder",
      data: {
        category: "glucose",
        time: "19:45",
        enabled: true,
        source: "demo",
        isSample: true,
        createdAt: serverTimestamp(),
      },
    });
  }
  if (!reminderIds.has("sample_activity-reminder")) {
    writes.push({
      collectionName: "reminders",
      id: "sample_activity-reminder",
      data: {
        category: "activity",
        time: "18:00",
        enabled: true,
        source: "demo",
        isSample: true,
        createdAt: serverTimestamp(),
      },
    });
  }

  const planRef = doc(db, "users", uid, "plan", "current");
  const planSnap = await getDoc(planRef);
  if (!planSnap.exists()) {
    const appointment = atDate(new Date(), -14, 12, 0);
    await setDoc(
      planRef,
      {
        doctorInstructions: "تابع القياسات بانتظام وسجّل ما يناسب يومك.",
        appointmentDate: `${appointment.getFullYear()}-${pad(appointment.getMonth() + 1)}-${pad(appointment.getDate())}`,
        personalNotes: "خطة تجريبية للعرض",
        isSample: true,
        updatedAt: serverTimestamp(),
      },
      { merge: false }
    );
  }

  const now = new Date();
  for (let daysAgo = 28; daysAgo >= 1; daysAgo -= 1) {
    const slots = [
      { hour: 7, context: "قبل الفطور" },
      { hour: 14, context: "بعد الغداء بساعتين" },
      { hour: 21, minute: 30, context: "قبل النوم" },
    ];
    const readingCount = daysAgo % 5 === 0 ? 2 : 3;
    for (let index = 0; index < readingCount; index += 1) {
      const slot = slots[index];
      const measuredAt = atDate(now, daysAgo, slot.hour, slot.minute);
      const value = 95 + ((daysAgo * 13 + index * 19) % 81);
      writes.push({
        collectionName: "glucoseRecords",
        id: `sample_glucose-${todayKey(measuredAt)}-${index + 1}`,
        data: {
          value,
          unit: "mg/dL",
          measuredAt: Timestamp.fromDate(measuredAt),
          date: todayKey(measuredAt),
          context: index === 1 ? slot.context : null,
          createdAt: Timestamp.fromDate(measuredAt),
          isSample: true,
        },
      });
    }

    const statusRoll = daysAgo % 10;
    if (statusRoll !== 0) {
      const status = statusRoll <= 7 ? "taken" : statusRoll === 8 ? "skipped" : "postponed";
      writes.push({
        collectionName: "medicationLogs",
        id: `sample_medication-${todayKey(atDate(now, daysAgo, 20))}`,
        data: {
          medicationId,
          medicationName: "دوائي المسائي",
          date: todayKey(atDate(now, daysAgo, 20)),
          status,
          note: status === "skipped" ? "تم التأجيل بملحوظة خفيفة" : null,
          postponedUntil: status === "postponed" ? "22:00" : null,
          createdAt: Timestamp.fromDate(atDate(now, daysAgo, 20)),
          isSample: true,
        },
      });
    }

    if (daysAgo % 7 < 5) {
      const date = atDate(now, daysAgo, 17);
      writes.push({
        collectionName: "activityLogs",
        id: `sample_activity-${todayKey(date)}`,
        data: {
          date: todayKey(date),
          minutes: 15 + ((daysAgo * 7) % 31),
          details: "مشي في الحي",
          updatedAt: Timestamp.fromDate(date),
          isSample: true,
        },
      });
      if (daysAgo % 2 === 0) {
        writes.push({
          collectionName: "habitLogs",
          id: `sample_habit-${todayKey(date)}`,
          data: {
            date: todayKey(date),
            details: "استراحة هادئة",
            updatedAt: Timestamp.fromDate(date),
            isSample: true,
          },
        });
      }
    }

    if ([3, 6, 9, 12, 16, 20, 24, 27].includes(daysAgo)) {
      const date = atDate(now, daysAgo, 21);
      const tags = ["sleep", "meals", "activity", "other"];
      writes.push({
        collectionName: "dailyNotes",
        id: `sample_note-${todayKey(date)}`,
        data: {
          date: todayKey(date),
          text: "يوم مختلف قليلًا؛ كنت أحاول الحفاظ على روتين متوازن.",
          tag: tags[daysAgo % tags.length],
          updatedAt: Timestamp.fromDate(date),
          isSample: true,
        },
      });
    }
  }

  for (let daysAgo = 3; daysAgo >= 1; daysAgo -= 1) {
    const date = atDate(now, daysAgo, 19, 30);
    const types = ["medication", "glucose", "activity"] as const;
    for (let index = 0; index < 2; index += 1) {
      const type = types[(daysAgo + index) % types.length];
      const stamp = `${todayKey(date)}_${pad(date.getHours())}${pad(date.getMinutes() + index)}`;
      writes.push({
        collectionName: "notifications",
        id: `sample_${type}-${stamp}`,
        data: {
          type,
          refId: type === "medication" ? medicationId : null,
          label: type === "medication" ? "دوائي المسائي" : null,
          at: Timestamp.fromDate(atDate(date, 0, date.getHours(), date.getMinutes() + index)),
          summary: null,
          readAt: index === 0 ? Timestamp.fromDate(date) : null,
          createdAt: Timestamp.fromDate(date),
          isSample: true,
        },
      });
    }
  }

  const sunday = atDate(now, 0, 21, 0);
  while (sunday.getDay() !== 0) sunday.setDate(sunday.getDate() - 1);
  if (sunday > now) sunday.setDate(sunday.getDate() - 7);
  const weekStart = atDate(sunday, 6, 0, 0);
  await setDoc(
    doc(db, "users", uid, "notifications", `sample_weekly-summary-${todayKey(sunday)}-2100`),
    {
      type: "weekly-summary",
      refId: null,
      label: null,
      at: Timestamp.fromDate(sunday),
      summary: {
        rangeText: formatRange(weekStart, sunday),
        text: "قراءات للسكر بمتوسط 131 mg/dL، و95 دقيقة نشاط مسجّلة.",
      },
      readAt: null,
      createdAt: Timestamp.fromDate(sunday),
      isSample: true,
    },
    { merge: false }
  );

  await commitSets(uid, writes);

  const todaySlots = [
    { hour: 7, minute: 5, value: 118, context: "قبل الفطور" },
    { hour: 14, minute: 20, value: 142, context: "بعد الغداء بساعتين" },
  ];
  for (let index = 0; index < todaySlots.length; index += 1) {
    const slot = todaySlots[index];
    const measuredAt = atDate(now, 0, slot.hour, slot.minute);
    await setDoc(
      doc(db, "users", uid, "glucoseRecords", `sample_glucose-${todayKey(measuredAt)}-${index + 1}`),
      {
        value: slot.value,
        unit: "mg/dL",
        measuredAt: Timestamp.fromDate(measuredAt),
        date: todayKey(measuredAt),
        context: slot.context,
        createdAt: Timestamp.fromDate(measuredAt),
        isSample: true,
      },
      { merge: false }
    );
  }

  await setDoc(
    doc(db, "users", uid, "medicationLogs", `sample_medication-${todayKey(now)}-20`),
    {
      medicationId,
      medicationName: "دوائي المسائي",
      date: todayKey(now),
      status: "taken",
      note: null,
      postponedUntil: null,
      createdAt: Timestamp.fromDate(atDate(now, 0, 20, 0)),
      isSample: true,
    },
    { merge: false }
  );

  const today = new Date();
  const todayActivity = atDate(today, 0, 17);
  await setDoc(
    doc(db, "users", uid, "activityLogs", todayKey(today)),
    {
      date: todayKey(today),
      minutes: 25,
      details: "مشي في الحي",
      updatedAt: Timestamp.fromDate(todayActivity),
      isSample: true,
    },
    { merge: false }
  );
  await setDoc(
    doc(db, "users", uid, "habitLogs", todayKey(today)),
    {
      date: todayKey(today),
      details: "استراحة هادئة",
      updatedAt: Timestamp.fromDate(todayActivity),
      isSample: true,
    },
    { merge: false }
  );

  await AsyncStorage.setItem(`notif.lastCheck.${uid}`, now.toISOString());
}

export async function removeDemoData() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");

  for (const collectionName of SAMPLE_COLLECTIONS) {
    const snapshot = await getDocs(
      query(collection(db, "users", uid, collectionName), where("isSample", "==", true))
    );
    for (let start = 0; start < snapshot.docs.length; start += 400) {
      const batch = writeBatch(db);
      for (const item of snapshot.docs.slice(start, start + 400)) {
        batch.delete(item.ref);
      }
      await batch.commit();
    }

    const idPrefixSnapshot = await getDocs(collection(db, "users", uid, collectionName));
    for (let start = 0; start < idPrefixSnapshot.docs.length; start += 400) {
      const batch = writeBatch(db);
      for (const item of idPrefixSnapshot.docs.slice(start, start + 400)) {
        if (item.id.startsWith("sample_")) batch.delete(item.ref);
      }
      await batch.commit();
    }
  }

  const planRef = doc(db, "users", uid, "plan", "current");
  const planSnap = await getDoc(planRef);
  if (planSnap.exists() && planSnap.data().isSample === true) {
    await deleteDoc(planRef);
  }
}
