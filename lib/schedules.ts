export type ScheduleStatus = "upcoming" | "recurring" | "seasonal";

export interface ScheduleEvent {
  id: string;
  startDate: string;
  endDate?: string;
  status: ScheduleStatus;
  title: { en: string; am: string };
  description: { en: string; am: string };
  location: { en: string; am: string };
  time?: { en: string; am: string };
}

export const scheduleEvents: ScheduleEvent[] = [
  {
    id: "year-round-training",
    startDate: "2026-01-01",
    status: "recurring",
    title: {
      en: "Year-Round Missionary Training",
      am: "ዓመታዊ የሚስዮናሪ ስልጠና",
    },
    description: {
      en: "Weekly training for missionary students through academic study and R.I.S.E. practical evangelism. Open to all who desire to prepare for a life of service.",
      am: "በአካዳሚክ ጥናት እና በ R.I.S.E. ተግባራዊ ወንጌል ለሚስዮናሪ ተማሪዎች ሳምንታዊ ስልጠና።",
    },
    location: {
      en: "Filwoha SDA Church, Addis Ababa",
      am: "ፍልዎሃ SDA ቤተክርስቲያን፣ አዲስ አበባ",
    },
    time: {
      en: "Every Sunday",
      am: "እያንዳንዱ እሁድ",
    },
  },
  {
    id: "summer-youth-training",
    startDate: "2026-07-01",
    endDate: "2026-08-31",
    status: "seasonal",
    title: {
      en: "Summer Youth Training Program",
      am: "የበጋ የወጣቶች ስልጠና ፕሮግራም",
    },
    description: {
      en: "Intensive summer training for youth — Bible study, R.I.S.E. evangelism, vocational workshops, and community outreach across Addis Ababa.",
      am: "ለወጣቶች集中的 የበጋ ስልጠና — የመጽሐፍ ቅዱስ ጥናት፣ R.I.S.E. ወንጌል፣ የሙያ ወርክሾፖች እና የማህበረሰብ አገልግሎት።",
    },
    location: {
      en: "Filwoha SDA Church, Addis Ababa",
      am: "ፍልዎሃ SDA ቤተክርስቲያን፣ አዲስ አበባ",
    },
    time: {
      en: "July – August 2026",
      am: "ሀምሌ – ነሐሴ 2018",
    },
  },
  {
    id: "health-expo",
    startDate: "2026-09-15",
    endDate: "2026-09-17",
    status: "upcoming",
    title: {
      en: "Community Health Expo",
      am: "የማህበረሰብ የጤና ኤክስፖ",
    },
    description: {
      en: "Free health screenings, lifestyle lectures, cooking demonstrations, and literature distribution. Our health ministry team will offer individual consultations.",
      am: "ነፃ የጤና ምርመራ፣ የሕይወት ዘይቤ ንግግሮች፣ የምግብ ማብሰል ማሳያዎች እና የሥነ-ጽሁፍ ስርጭት።",
    },
    location: {
      en: "Addis Ababa (venue TBA)",
      am: "አዲስ አበባ (ቦታ በቅርቡ ይገለጻል)",
    },
    time: {
      en: "September 15–17, 2026",
      am: "መስከረም 15–17፣ 2018",
    },
  },
  {
    id: "community-market",
    startDate: "2026-06-01",
    status: "recurring",
    title: {
      en: "Community Harvest Market",
      am: "የማህበረሰብ የመከር ገበያ",
    },
    description: {
      en: "Sunday market at harvest time — fresh farm products from our agriculture program, supporting self-supporting ministry and serving the local community.",
      am: "በመከር ጊዜ የእሁድ ገበያ — ከግብርና ፕሮግራማችን fresh farm products፣ ራስን የሚደግፍ አገልግሎት።",
    },
    location: {
      en: "Parousia Mission Farm, Rural District",
      am: "ፓሮዥያ ሚሽን ፋርም፣ ገጠር ወረዳ",
    },
    time: {
      en: "Every 4 months at harvest",
      am: "በየ 4 ወሩ በመከር ጊዜ",
    },
  },
];

export function getUpcomingSchedules(limit?: number): ScheduleEvent[] {
  const sorted = [...scheduleEvents].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
  return limit ? sorted.slice(0, limit) : sorted;
}
