export interface StaffMember {
  id: string;
  name: string;
  role: { en: string; am: string };
  bio: { en: string; am: string };
}

export const staffMembers: StaffMember[] = [
  {
    id: "director",
    name: "Mission Director",
    role: {
      en: "Director",
      am: "ዳይሬክተር",
    },
    bio: {
      en: "Leads the overall vision and direction of Parousia Mission, coordinating all four ministry areas and community partnerships across Ethiopia.",
      am: "የፓሮዥያ ሚሽን አጠቃላይ ራዕይ እና አቅጣጫ ይመራል፣ አራቱንም የአገልግሎት ዘርፎች እና የማህበረሰብ አጋርነቶችን በኢትዮጵያ ውስጥ ያስተባብራል።",
    },
  },
  {
    id: "health-lead",
    name: "Health Ministry Lead",
    role: {
      en: "Health Ministry Coordinator",
      am: "የጤና አገልግሎት Coordinator",
    },
    bio: {
      en: "Oversees natural treatment programs, health expos, consultations, and lifestyle education — guiding guests through individualized wellness plans.",
      am: "የተፈጥሮ ሕክምና ፕሮግራሞችን፣ የጤና ኤክስፖዎችን፣ ምክክሮችን እና የሕይወት ዘይቤ ትምህርትን ይመራል።",
    },
  },
  {
    id: "training-lead",
    name: "Training Ministry Lead",
    role: {
      en: "Training & R.I.S.E. Coordinator",
      am: "የስልጠና እና R.I.S.E. Coordinator",
    },
    bio: {
      en: "Directs year-round and summer training programs at Filwoha SDA Church, equipping missionaries through academic and practical evangelism.",
      am: "በፍልዎሃ SDA ቤተክርስቲያን ዓመታዊ እና የበጋ ስልጠና ፕሮግራሞችን ይመራል።",
    },
  },
  {
    id: "agriculture-lead",
    name: "Agriculture Ministry Lead",
    role: {
      en: "Agriculture & Work-Study Coordinator",
      am: "የግብርና እና የስራ-ትምህርት Coordinator",
    },
    bio: {
      en: "Manages the farm, work-study program, and community harvest markets — teaching self-supporting principles through honest labor.",
      am: "ፋርምን፣ የስራ-ትምህርት ፕሮግራሙን እና የማህበረሰብ ገበያዎችን ይመራል።",
    },
  },
  {
    id: "media-lead",
    name: "Media Ministry Lead",
    role: {
      en: "Media & Evangelism Coordinator",
      am: "የሚዲያ እና ወንጌል Coordinator",
    },
    bio: {
      en: "Leads Christian media production, literature evangelism, and outreach proclaiming the three angels' messages and the health message.",
      am: "ክርስትያናዊ ሚዲያ ምርት፣ የሥነ-ጽሁፍ ወንጌል እና ወደ ውጭ አገልግሎትን ይመራል።",
    },
  },
];
