export type MatierePremiere =
  | "farine"
  | "œufs"
  | "sel"
  | "levure"
  | "beurre"
  | "eau"
  | "sucre";

export interface Lot {
  date: string; // Format ISO: YYYY-MM-DD
  matierePremiere: MatierePremiere;
  numeroLot: string;
  quantite?: string; // Optionnel
}

export interface LotFormData {
  matierePremiere: MatierePremiere;
  numeroLot: string;
  quantite?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
