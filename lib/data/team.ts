export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
};

export const bureau: TeamMember[] = [
  { name: "Jean Gosselin", role: "Président" },
  { name: "Louis Brocard", role: "Vice-président" },
  { name: "Alain Gourmelon", role: "Trésorier" },
  { name: "Robert Loisel", role: "Secrétaire" },
  { name: "Xavier Foutrel", role: "Secrétaire adjoint" },
  { name: "Philippe Bancel", role: "Communication" },
  { name: "À pourvoir", role: "Trésorier adjoint" },
];
