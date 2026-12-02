export interface User {
  username: string;
  password: string;
}

/** Shape of cypress/fixtures/users.json: user key → credentials */
export type Users = Record<string, User>;

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}
