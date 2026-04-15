import exampleImage from "../../assets/example-img.png";
import type { NewsItem } from "../News/newsTypes";

export const mockNews: NewsItem[] = [
  {
    id: 1,
    title: "Ny butik öppnar i Stockholm",
    content:
      "Vi är glada att meddela att en ny butik öppnar i centrala Stockholm nästa månad. Kom och besök oss! Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dignissim feugiat dui, id placerat erat bibendum non.",
    date: "Tisdag 1 Januari, 2026",
    author: "Anna Svensson",
    department: "MARKNAD",
    isRead: false,
    imageUrl: exampleImage,
  },
  {
    id: 2,
    title: "Intern utbildning nästa vecka",
    content:
      "Nästa vecka hålls en intern utbildning för alla anställda. Mer information skickas via mail. Lorem ipsum dolor sit amet, consectetur adipiscing elit.\n\nDuis dignissim feugiat dui, id placerat erat bibendum non. Phasellus et pretium lectus. Phasellus non lacinia sapien.\n\nInteger ut vulputate velit, quis accumsan enim. Aliquam nec elit elit. Cras aliquam tincidunt lectus, ac congue ex posuere eget.Curabitur sit amet quam leo. Suspendisse diam tellus, tempor et justo luctus, feugiat blandit dolor. Maecenas id cursus augue, sit amet aliquam dui.\n\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dignissim feugiat dui, id placerat erat bibendum non. Phasellus et pretium lectus. Phasellus non lacinia sapien. Integer ut vulputate velit, quis accumsan enim. Aliquam nec elit elit. Cras aliquam tincidunt lectus, ac congue ex posuere eget. Curabitur sit amet quam leo. Suspendisse diam tellus, tempor et justo luctus, feugiat blandit dolor. Maecenas id cursus augue, sit amet aliquam dui. Etiam sit amet orci est. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dignissim feugiat dui, id placerat erat bibendum non. Phasellus et pretium lectus. Phasellus non lacinia sapien. Integer ut vulputate velit, quis accumsan enim. Aliquam nec elit elit. Cras aliquam tincidunt lectus, ac congue ex posuere eget. Curabitur sit amet quam leo. Suspendisse diam tellus, tempor et justo luctus, feugiat blandit dolor. Maecenas id cursus augue, sit amet aliquam dui. Etiam sit amet orci est. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dignissim feugiat dui, id placerat erat bibendum non. Phasellus et pretium lectus. Phasellus non lacinia sapien. Integer ut vulputate velit, quis accumsan enim. Aliquam nec elit elit. Cras aliquam tincidunt lectus, ac congue ex posuere eget. Curabitur sit amet quam leo. Suspendisse diam tellus, tempor et justo luctus, feugiat blandit dolor. Maecenas id cursus augue, sit amet aliquam dui. Etiam sit amet orci est. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dignissim feugiat dui, id placerat erat bibendum non. Phasellus et pretium lectus. Phasellus non lacinia sapien. Integer ut vulputate velit, quis accumsan enim. Aliquam nec elit elit.",
    date: "Onsdag 2 Januari, 2026",
    author: "Johan Karlsson",
    department: "HR",
    isRead: true,
  },
  {
    id: 3,
    title: "Nya rutiner för lagerhantering",
    content:
      "Vi har uppdaterat våra rutiner för lagerhantering. Läs igenom dokumentet noggrant.",
    date: "Torsdag 3 Januari, 2026",
    author: "Lisa Andersson",
    department: "LOGISTIK",
    isRead: false,
  },
];
