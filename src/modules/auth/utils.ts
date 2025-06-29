import { cookies as getCookies } from "next/headers";

export const setAuthCookie = async ({
  prefix,
  value,
}: {
  prefix: string;
  value: string;
}) => {
  const cookies = await getCookies();

  cookies.set(`${prefix}-token`, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 15, // 15 days
    path: "/",
    // TODO: Ensure cross-domain is allowed
    // sameSite: "none",
    // domain: ""
  });
};
