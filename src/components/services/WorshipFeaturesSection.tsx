"use client";

import { motion } from "framer-motion";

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
];

function PsalterPurchasePopover() {
  return (
    <span className="relative inline-flex align-baseline group/psalter">
      <button
        type="button"
        className="cursor-pointer rounded-md border-b border-dashed border-brand-gold/70 px-1 text-brand-gold-dark underline-offset-4 transition-colors hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold dark:text-brand-gold"
        aria-describedby="psalter-purchase-links"
      >
        스코틀랜드 시편찬송 고려서원출판사
      </button>
      <span
        id="psalter-purchase-links"
        className="invisible absolute left-1/2 top-full z-30 mt-3 w-64 -translate-x-1/2 rounded-xl border border-brand-gold/20 bg-white p-3 text-left opacity-0 shadow-[0_18px_60px_rgba(44,29,19,0.18)] transition-all duration-200 group-hover/psalter:visible group-hover/psalter:opacity-100 group-focus-within/psalter:visible group-focus-within/psalter:opacity-100 dark:bg-[#3F2C20]"
      >
        <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-brand-gold/20 bg-white dark:bg-[#3F2C20]" />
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
  );
}

export default function WorshipFeaturesSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] border-t border-brand-gold/10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Church Guide</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-brand-grey mt-2">한마음교회 안내서</h2>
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
              className="flex items-start gap-4 md:gap-6"
            >
              <span className="text-xl md:text-2xl font-extrabold text-brand-gold/80 dark:text-brand-gold pt-0.5 shrink-0 w-6 md:w-8 text-right">
                {item.id}.
              </span>
              <div className="flex flex-col gap-1.5 md:gap-2">
                <h3 className="text-base md:text-lg font-bold text-brand-navy dark:text-brand-grey leading-relaxed whitespace-pre-wrap">
                  {item.title}
                </h3>
                {item.subTitle && (
                  <p className="text-sm text-brand-navy-light/90 dark:text-brand-grey/80 font-medium">
                    {item.id === 2 ? (
                      <>
                        (주일 오전 · 오후 · 수요예배 —<PsalterPurchasePopover />)
                      </>
                    ) : (
                      item.subTitle
                    )}
                  </p>
                )}
                {item.desc && (
                  <p className="text-sm md:text-base text-brand-navy-light/80 dark:text-brand-grey/70 leading-relaxed bg-brand-beige/50 dark:bg-[#3F2C20]/40 p-4 md:p-5 rounded-xl border border-brand-gold/10 mt-1">
                    {item.desc}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
