"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * TS 5.9의 lib.dom에는 SpeechRecognitionResultList까지만 정의되어 있고
 * SpeechRecognition 본체 타입은 없다. 여기서 쓰는 최소 형태만 직접 선언한다.
 * 전역(declare global) 대신 모듈 스코프로 두어 향후 lib 업데이트와 충돌하지 않게 한다.
 */
interface SpeechRecognitionResultEvent extends Event {
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionFailureEvent extends Event {
  readonly error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: SpeechRecognitionFailureEvent) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

/** 에러 코드 → 사용자 안내 문구. null이면 알리지 않고 조용히 종료한다. */
const ERROR_MESSAGES: Record<string, string | null> = {
  "not-allowed":
    "마이크 사용이 차단되어 있습니다. 브라우저 주소창의 권한 설정에서 마이크를 허용해 주세요.",
  "service-not-allowed": "이 브라우저에서는 음성 인식을 사용할 수 없습니다.",
  "audio-capture": "마이크를 찾을 수 없습니다. 장치 연결을 확인해 주세요.",
  network: "음성 인식 서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.",
  "no-speech": null, // 말이 없어 자동 종료된 경우
  aborted: null, // 사용자가 직접 중단한 경우
};

/** 권한·장치 오류 안내를 화면에 유지하는 시간 */
const ERROR_DISPLAY_MS = 4000;

const getRecognitionCtor = (): SpeechRecognitionCtor | null => {
  const globalWindow = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return globalWindow.SpeechRecognition ?? globalWindow.webkitSpeechRecognition ?? null;
};

/**
 * Web Speech API는 API 객체가 있어도 Safari·Edge에서 인식 서비스가 거부되는 사례가 있다.
 * 실제 동작을 확인한 Chrome(데스크톱·Android)에서만 음성 입력을 노출한다.
 * iOS Chrome(CriOS)은 Safari와 같은 WebKit 엔진을 쓰므로 제외한다.
 */
const isSupportedChrome = () => {
  const userAgent = window.navigator.userAgent;
  return (
    /Chrome\/\d+/.test(userAgent) &&
    !/(Edg|OPR|SamsungBrowser|YaBrowser)/.test(userAgent)
  );
};

/**
 * 지원 여부는 런타임 중 바뀌지 않으므로 구독은 빈 함수다.
 * 서버 스냅샷을 false로 두어 하이드레이션 불일치 없이 마운트 후에만 마이크를 노출한다.
 * (음성 인식은 보안 컨텍스트(HTTPS 또는 localhost)에서만 동작한다)
 */
const subscribeToSupport = () => () => {};
const getSupportSnapshot = () =>
  window.isSecureContext && isSupportedChrome() && getRecognitionCtor() !== null;
const getServerSupportSnapshot = () => false;

/** 마이크를 켠 시점의 입력값 뒤에 인식된 문장을 이어 붙인다 */
const joinWithBase = (base: string, transcript: string) => {
  const spoken = transcript.trimStart();
  const typed = base.trimEnd();
  if (!spoken) return base;
  if (!typed) return spoken;
  return `${typed} ${spoken}`;
};

interface UseSpeechRecognitionOptions {
  /** 인식 결과가 갱신될 때마다 "시작 시점 입력값 + 인식된 문장" 전체를 전달한다 */
  onTranscript: (text: string) => void;
  lang?: string;
}

export default function useSpeechRecognition({
  onTranscript,
  lang = "ko-KR",
}: UseSpeechRecognitionOptions) {
  const isSupported = useSyncExternalStore(
    subscribeToSupport,
    getSupportSnapshot,
    getServerSupportSnapshot,
  );
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const baseTextRef = useRef("");
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** 이벤트 핸들러가 첫 렌더의 클로저에 갇히지 않도록 최신 콜백을 ref로 유지한다 */
  const onTranscriptRef = useRef(onTranscript);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  });

  /** 남은 인식 결과를 버리고 즉시 종료한다 (전송·언마운트처럼 입력값을 더 건드리면 안 될 때) */
  const cancel = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) return;
    // abort() 이후 늦게 도착하는 이벤트가 입력값을 되살리지 않도록 핸들러부터 끊는다
    recognition.onresult = null;
    recognition.onerror = null;
    recognition.onend = null;
    recognition.abort();
    recognitionRef.current = null;
    setIsListening(false);
  }, []);

  /** 마지막 발화를 확정한 뒤 종료한다 (사용자가 마이크 버튼을 다시 눌렀을 때) */
  const stop = useCallback(() => {
    recognitionRef.current?.stop();
  }, []);

  const start = useCallback(
    (baseText: string) => {
      if (recognitionRef.current) return;
      const Recognition = getRecognitionCtor();
      if (!Recognition) return;

      const recognition = new Recognition();
      recognition.lang = lang;
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        // 세션의 전체 결과를 매번 처음부터 다시 조합한다.
        // 같은 인덱스가 임시 → 확정으로 두 번 통지돼도 문장이 중복되지 않는다.
        let transcript = "";
        for (let i = 0; i < event.results.length; i += 1) {
          transcript += event.results[i][0].transcript;
        }
        onTranscriptRef.current(joinWithBase(baseTextRef.current, transcript));
      };

      recognition.onerror = (event) => {
        const message =
          event.error in ERROR_MESSAGES
            ? ERROR_MESSAGES[event.error]
            : "음성 인식 중 문제가 발생했습니다.";
        if (message) {
          if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
          setError(message);
          errorTimerRef.current = setTimeout(() => {
            setError(null);
            errorTimerRef.current = null;
          }, ERROR_DISPLAY_MS);
        }

        // 권한 거부 등 오류가 발생하면 onend를 기다리지 않고 즉시 UI를 비활성화한다.
        // 일부 브라우저는 onend가 늦게 오거나 호출하지 않아 마이크가 계속 켜진 것처럼 보인다.
        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
          setIsListening(false);
        }
      };

      // 크롬은 일정 시간 말이 없으면 스스로 종료한다. 자동 재시작 없이 상태만 되돌려
      // 마이크 표시와 실제 마이크 상태가 항상 일치하게 둔다.
      recognition.onend = () => {
        recognitionRef.current = null;
        setIsListening(false);
      };

      baseTextRef.current = baseText;
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
      setError(null);
      try {
        recognition.start();
        recognitionRef.current = recognition;
        setIsListening(true);
      } catch {
        setError("음성 인식을 시작하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      }
    },
    [lang],
  );

  const toggle = useCallback(
    (baseText: string) => {
      if (recognitionRef.current) stop();
      else start(baseText);
    },
    [start, stop],
  );

  useEffect(
    () => () => {
      cancel();
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    },
    [cancel],
  );

  return { isSupported, isListening, error, toggle, cancel };
}
