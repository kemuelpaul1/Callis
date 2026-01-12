type Role = {
  id: string;
  name: string;
  description: string;
};

export const ROLES: Role[] = [
  {
    id: "hobbyist",
    name: "Hobbyist",
    description: "I'm just exploring for fun.",
  },
  {
    id: "professional",
    name: "Professional",
    description: "I'm using this to improve my skills.",
  },
  {
    id: "student",
    name: "Student",
    description: "I'm here to learn the basics.",
  },
];
