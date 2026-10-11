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
    let content = "";
    let errorMessage: string | undefined;
    let errorDigest: string | undefined;
    let pageUrl: string | undefined;
    let userAgent: string | undefined;
    let clientTime: string | undefined;
    let imageFile: File | null = null;

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      content = (formData.get("content") as string) || "";
      errorMessage = (formData.get("errorMessage") as string) || undefined;
      errorDigest = (formData.get("errorDigest") as string) || undefined;
      pageUrl = (formData.get("pageUrl") as string) || undefined;
      userAgent = (formData.get("userAgent") as string) || undefined;
      clientTime = (formData.get("clientTime") as string) || undefined;
      const file = formData.get("image");
      if (file && typeof file === "object" && "size" in file && (file as File).size > 0) {
        imageFile = file as File;
      }
    } else {
      const body = await request.json();
      content = body.content || "";
      errorMessage = body.errorMessage;
      errorDigest = body.errorDigest;
      pageUrl = body.pageUrl;
      userAgent = body.userAgent;
      clientTime = body.clientTime;
    }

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

    // 한국 표준시(KST) 기준 날짜/시간 포맷팅
    const targetDate = clientTime ? new Date(clientTime) : new Date();
    const kstDateString = new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(targetDate);

    // 첨부 이미지 파일명 안전 처리
    let safeImageName: string | null = null;
    if (imageFile) {
      const extMatch = (imageFile.name || "").match(/\.[a-zA-Z0-9]+$/);
      const ext = extMatch ? extMatch[0] : ".png";
      safeImageName = `screenshot_${Date.now()}${ext}`;
    }

    const discordPayload = {
      username: "한마음개혁교회 버그 리포트",
      avatar_url: "https://reformedchurch.or.kr/apple-icon.png",
      embeds: [
        {
          title: "🚨 새로운 익명 버그 제보가 접수되었습니다",
          color: 0xe09b55, // 샴페인 골드 / 앰버 계열
          description: `OZic AI 또는 웹사이트 이용 중 사용자가 익명으로 전달한 오류 리포트입니다.\n\n⏰ **접수 일시:** ${kstDateString}\n\u200b`,
          fields,
          image: safeImageName ? { url: `attachment://${safeImageName}` } : undefined,
          timestamp: targetDate.toISOString(),
          footer: {
            text: "Hanmaum Reformed Church · Anonymous Bug Tracker",
          },
        },
      ],
    };

    let res: Response;

    if (imageFile && safeImageName) {
      const discordFormData = new FormData();
      discordFormData.append("payload_json", JSON.stringify(discordPayload));
      discordFormData.append("files[0]", imageFile, safeImageName);

      res = await fetch(webhookUrl, {
        method: "POST",
        body: discordFormData,
      });
    } else {
      res = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(discordPayload),
      });
    }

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
