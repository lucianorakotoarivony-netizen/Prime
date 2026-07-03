export const PATH = {
  auth: "auth",
  login: "login",
  register: "register",
  dashboard : "dashboard",
  contracts: "contract",
  create: "create",
  id: ":id",
  update: "update",
  restore: "restore",
  clientrevenues:"clientrevenue",
  primes: "prime",
  hardDelete: "hardDelete",
  prime: (id: string | number): `prime/${string | number}` => `prime/${id}` as const,
  contract: (id: string | number): `contract/${string | number}`=> `contract/${id}` as const,
  clientrevenue: (id: string | number): `clientrevenue/${string | number}` => `clientrevenue/${id}` as const
} as const

