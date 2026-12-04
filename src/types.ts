export type PersonType = "trabajador" | "adulto" | "nino";

export interface Person {
  uid: string;
  type: PersonType;
  name: string;
  /** Plato elegido (id del menú). */
  dishId: string | null;
  /** Si comparte una picada: uid de la persona que la pidió. */
  shareWith: string | null;
  drinkId: string | null;
}

export const TYPE_LABEL: Record<PersonType, string> = {
  trabajador: "Trabajador",
  adulto: "Acompañante adulto",
  nino: "Niño",
};
