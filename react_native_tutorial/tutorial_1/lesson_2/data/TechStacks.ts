import { ImageSourcePropType } from "react-native";
import { STACK_LOGOS } from "@/constants/images";

interface TechStacks {
  name: string;
  founder: string;
  use: string[];
  logo: ImageSourcePropType | undefined;
  yearInvented: string;
  cardBackground: string;
}

const stacks: TechStacks[] = [
  {
    name: "JavaScript",
    founder: "Brendan Eich",
    use: ["Web Development", "APIs", "Mobile Apps"],
    logo: STACK_LOGOS.javascript,
    yearInvented: "1995",
    cardBackground: "bg-gradient-to-br from-yellow-400 to-yellow-600",
  },
  {
    name: "Python",
    founder: "Guido van Rossum",
    use: ["AI/ML", "Data Science", "Backend"],
    logo: STACK_LOGOS.python,
    yearInvented: "1991",
    cardBackground: "bg-gradient-to-br from-blue-500 to-blue-700",
  },
  {
    name: "PostgreSQL",
    founder: "Michael Stonebraker",
    use: ["Database", "Data Storage", "Analytics"],
    logo: STACK_LOGOS.postgresql,
    yearInvented: "1986",
    cardBackground: "bg-gradient-to-br from-indigo-500 to-indigo-700",
  },
  {
    name: "C# (C Sharp)",
    founder: "Anders Hejlsberg (Microsoft)",
    use: ["Game Dev", "Enterprise", "Desktop Apps"],
    logo: STACK_LOGOS.csharp,
    yearInvented: "2000",
    cardBackground: "bg-gradient-to-br from-purple-600 to-purple-800",
  },
  {
    name: "Go",
    founder: "Robert Griesemer, Rob Pike, Ken Thompson",
    use: ["Cloud Services", "Microservices", "CLI Tools"],
    logo: STACK_LOGOS.golang,
    yearInvented: "2009",
    cardBackground: "bg-gradient-to-br from-cyan-500 to-cyan-700",
  },
  {
    name: "MySQL",
    founder: "Michael Widenius, David Axmark",
    use: ["Database", "Web Apps", "Data Storage"],
    logo: STACK_LOGOS.mysql,
    yearInvented: "1995",
    cardBackground: "bg-gradient-to-br from-orange-500 to-orange-700",
  },
]

export default stacks;