import { auth } from "@/lib/auth/server";
export default auth.middleware({ loginUrl: "/auth/sign-in" });
export const config = { matcher: ["/dashboard/:path*", "/study-plan/:path*", "/onboarding/:path*", "/profile/:path*", "/admin/:path*"] };
