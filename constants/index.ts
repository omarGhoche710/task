import {
  List,
  MessageSquare,
  CircleHelp,
  Trophy,
} from "lucide-react";

export const courseActions = [
  {
    id: 1,
    title: "Course Content",
    icon: List,
    type: "navigate",
    path: "/course-details-2",
  },
  {
    id: 2,
    title: "Discussions",
    icon: MessageSquare,
    type: "navigate",
    path: "/course-details-2#discussions",
  },
  {
    id: 3,
    title: "Help",
    icon: CircleHelp,
    type: "popup",
    popup: "help",
  },
  {
    id: 4,
    title: "Achievements",
    icon: Trophy,
    type: "popup",
    popup: "achievements",
  },
];