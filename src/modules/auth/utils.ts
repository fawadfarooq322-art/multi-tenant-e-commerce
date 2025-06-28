import "server-only";

import { cookies as getCookies } from "next/headers";

import { AUTH_COOKIE_NAME } from "./constants";

export const setAuthCookie = async (value: string) => {
  const cookies = await getCookies();

  cookies.set(AUTH_COOKIE_NAME, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 15, // 15 days
    path: "/",
    // TODO: Ensure cross-domain is allowed
    // sameSite: "none",
    // domain: ""
  });
};
