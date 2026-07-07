import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const config = {
  matcher: "/admin/:path*",
};

const REALM = "beoriji-market-admin";

function unauthorized() {
  return new Response("인증이 필요합니다.", {
    status: 401,
    headers: {
      "WWW-Authenticate": `Basic realm="${REALM}"`,
    },
  });
}

export function proxy(request: NextRequest) {
  const expectedPassword = process.env.ADMIN_PASSWORD;

  // 배포 환경에 ADMIN_PASSWORD가 설정돼 있지 않으면 관리자 화면을 완전히 차단한다.
  // (실수로 비밀번호 없이 배포해서 /admin이 열려버리는 사고를 막기 위함)
  if (!expectedPassword) {
    return new Response(
      "관리자 화면이 아직 설정되지 않았어요. ADMIN_PASSWORD 환경변수를 설정해주세요.",
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Basic ")) {
    return unauthorized();
  }

  const decoded = Buffer.from(authHeader.slice("Basic ".length), "base64").toString("utf-8");
  const separatorIndex = decoded.indexOf(":");
  const password = separatorIndex === -1 ? decoded : decoded.slice(separatorIndex + 1);

  if (password !== expectedPassword) {
    return unauthorized();
  }

  return NextResponse.next();
}
