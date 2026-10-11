import { NextResponse } from "next/server";

interface BugReportPayload {
  content: string;
  contact?: string;
  errorMessage?: string;
  errorDigest?: string;
  pageUrl?: string;
  userAgent?: string;
}

export async function POST(request: Request) {
  try {
    const body: BugReportPayload = await request.json();

    const { content, contact, errorMessage, errorDigest, pageUrl, userAgent } = body;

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
    const fields = [
      {
        name: "📝 사용자 상황 설명",
        value: content.trim().slice(0, 1024),
        inline: false,
      },
    ];

    if (errorMessage) {
      fields.push({
        name: "🔍 에러 메시지",
        value: `\`\`\`${errorMessage.slice(0, 950)}\`\`\``,
        inline: false,
      });
    }

    if (errorDigest) {
      fields.push({
        name: "🆔 Error Digest",
        value: `\`${errorDigest}\``,
        inline: true,
      });
    }

    fields.push({
      name: "👤 연락처 / 이메일",
      value: contact?.trim() ? contact.trim().slice(0, 100) : "미입력",
      inline: true,
    });

    fields.push({
      name: "🌐 발생 위치",
      value: pageUrl || "/ozic",
      inline: true,
    });

    if (userAgent) {
      fields.push({
        name: "💻 브라우저 환경",
        value: userAgent.slice(0, 500),
        inline: false,
      });
    }

    const discordPayload = {
      username: "한마음개혁교회 버그 리포트",
      avatar_url: "https://reformedchurch.or.kr/apple-icon.png",
      embeds: [
        {
          title: "🚨 새로운 버그 및 오류 제보가 접수되었습니다",
          color: 0xe09b55, // 샴페인 골드 / 앰버 계열
          description: "OZic AI 또는 웹사이트 이용 중 발생한 오류 리포트입니다.",
          fields,
          timestamp: new Date().toISOString(),
          footer: {
            text: "Hanmaum Reformed Church · Bug Tracker",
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
