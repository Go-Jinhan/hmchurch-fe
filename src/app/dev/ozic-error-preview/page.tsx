"use client";

import OzicError from "@/app/ozic/error";

export default function OzicErrorPreviewPage() {
  const dummyError = new Error(
    "Gemini Stream Aborted: Failed to generate response due to quota limit or unexpected network disconnection."
  );
  dummyError.stack = `Error: Gemini Stream Aborted: Failed to generate response
    at OzicService.streamChat (backend/src/ozic/ozic.service.ts:182:13)
    at processTicksAndRejections (node:internal/process/task_queues:95:5)
    at runStream (frontend/src/lib/ozicApi.ts:88:21)`;

  return (
    <OzicError
      error={Object.assign(dummyError, { digest: "ozic-err-preview-12345" })}
      reset={() => {
        alert("대화 초기화 및 다시 시도 액션이 정상 호출되었습니다.");
      }}
    />
  );
}
