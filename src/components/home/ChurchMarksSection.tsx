"use client";

import { motion } from "framer-motion";
import useIsMobile from "@/hooks/useIsMobile";

export default function ChurchMarksSection() {
  const isMobile = useIsMobile();

  return (
    <section id="church-marks" className="py-28 px-6 md:px-12 bg-brand-grey/5 dark:bg-[#1A0F08] scroll-mt-28 relative overflow-hidden">
      {/* Subtle Background Textures */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-brand-gold/2 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-brand-burgundy/2 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* ========================================================================= */}
        {/* 0. INTRO PANEL: Header & Grand Vision */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span data-glass className="relative text-brand-gold text-xs font-extrabold tracking-widest uppercase bg-brand-gold/12 px-4 py-1.5 rounded-full border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 dark:bg-brand-gold/20">
            The Three Marks of a True Church
          </span>
          <h2 className="text-3xl min-[390px]:text-4xl md:text-6xl font-extrabold text-brand-navy dark:text-brand-grey mt-6 leading-tight tracking-tight">
            참된 교회의 <span className="text-brand-gold">3대 표지</span>
          </h2>
          <div className="h-1.5 w-16 bg-brand-gold mx-auto mt-6 mb-8 rounded-full"></div>
          
          <p className="max-w-3xl mx-auto text-brand-navy-light dark:text-brand-grey/80 text-base md:text-lg leading-relaxed font-medium">
            종교개혁자들은 세상의 크기나 화려함이 아닌, 오직 삼위일체 하나님께서 명하신 3가지 객관적이고 순수한 은혜의 기둥이 살아 숨 쉬는 곳만을 참된 교회로 선언했습니다. 
            참된 교회는 말씀을 들으며, 성례를 보며, 권징을 통해 구원을 지켜냅니다.
          </p>
        </motion.div>

        {/* ========================================================================= */}
        {/* 1. FIRST SUB-SECTION: 제1표지 - 순수한 말씀 선포 (강해설교) */}
        {/* ========================================================================= */}
        <div className="border-t border-brand-gold/10 pt-20 mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative Bridge */}
            <motion.div
              initial={{ opacity: 0, x: isMobile ? 0 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">📢</span>
                <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">The First Mark · Verbum Audibile</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-brand-navy dark:text-brand-grey leading-snug">
                들리는 말씀:<br />
                <span className="text-brand-gold">순수한 강해설교</span>
              </h3>
              
              <div className="bg-brand-navy/5 dark:bg-[#2A1B12]/20 border-l-4 border-brand-gold p-5 rounded-r-2xl italic text-sm text-brand-navy-light dark:text-brand-grey/90 leading-relaxed">
                &ldquo;하나님은 우리의 지독한 연약함을 배려하사, 귀로 듣는 **가청적 말씀(Audible Word)**을 성경대로 먼저 강단에 세우셨다. 들음이 없이는 봄의 은혜 또한 없다.&rdquo; <br />
                <span className="block mt-2 font-semibold text-xs text-brand-gold">— 존 칼빈 (기독교 강요 4.14)</span>
              </div>

              <p className="text-sm md:text-base text-brand-navy-light dark:text-brand-grey/80 leading-relaxed">
                개혁주의 강단은 설교자 개인의 세상 유행이나 주관적 주장을 차단합니다. 
                오직 기록된 성경 본문 자체가 선포되도록 문맥과 역사적 맥락에 입각하여 성경의 저자가 직접 교회를 지배하여 말씀하시게 복종합니다.
              </p>
            </motion.div>

            {/* Right Rich Content Cards */}
            <motion.div
              initial={{ opacity: 0, x: isMobile ? 0 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-7 space-y-6"
            >
              <div data-glass className="relative border border-brand-gold/55 bg-[#F1E4D3] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#261A12]/70 dark:ring-white/8 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-brand-gold/40 transition-all duration-300">
                <h4 className="text-lg font-bold text-brand-gold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
                  Lectio Continua (연속강해설교)
                </h4>
                <p className="text-sm text-brand-navy-light dark:text-brand-grey/80 leading-relaxed">
                  칼빈이 평생 실천했던 예배 유산으로, 설교자가 선호하는 본문만을 편식하지 않고 성경 전체를 창세기부터 요한계시록까지 한 장 한 절씩 연속적으로 차례차례 설교하는 전통입니다. 성경의 모든 무오한 계시를 통전적으로 가르쳐 교회가 영적 고립과 이단의 그릇된 속삭임에 빠지지 않도록 원천 보호합니다.
                </p>
              </div>

              <div data-glass className="relative border border-brand-gold/55 bg-[#F1E4D3] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#261A12]/70 dark:ring-white/8 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-brand-gold/40 transition-all duration-300">
                <h4 className="text-lg font-bold text-brand-gold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
                  설교 선포의 신적 실재성
                </h4>
                <p className="text-sm text-brand-navy-light dark:text-brand-grey/80 leading-relaxed">
                  &ldquo;하나님의 말씀 선포는 곧 하나님의 말씀 자체이다 (Predicatio verbi Dei est verbum Dei)&rdquo;라는 개혁주의 대언적 원리를 확립했습니다. 자의적 사상을 엄격히 통제하고 오직 삼위 하나님의 엄위하신 언약만을 가가없이 대언할 때, 그 선포의 자리는 삼위 주님이 직접 성도를 치유하고 통치하는 임재의 보좌가 됩니다.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. SECOND SUB-SECTION: 제2표지 - 순수한 성례 거행 (세례와 성찬) */}
        {/* ========================================================================= */}
        <div className="border-t border-brand-gold/10 pt-20 mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative Bridge (Responsive swap to keep image/bridge layout alternating) */}
            <motion.div
              initial={{ opacity: 0, x: isMobile ? 0 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 lg:order-last space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">🌊</span>
                <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">The Second Mark · Verbum Visibile</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-brand-navy dark:text-brand-grey leading-snug">
                보이는 말씀:<br />
                <span className="text-brand-gold">순수한 성례의 거행</span>
              </h3>
              
              <div className="bg-brand-burgundy/5 dark:bg-[#2A1B12]/20 border-l-4 border-brand-burgundy p-5 rounded-r-2xl italic text-sm text-brand-navy-light dark:text-brand-grey/90 leading-relaxed">
                &ldquo;원소에 하나님의 약속의 말씀이 가해질 때 비로소 거룩한 성례가 된다. 그것은 눈으로 직접 보고 만지고 맛보는 **또 다른 형태의 은혜의 시각적 말씀**이다.&rdquo; <br />
                <span className="block mt-2 font-semibold text-xs text-brand-gold">— 성 아우구스티누스 (요한복음 강해)</span>
              </div>

              <p className="text-sm md:text-base text-brand-navy-light dark:text-brand-grey/80 leading-relaxed">
                성례는 말씀의 약속에 기초하여 신자의 영혼에 확실한 은혜의 도장(Seal)을 찍어주는 거룩한 인장 예식입니다. 주 예수 그리스도께서 교회를 위해 친히 제정하신 오직 두 가지 예식, **세례**와 **성찬**만을 엄숙하게 준행합니다.
              </p>
            </motion.div>

            {/* Right Content Cards */}
            <motion.div
              initial={{ opacity: 0, x: isMobile ? 0 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Baptism Card */}
                <div data-glass className="relative border border-brand-gold/55 bg-[#F1E4D3] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#261A12]/70 dark:ring-white/8 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-brand-burgundy/30 transition-all duration-300">
                  <div data-glass className="relative w-10 h-10 rounded-xl bg-brand-burgundy/12 border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 flex items-center justify-center text-brand-burgundy mb-4 font-bold text-sm">세례</div>
                  <h4 className="text-base font-bold text-brand-navy dark:text-brand-grey mb-2">그리스도와의 신비적 접붙임</h4>
                  <p className="text-xs text-brand-navy-light dark:text-brand-grey/80 leading-relaxed">
                    평생 단 한 번 시행되며 신자가 교회의 공적 당회 치리권 안으로 수용되는 구원의 공인입니다. 죄 씻음의 보증이자, 주님과 연합하여 옛사람은 죽고 영적 부활 새 생명으로 동참했음을 만천하에 공포합니다.
                  </p>
                </div>

                {/* Holy Supper Card */}
                <div data-glass className="relative border border-brand-gold/55 bg-[#F1E4D3] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#261A12]/70 dark:ring-white/8 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-brand-green/30 transition-all duration-300">
                  <div data-glass className="relative w-10 h-10 rounded-xl bg-brand-green/12 border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 flex items-center justify-center text-brand-green mb-4 font-bold text-sm">성찬</div>
                  <h4 className="text-base font-bold text-brand-navy dark:text-brand-grey mb-2">성령을 통한 실제적 은혜 교제</h4>
                  <p className="text-xs text-brand-navy-light dark:text-brand-grey/80 leading-relaxed">
                    단순한 기념설이나 화체설을 엄격히 배격하고, 오직 성령의 실재적 능력으로 하늘 보좌에 계신 그리스도의 살과 피를 영적으로 깊이 수혈받는 기쁨의 식탁이자 성도 간의 우주적 가족연합 고백입니다.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. THIRD SUB-SECTION: 제3표지 - 신실한 권징 시행 (사랑의 치리) */}
        {/* ========================================================================= */}
        <div className="border-t border-brand-gold/10 pt-20 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative Bridge */}
            <motion.div
              initial={{ opacity: 0, x: isMobile ? 0 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">🛡️</span>
                <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">The Third Mark · Disciplina Ecclesiastica</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-brand-navy dark:text-brand-grey leading-snug">
                지키는 말씀:<br />
                <span className="text-brand-gold">신실한 권징과 치리</span>
              </h3>
              
              <div className="bg-brand-gold/5 dark:bg-[#2A1B12]/20 border-l-4 border-brand-gold/60 p-5 rounded-r-2xl italic text-sm text-brand-navy-light dark:text-brand-grey/90 leading-relaxed">
                &ldquo;권징은 교회의 뼈대를 지탱하는 **튼튼한 근육이자 영적 신경**이다. 권징이 상실된 교회는 형체는 있으나 전혀 움직이지 못하고 이내 썩어 들어가는 병든 몸과 같다.&rdquo; <br />
                <span className="block mt-2 font-semibold text-xs text-brand-gold">— 존 칼빈 (기독교 강요 4.12)</span>
              </div>

              <p className="text-sm md:text-base text-brand-navy-light dark:text-brand-grey/80 leading-relaxed">
                개혁주의에서 권징(Disciplina)은 미움과 벌이 아닌 **‘가장 높은 수준의 공교회적 형제 사랑’**입니다. 
                치리회의 신실한 보호 아래 성도들이 무분별한 누룩에 오염되지 않도록 돕고, 길 잃어 방황하는 형제들이 참되게 주님께 돌이키도록 보호하는 울타리입니다.
              </p>
            </motion.div>

            {/* Right Content - Three Biblical Purposes of Discipline */}
            <motion.div
              initial={{ opacity: 0, x: isMobile ? 0 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-7 space-y-5"
            >
              <div className="p-1 px-2 border-b border-brand-gold/15 mb-2 pb-3">
                <h4 className="text-xs uppercase font-extrabold tracking-widest text-brand-gold">신앙 선조들이 정초한 권징의 3대 영적 목적</h4>
              </div>

              <div className="space-y-4">
                {/* Purpose 1 */}
                <div data-glass className="relative flex gap-4 items-start border border-brand-gold/55 bg-[#F1E4D3] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#261A12]/70 dark:ring-white/8 p-5 rounded-2xl hover:border-brand-gold/40 transition-all duration-300">
                  <span data-glass className="relative p-2 bg-brand-gold/12 text-brand-gold rounded-lg border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 font-bold text-xs shrink-0">목적 1</span>
                  <div>
                    <h5 className="font-bold text-brand-navy dark:text-brand-grey text-sm md:text-base">삼위 하나님의 영광 수호 (Sol Deo Gloria)</h5>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                      구원받아 거룩한 백성이라 일컬어지는 신자들의 가혹한 탈선이나 악행이 세상 가운데 방치되어, 교회의 머리이신 주 예수 그리스도의 고귀한 영예와 거룩하신 성호가 수치를 당하지 않도록 예방합니다.
                    </p>
                  </div>
                </div>

                {/* Purpose 2 */}
                <div data-glass className="relative flex gap-4 items-start border border-brand-gold/55 bg-[#F1E4D3] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#261A12]/70 dark:ring-white/8 p-5 rounded-2xl hover:border-brand-gold/40 transition-all duration-300">
                  <span data-glass className="relative p-2 bg-brand-gold/12 text-brand-gold rounded-lg border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 font-bold text-xs shrink-0">목적 2</span>
                  <div>
                    <h5 className="font-bold text-brand-navy dark:text-brand-grey text-sm md:text-base">그리스도의 몸인 공동체의 거룩성 보존</h5>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                      &ldquo;적은 누룩이 온 덩어리에 퍼지느니라&rdquo;(고전 5:6) 하신 경고에 입각하여, 악한 영적 오염과 교리의 문란함이 무구한 성도들과 공교회 전체로 번져 연약한 양 떼들을 집단 고사시키는 파멸을 차단합니다.
                    </p>
                  </div>
                </div>

                {/* Purpose 3 */}
                <div data-glass className="relative flex gap-4 items-start border border-brand-gold/55 bg-[#F1E4D3] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#261A12]/70 dark:ring-white/8 p-5 rounded-2xl hover:border-brand-gold/40 transition-all duration-300">
                  <span data-glass className="relative p-2 bg-brand-gold/12 text-brand-gold rounded-lg border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 font-bold text-xs shrink-0">목적 3</span>
                  <div>
                    <h5 className="font-bold text-brand-navy dark:text-brand-grey text-sm md:text-base">범죄한 형제의 회개와 영혼의 구원 (회복)</h5>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                      권징의 최종 핵심은 배척이나 처벌이 아닙니다. 완악한 영혼이 치리의 아픔을 통해 자신을 직시하여 참된 통회와 자복에 이르게 하고, 영적 무기력과 멸망의 늪에서 구출하여 생명 가득한 성도의 사귐으로 온전히 영적 회복을 시키기 위함입니다 (마 18:15).
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. PASTORAL GUIDELINE: Reformational Warnings & pastoral discernment */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          data-glass className="rounded-3xl bg-brand-navy/88 dark:bg-[#3E291C]/88 backdrop-blur-xl backdrop-saturate-150 p-8 md:p-10 border border-white/20 ring-1 ring-inset ring-white/12 text-white shadow-lg relative overflow-hidden"
        >
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none" />
          
          <h4 className="text-lg md:text-2xl font-bold text-brand-gold mb-6 flex items-center gap-3">
            <svg className="w-7 h-7 shrink-0 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            역사적 개혁주의 전통에 따른 목회적 분별과 경계
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-sm leading-relaxed text-brand-grey/90">
            <div data-glass className="relative bg-white/8 p-5 rounded-2xl border border-white/20 ring-1 ring-inset ring-white/10 backdrop-blur-md">
              <h5 className="font-semibold text-brand-gold mb-2">💡 미신적 성찬 신앙의 배격</h5>
              <p className="text-brand-grey/80 text-xs">
                떡과 포도주 물질 자체에 마술적이고 신비한 힘이 깃든다고 믿는 가톨릭적 화체설을 철저히 배격합니다. 성찬은 오직 성도 개인의 회개와 신실한 &ldquo;믿음의 수찬&rdquo;을 통해서만 성령의 실제적 은혜가 영혼에 적용됩니다.
              </p>
            </div>
            
            <div data-glass className="relative bg-white/8 p-5 rounded-2xl border border-white/20 ring-1 ring-inset ring-white/10 backdrop-blur-md">
              <h5 className="font-semibold text-brand-gold mb-2">📡 인터넷 성찬식(비대면)의 거부</h5>
              <p className="text-brand-grey/80 text-xs">
                비대면 실시간 온라인 예배 송출은 특별 비상시국에 한정된 임시 허용일 뿐, 성찬을 컴퓨터나 액정 화면을 통해 비대면으로 시행하는 것은 불가합니다. 성찬은 반드시 모든 지체가 육체적으로 한 공간에 밀접히 모여 한 떡을 떼는 공적가족 연합의 고유 본질을 수반해야 합니다.
              </p>
            </div>

            <div data-glass className="relative bg-white/8 p-5 rounded-2xl border border-white/20 ring-1 ring-inset ring-white/10 backdrop-blur-md">
              <h5 className="font-semibold text-brand-gold mb-2">⚖️ 권징 남용 및 인권침해 배격</h5>
              <p className="text-brand-grey/80 text-xs">
                바른 권징은 중세 교회가 저질렀던 것과 같은 폭력이나 인권 유린, 사사로운 배척의 수단으로 변질되어서는 결코 안 됩니다. 성경의 규칙(마 18장)을 엄격히 수호하며, 당회의 공적 치리 질서 속에서 범죄한 양 떼를 치료하여 지켜내기 위한 순수한 헌신과 형제 사랑으로만 작동해야 합니다.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
