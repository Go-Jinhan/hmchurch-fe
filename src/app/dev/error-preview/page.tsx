"use client";

import ErrorPage from "@/app/error";

export default function GeneralErrorPreviewPage() {
  const dummyError = new Error("Internal Server Error (500)");

  return (
    <ErrorPage
      error={Object.assign(dummyError, { digest: "ERR_500_EXAMPLE" })}
      unstable_retry={() => {
        alert("다시 시도 버튼이 클릭되었습니다.");
      }}
    />
  );
}
