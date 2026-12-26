import type { Access, FieldAccess } from "payload";

type Account = { role?: string } | null | undefined;
const isAdmin = (user: unknown) => (user as Account)?.role === "admin";

/** Anyone with a login. The website itself reads content on the server, so nothing here is public. */
export const loggedIn: Access = ({ req }) => Boolean(req.user);
export const adminOnly: Access = ({ req }) => isAdmin(req.user);
export const adminField: FieldAccess = ({ req }) => isAdmin(req.user);
export const adminOrSelf: Access = ({ req }) => (isAdmin(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false);

/** Content: every account can edit it. */
export const content = { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn };
