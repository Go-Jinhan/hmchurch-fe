"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import SectionFade from "@/components/common/SectionFade";

const PSALTER_PURCHASE_LINKS = [
  {
    label: "교보문고",
    href: "https://product.kyobobook.co.kr/detail/S000001571591",
  },
  {
    label: "YES24",
    href: "https://www.yes24.com/product/goods/30484531",
  },
  {
    label: "알라딘",
    href: "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=88304720",
  },
  {
    label: "갓피플몰",
    href: "https://mall.godpeople.com/?G=9788995416372",
  },
];

const CHURCH_GUIDE = [
  {
    id: 1,
    title: "설교 본문 성경은 개역한글을 사용하고 있습니다.",
    desc: "개역한글이 좀 더 원문에 충실하여 이 번역을 사용하고 있습니다. 개역개정은 개인적으로 보셔도 됩니다.",
  },
  {
    id: 2,
    title: "시편찬송을 예배 중에 부르고 있습니다.",
    subTitle: "(주일 오전 · 오후 · 수요예배 —스코틀랜드 시편찬송 고려서원출판사)",
    desc: "장로교는 2000년 동안 전통적으로 시편찬송을 불러왔습니다. 시편찬송은 종교개혁시대부터 계속적으로 장로교회 안에서 불렸으나 교단들이 통합으로 찬송가를 엮어내는 까닭에 시편찬송이 사라졌습니다. 저희는 장로교 전통을 따라 시편을 그대로 수록한 시편찬송을 부릅니다. 지금은 그래도 많이 보급이 되어서 음원들은 유투브에도 많이 있습니다.",
  },
  {
    id: 3,
    title: "사도신경은 옛 번역으로 낭송하며, '지옥에 내려가신지'라는 문장은 원문 그대로 삽입한 것을 사용합니다.",
    desc: "옛 번역이 오랫동안 성도들에게 잘 암송되었기 때문에 신앙고백의 통일성을 위해서 이 번역을 사용합니다. 또한 '지옥에 내려가신지'라는 표현은 공인된 원문과 종교개혁 교리문답에는 있었는데 한국에서 여러 교단들이 함께 통합으로 하면서 삭제된 것입니다. 저희는 원문 그대로 옛 번역으로 사도신경을 합니다.",
  },
  {
    id: 4,
    title: "성경교독은 구약과 신약을 나누어서 교독합니다.",
  },
  {
    id: 5,
    title: "주보에 있는 교리문답은 매주 2개씩 교독합니다.",
  },
  {
    id: 6,
    title: "강해설교-성경을 순서적으로 설교합니다.",
  },
  {
    id: 7,
    title: "예배 후 식사 및 교제 다음에 각 반별로 성경공부를 진행합니다.",
  },
  {
    id: 8,
    title: "성찬은 두 달에 한 번 시행합니다(2, 4, 6, 8, 10, 12월 마지막 주).\n미등록 신자는 성찬에 참여할 수 없습니다.",
  },
  {
    id: 9,
    title: "등록식은 3개월 교회출석 후 가능합니다.",
  },
  {
    id: 10,
    title: "개혁교회 후원금 및 한마음교회 헌금 안내",
    desc: "우리은행 1005-002-316262 (예금주: 대한예수교장로회(대신)한마음교회)",
  },
];

const APOSTLES_CREED_HIGHLIGHT = "지옥에 내려가신지*";

const APOSTLES_CREED_LINES = [
  "전능하사 천지를 만드신 하나님 아버지를 내가 믿사오며, 그 외아들 우리 주 예수",
  "그리스도를 믿사오니, 이는 성령으로 잉태하사, 동정녀 마리아에게 나시고,",
  "본디오 빌라도에게 고난을 받으사, 십자가에 못 박혀 죽으시고,",
  "장사되사, 지옥에 내려가신지* 사흘 만에 죽은 자 가운데서 다시 살아나시며,",
  "하늘에 오르사, 전능하신 하나님 우편에 앉아 계시다가,",
  "저리로서 산 자와 죽은 자를 심판하러 오시리라. 성령을 믿사오며, 거룩한 공회와,",
  "성도가 서로 교통하는 것과, 죄를 사하여 주시는 것과, 몸이 다시 사는 것과,",
  "영원히 사는 것을 믿사옵나이다. 아멘",
];

const APOSTLES_CREED_TEXT = APOSTLES_CREED_LINES.join("\n");

async function copyTextToClipboard(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Some mobile browsers expose Clipboard API but reject it outside secure/user-gesture contexts.
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function AccountCopyBlock() {
  const [copied, setCopied] = useState(false);
  const copyAccount = async () => {
    const accountStr = "우리은행 1005-002-316262";
    await copyTextToClipboard(accountStr);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div data-glass className="relative flex flex-col gap-5 p-4 md:p-5 rounded-xl bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] mt-1 text-sm md:text-base text-brand-navy-light/80 dark:text-brand-grey/70 leading-relaxed font-normal w-full">
      <p className="font-semibold text-brand-navy dark:text-brand-grey text-base">
        개혁교회와 신학자를 섬기고, 개혁주의 증진을 위한 사업에 사용되는 후원금입니다.
      </p>

      <div className="border-t border-brand-gold/10 pt-4 flex flex-col gap-3">
        <h4 className="font-bold text-brand-gold">후원금 사용처</h4>
        <ul className="space-y-4 pl-1">
          <li className="flex flex-col gap-0.5">
            <strong className="text-brand-navy dark:text-brand-grey font-semibold">1. 개혁교회 미자립 교회를 섬깁니다.</strong>
            <span className="text-xs md:text-sm text-brand-navy-light/85 dark:text-brand-grey/70 pl-3 leading-relaxed">
              개혁교회를 세우기 위해서 목숨을 걸고 개척을 시작하는 미자립 교회들이 계속 서 갈 수 있도록 함께 섬기기를 원합니다.
            </span>
          </li>
          <li className="flex flex-col gap-0.5">
            <strong className="text-brand-navy dark:text-brand-grey font-semibold">2. 개혁주의를 표방하는 신학회와 신학자들을 섬깁니다.</strong>
            <span className="text-xs md:text-sm text-brand-navy-light/85 dark:text-brand-grey/70 pl-3 leading-relaxed">
              개혁신학을 연구하고 가르치는 교수님들이 교회의 후원을 받지 못해 많은 어려움을 겪고 있습니다.
              <br />
              연구 활동 및 생활의 어려움을 딛고 연구를 계속하실 수 있도록 작은 섬김을 나눕니다.
            </span>
          </li>
          <li className="flex flex-col gap-0.5">
            <strong className="text-brand-navy dark:text-brand-grey font-semibold">3. 개혁주의 도서 출판을 위한 출판비를 지원합니다.</strong>
            <span className="text-xs md:text-sm text-brand-navy-light/85 dark:text-brand-grey/70 pl-3 leading-relaxed">
              성도들과 목회자들에게 꼭 필요한 종교개혁의 고전들과 연구서들이 인쇄비가 없어서 출판하지 못하는 안타까움이 있습니다.
              <br />
              기독교강요가 한국교회에 번역되어 출판됨으로 개혁신앙을 사랑하는 성도들과 교회에 좋은 영향을 끼쳤듯이 좋은 고전들과 신학연구서들이 출판되면 교회를 더욱 좋은 양식으로 채울 것입니다.
            </span>
          </li>
        </ul>
      </div>

      <div className="border-t border-brand-gold/10 pt-4 flex flex-col gap-2">
        <h4 className="font-bold text-brand-gold">후원금 사용 원칙</h4>
        <p className="text-xs md:text-sm pl-1 leading-relaxed">
          개혁교회와 신학자, 그리고 개혁주의 증진을 위한 목적 사업에만 정직하게 사용됩니다.
        </p>
      </div>

      <div className="border-t border-brand-gold/10 pt-4 flex flex-col gap-3">
        <h4 className="font-bold text-brand-gold">개혁교회 후원금 참여하기</h4>
        <p className="text-xs md:text-sm pl-1 leading-relaxed">
          원하는 금액을 자유롭게 후원해 주시면 됩니다.<br />
          개혁신앙을 사랑하며 개혁교회를 세우기 소망하는 많은 성도님들의 도움을 바랍니다.<br />
          <br />
          <span className="italic font-medium opacity-80 block">&quot;우리는 그리스도의 몸이며, 하나의 공교회입니다.&quot;</span>
        </p>
        
        <div data-glass className="relative mt-1.5 rounded-xl p-4 bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-200 md:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-brand-gold dark:text-[#EAD0B9]">우리은행 계좌번호</span>
            <button
              type="button"
              onClick={copyAccount}
              className="cursor-pointer shrink-0 rounded-lg border border-brand-gold/55 bg-brand-gold/10 px-3 py-1.5 text-[11px] font-bold text-brand-gold transition-colors hover:bg-brand-gold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold dark:text-[#EAD0B9] dark:hover:text-[#2A1B12]"
            >
              {copied ? "계좌번호 복사됨" : "계좌번호 복사"}
            </button>
          </div>
          <p className="mt-3 text-lg font-extrabold leading-tight text-brand-navy dark:text-brand-grey md:text-xl">
            1005-002-316262
          </p>
          <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-brand-beige/60 px-3 py-2 text-[11px] leading-none text-brand-navy-light/80 dark:bg-[#3F2C20]/70 dark:text-brand-grey/70">
            <span className="shrink-0 font-semibold">예금주:</span>
            <span className="min-w-0 whitespace-nowrap font-medium">대한예수교장로회(대신)한마음교회</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-brand-navy-light/70 dark:text-brand-grey/50">
            (※ 예금주명이 길어서 일부 잘려 보일 수 있습니다)
          </p>
        </div>

        <button
          type="button"
          onClick={copyAccount}
          data-glass className="relative hidden cursor-pointer text-left mt-1.5 p-4 bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] hover:border-brand-gold/45 rounded-xl md:flex items-center justify-between transition-all duration-200 group w-full"
        >
          <div className="flex flex-col gap-1.5">
            <span className="text-sm md:text-base font-bold text-brand-navy dark:text-brand-grey">우리은행 1005-002-316262</span>
            <span className="text-[11px] text-brand-navy-light/70 dark:text-brand-grey/50">
              예금주: 대한예수교장로회(대신)한마음교회 (※ 예금주명이 길어서 일부 잘려 보일 수 있습니다)
            </span>
          </div>
          <span className="text-xs text-brand-gold dark:text-[#EAD0B9] font-bold ml-2 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
            {copied ? "✓ 계좌번호 복사됨" : "클릭하여 계좌번호 복사"}
          </span>
        </button>
      </div>
    </div>
  );
}

function PsalterPurchasePopover() {
  const [isOpen, setIsOpen] = useState(false);
  const modal = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="psalter-purchase-title"
        >
          <button
            type="button"
            aria-label="구매처 모달 닫기"
            className="absolute inset-0 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: "spring", duration: 0.45 }}
            data-glass
            className="relative z-10 flex w-full max-w-sm flex-col gap-4 rounded-3xl border-2 border-white/60 bg-white/88 p-5 text-left shadow-2xl backdrop-blur-2xl backdrop-saturate-150 dark:border-white/18 dark:bg-[#3F2C20]/88 overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 border-b border-brand-gold/15 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">구매처 바로가기</span>
                <h3 id="psalter-purchase-title" className="mt-1 text-lg font-extrabold text-brand-navy dark:text-brand-grey">
                  스코틀랜드 시편찬송
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer rounded-full p-1.5 text-brand-navy-light transition-colors hover:bg-brand-grey hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold dark:text-brand-grey/60 dark:hover:bg-[#2A1B12] dark:hover:text-white"
                aria-label="닫기"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid gap-2">
              {PSALTER_PURCHASE_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 cursor-pointer items-center justify-between rounded-lg bg-brand-beige/70 px-3 py-2 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-gold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold dark:bg-[#2A1B12] dark:text-brand-grey dark:hover:bg-brand-gold dark:hover:text-[#2A1B12]"
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="cursor-pointer rounded-md border-b border-dashed border-brand-gold/70 px-1 text-brand-gold-dark underline-offset-4 transition-colors hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold dark:text-brand-gold md:hidden"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        스코틀랜드 시편찬송 고려서원출판사
      </button>
      {isOpen ? createPortal(modal, document.body) : null}

      <span className="relative hidden align-baseline md:inline-flex group/psalter">
        <button
          type="button"
          className="cursor-pointer rounded-md border-b border-dashed border-brand-gold/70 px-1 text-brand-gold-dark underline-offset-4 transition-colors hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold dark:text-brand-gold"
          aria-describedby="psalter-purchase-links"
        >
          스코틀랜드 시편찬송 고려서원출판사
        </button>
        <span
          id="psalter-purchase-links"
          className="invisible absolute left-1/2 top-full z-30 mt-3 w-64 -translate-x-1/2 rounded-xl border border-brand-gold/55 bg-white p-3 text-left opacity-0 shadow-[0_18px_60px_rgba(44,29,19,0.18)] transition-all duration-200 group-hover/psalter:visible group-hover/psalter:opacity-100 group-focus-within/psalter:visible group-focus-within/psalter:opacity-100 dark:bg-[#3F2C20]"
        >
          <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-brand-gold/55 bg-white dark:bg-[#3F2C20]" />
          <span className="relative block text-[11px] font-bold uppercase tracking-widest text-brand-gold">구매처 바로가기</span>
          <span className="relative mt-2 grid gap-2">
            {PSALTER_PURCHASE_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center justify-between rounded-lg bg-brand-beige/70 px-3 py-2 text-xs font-bold text-brand-navy transition-colors hover:bg-brand-gold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold dark:bg-[#2A1B12] dark:text-brand-grey dark:hover:bg-brand-gold dark:hover:text-[#2A1B12]"
              >
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </span>
        </span>
      </span>
    </>
  );
}

export default function WorshipFeaturesSection() {
  const [isApostlesModalOpen, setIsApostlesModalOpen] = useState(false);
  const [isCopiedText, setIsCopiedText] = useState(false);

  const copyApostlesCreed = async () => {
    await copyTextToClipboard(APOSTLES_CREED_TEXT);
    setIsCopiedText(true);
    window.setTimeout(() => setIsCopiedText(false), 1800);
  };

  return (
    <section className="relative pt-24 pb-52 md:pb-64 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
      <SectionFade light="255 255 255" dark="42 27 18" position="top" />
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Worship Guide</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-brand-grey mt-2">예배 안내서</h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
        </motion.div>

        <div className="flex flex-col gap-8 md:gap-10">
          {CHURCH_GUIDE.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`flex items-start gap-4 md:gap-6 ${item.id === 3 ? '-mb-4 md:-mb-5' : ''}`}
            >
              <span className="text-xl md:text-2xl font-extrabold text-brand-gold/80 dark:text-brand-gold pt-0.5 shrink-0 w-6 md:w-8 text-right whitespace-nowrap">
                {item.id}
              </span>
              <div className="flex flex-col gap-1.5 md:gap-2 w-full">
                <h3 className="text-base md:text-lg font-bold text-brand-navy dark:text-brand-grey leading-relaxed whitespace-pre-wrap">
                  {item.title}
                </h3>
                {item.subTitle && (
                  <div className="text-sm text-brand-navy-light/90 dark:text-brand-grey/80 font-medium">
                    {item.id === 2 ? (
                      <>
                        (주일 오전 · 오후 · 수요예배 —<PsalterPurchasePopover />)
                      </>
                    ) : (
                      item.subTitle
                    )}
                  </div>
                )}
                {item.desc && (
                  item.id === 10 ? (
                    <AccountCopyBlock />
                  ) : (
                    <div className="flex flex-col gap-2 mt-1">
                      <p data-glass className="relative text-sm md:text-base text-brand-navy-light/80 dark:text-brand-grey/70 leading-relaxed p-4 md:p-5 rounded-xl bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)]">
                        {item.desc}
                      </p>
                      {item.id === 3 && (
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => setIsApostlesModalOpen(true)}
                            className="cursor-pointer px-3 py-1.5 bg-brand-gold/10 hover:bg-brand-gold/25 border border-brand-gold/55 hover:border-brand-gold/45 text-brand-gold dark:text-[#EAD0B9] text-xs font-bold rounded-lg transition-all"
                          >
                            원문 전체 보기
                          </button>
                        </div>
                      )}
                    </div>
                  )
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 사도신경 원문 전체 보기 모달 */}
      <AnimatePresence>
        {isApostlesModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            {/* 배경 터치 시 닫기 */}
            <div className="absolute inset-0" onClick={() => setIsApostlesModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              data-glass="modal"
              className="relative max-h-[calc(100dvh-2rem)] overflow-y-auto bg-white/95 dark:bg-[#3F2C20]/95 backdrop-blur-2xl rounded-3xl border-2 border-white/60 dark:border-white/20 shadow-2xl p-6 md:p-8 w-full max-w-4xl z-10 flex flex-col gap-5"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-brand-gold/15 pb-4">
                <div>
                  <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase">Apostles&apos; Creed</span>
                  <h3 className="text-lg md:text-xl font-extrabold text-brand-navy dark:text-brand-grey mt-0.5">사도신경 (원문 및 옛 번역)</h3>
                </div>
                <button
                  onClick={() => setIsApostlesModalOpen(false)}
                  className="cursor-pointer p-1.5 hover:bg-brand-grey dark:hover:bg-[#2A1B12] text-brand-navy-light dark:text-brand-grey/50 hover:text-brand-navy dark:hover:text-white rounded-full transition-colors"
                  aria-label="닫기"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Content Box */}
              <div className="overflow-x-hidden md:overflow-x-auto bg-brand-beige/45 dark:bg-[#2A1B12]/80 p-5 rounded-2xl border border-brand-gold/35 font-normal leading-relaxed text-sm md:text-base text-brand-navy/90 dark:text-brand-grey select-all">
                {APOSTLES_CREED_LINES.map((line) => {
                  const [beforeHighlight, afterHighlight] = line.split(APOSTLES_CREED_HIGHLIGHT);

                  return (
                    <span key={line} className="block whitespace-normal md:whitespace-nowrap">
                      {beforeHighlight}
                      {afterHighlight !== undefined && (
                        <span className="font-extrabold text-brand-gold underline decoration-brand-gold decoration-2 underline-offset-4 dark:text-[#F0C46C] dark:decoration-[#F0C46C]">
                          {APOSTLES_CREED_HIGHLIGHT}
                        </span>
                      )}
                      {afterHighlight}
                    </span>
                  );
                })}
              </div>
              <p className="-mt-2 text-xs md:text-sm font-medium leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/70">
                * 공인된 원문(forma recepta)과 종교개혁 교리문답에 있습니다(우리 대신 지옥과 같은 고통을 받으심).
              </p>

              {/* Footer Buttons */}
              <div className="flex items-center gap-3 mt-1.5">
                <button
                  type="button"
                  onClick={copyApostlesCreed}
                  className="cursor-pointer flex-1 py-3.5 bg-brand-gold hover:bg-brand-gold-dark text-white dark:text-brand-navy font-bold rounded-xl shadow-[0_4px_12px_rgba(202,138,4,0.2)] transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  {isCopiedText ? "복사 완료!" : "전체 복사하기"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsApostlesModalOpen(false)}
                  className="cursor-pointer px-5 py-3.5 bg-brand-grey dark:bg-[#2A1B12] hover:bg-brand-grey-dark dark:hover:bg-[#2A1B12]/60 text-brand-navy-light dark:text-brand-grey/80 font-bold rounded-xl border border-brand-gold/35 transition-colors text-sm"
                >
                  닫기
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
