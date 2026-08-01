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

export const weeks = [
  {
    id: 1,
    title: "Week 1-4",
    description:
      "Advanced story telling techniques for writers: Personas, Characters & Plots",
    lessons: [
      {
        id: 1,
        title: "Introduction",
        locked: true,
      },
      {
        id: 2,
        title: "Course Overview",
        locked: true,
      },
      {
        id: 3,
        title: "Course Exercise / Reference Files",
        questions: 1,
        duration: "10 MINUTES",
      },
      {
        id: 4,
        title: "Code Editor Installation (Optional if you have one)",
        locked: true,
      },
      {
        id: 5,
        title: "Embedding PHP in HTML",
        locked: true,
      },
    ],
  },
  {
    id: 2,
    title: "Week 5-8",
    description:
      "Advanced story telling techniques for writers: Personas, Characters & Plots",
    lessons: [
      {
        id: 1,
        title: "Defining Functions",
        locked: true,
      },
      {
        id: 2,
        title: "Function Parameters",
        locked: true,
      },
      {
        id: 3,
        title: "Return Values From Functions",
        questions: 2,
        duration: "15 MINUTES",
      },
      {
        id: 4,
        title: "Global Variable and Scope",
        locked: true,
      },
      {
        id: 5,
        title: "Newer Way of Creating a Constant",
        locked: true,
      },
      {
        id: 6,
        title: "Constants",
        locked: true,
      },
    ],
  },
  {
    id: 3,
    title: "Week 9-12", 
    description:
      "Advanced story telling techniques for writers: Personas, Characters & Plots",
    lessons: [
      {
        id: 1,
        title: "Defining Functions",
        locked: true,
      },
      {
        id: 2,
        title: "Function Parameters",
        locked: true,
      },
      {
        id: 3,
        title: "Return Values From Functions",
        questions: 2,
        duration: "15 MINUTES",
      },
      {
        id: 4,
        title: "Global Variable and Scope",
        locked: true,
      },
      {
        id: 5,
        title: "Newer Way of Creating a Constant",
        locked: true,
      },
      {
        id: 6,
        title: "Constants",
        locked: true,
      },
    ],
  },
];