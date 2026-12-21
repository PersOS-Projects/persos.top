import { getAuth } from "../../../lib/auth/server";

const handler = () => getAuth().handler();
export const GET = (...args) => handler().GET(...args);
export const POST = (...args) => handler().POST(...args);
export const PUT = (...args) => handler().PUT(...args);
export const DELETE = (...args) => handler().DELETE(...args);
export const PATCH = (...args) => handler().PATCH(...args);
