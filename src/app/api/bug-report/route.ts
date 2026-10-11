import { NextResponse } from "next/server";

interface BugReportPayload {
  content: string;
  errorMessage?: string;
  errorDigest?: string;
  pageUrl?: string;
  userAgent?: string;
}

export async function POST(request: Request) {
  try {
    const body: BugReportPayload = await request.json();

    const { content, errorMessage, errorDigest, pageUrl, userAgent } = body;

    if (!content || !content.trim()) {
      return NextResponse.json(
        { success: false, message: "버그 제보 내용을 입력해 주세요." },
        { status: 400 }
      );
    }

    const webhookUrl =
      process.env.DISCORD_WEBHOOK_URL ||
      process.env.DISCORD_WEBHOOK ||
      process.env.DISCORD_URL;

    if (!webhookUrl) {
      console.error("[Bug Report] DISCORD_WEBHOOK_URL 환경변수가 설정되지 않았습니다.");
      return NextResponse.json(
        {
          success: false,
          message: "서버에 웹훅 설정이 완료되지 않았습니다. 관리자에게 문의해 주세요.",
        },
        { status: 500 }
      );
    }

    // 디스코드 Embed 필드 구성
    const fields = [];

    // 1. 사용자 상황 설명 (인용 블록 + 하단 여백)
    const quoteContent = content
      .trim()
      .split("\n")
      .map((line) => `> ${line}`)
      .join("\n");

    fields.push({
      name: "📝 사용자 상황 설명",
      value: `${quoteContent}\n\u200b`,
      inline: false,
    });

    // 2. 자동 수집된 시스템 에러 (OZic AI 등에서 에러 발생 시 자동 첨부)
    if (errorMessage) {
      fields.push({
        name: "⚠️ 시스템 에러 로그 (자동 수집)",
        value: `\`\`\`fix\n${errorMessage.slice(0, 950)}\n\`\`\`\n\u200b`,
        inline: false,
      });
    }

    if (errorDigest) {
      fields.push({
        name: "🆔 Error Digest",
        value: `\`${errorDigest}\`\n\u200b`,
        inline: true,
      });
    }

    // 3. 제보 방식 및 발생 위치 (인라인 필드 + 여백)
    fields.push({
      name: "🔒 제보 방식",
      value: `익명 제보 (개인정보 미수집)\n\u200b`,
      inline: true,
    });

    fields.push({
      name: "🌐 발생 위치",
      value: `${pageUrl || "/ozic"}\n\u200b`,
      inline: true,
    });

    // 4. 브라우저 환경 (코드 블록)
    if (userAgent) {
      fields.push({
        name: "💻 브라우저 환경",
        value: `\`\`\`yaml\n${userAgent.slice(0, 500)}\n\`\`\``,
        inline: false,
      });
    }

    const now = new Date();
    const kstDateString = new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(now);
    const unixTimestamp = Math.floor(now.getTime() / 1000);

    const discordPayload = {
      username: "한마음개혁교회 버그 리포트",
      avatar_url: "https://reformedchurch.or.kr/apple-icon.png",
      embeds: [
        {
          title: "🚨 새로운 익명 버그 제보가 접수되었습니다",
          color: 0xe09b55, // 샴페인 골드 / 앰버 계열
          description: `OZic AI 또는 웹사이트 이용 중 사용자가 익명으로 전달한 오류 리포트입니다.\n\n⏰ **접수 일시:** \`${kstDateString}\` (<t:${unixTimestamp}:R>)\n\u200b`,
          fields,
          timestamp: now.toISOString(),
          footer: {
            text: "Hanmaum Reformed Church · Anonymous Bug Tracker",
          },
        },
      ],
    };

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(discordPayload),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("[Discord Webhook Error]:", res.status, errText);
      return NextResponse.json(
        { success: false, message: "디스코드 전송 중 오류가 발생했습니다." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Bug Report API Error]:", error);
    return NextResponse.json(
      { success: false, message: "요청 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
