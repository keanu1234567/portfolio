import {
  SiNextdotjs,
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiThreedotjs,
  SiFirebase,
  SiSupabase,
  SiGithub,
  SiVercel,
  SiCplusplus,
  SiMysql,
} from "react-icons/si";
import { FaHtml5, FaCss3Alt, FaJava, FaDatabase, FaVrCardboard } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
// Add to the original import
import { SiLaravel } from "react-icons/si";
import { SiPython } from "react-icons/si";

// No "color" = uses the text color (shows in both light and dark mode)
export const toolIcons = {
  "Next.js": { Icon: SiNextdotjs },
  React: { Icon: SiReact, color: "#61DAFB" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  HTML5: { Icon: FaHtml5, color: "#E34F26" },
  CSS3: { Icon: FaCss3Alt, color: "#1572B6" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  "Three.js": { Icon: SiThreedotjs },
  "React Three Fiber": { Icon: SiReact, color: "#61DAFB" },
  "React Three Drei": { Icon: SiThreedotjs },
  "PANOLENS.js": { Icon: FaVrCardboard, color: "#8B5CF6" },
  Firebase: { Icon: SiFirebase, color: "#FFCA28" },
  Firestore: { Icon: FaDatabase, color: "#FFA000" },
  Supabase: { Icon: SiSupabase, color: "#3FCF8E" },
  GitHub: { Icon: SiGithub },
  Vercel: { Icon: SiVercel },
  "VS Code": { Icon: VscVscode, color: "#007ACC" },
  "C++": { Icon: SiCplusplus, color: "#00599C" },
  Java: { Icon: FaJava, color: "#E76F00" },
  MySQL: { Icon: SiMysql, color: "#4479A1" },
  Laravel: { Icon: SiLaravel, color: "#FF2D20" },
    Python: { Icon: SiPython, color: "#3776AB" },
};