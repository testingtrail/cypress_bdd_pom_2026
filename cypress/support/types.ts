export interface User {
  username: string;
  password: string;
}

// Shape of cypress/fixtures/users.json: user key → credentials
// Record is a built in Typescript utility type, it describes
// an object where: every key has type K, every value has type V.
// So Record<string, User> means "an object where every key
// is a string and every value is a User".
// In users.json, the keys are the user names:

export type Users = Record<string, User>;

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}
