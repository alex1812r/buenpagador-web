export type TBet = {
  id: string;
  user: string;
  game: string;
  amount: number;
  status: "pending" | "won" | "lost";
};

