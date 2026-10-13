import { CatechismDocument } from '../types';

export const genevaCatechism: CatechismDocument = {
  slug: 'geneva',
  title: '제네바 요리문답',
  englishTitle: 'The Geneva Catechism (Le Catéchisme de Genève)',
  category: 'catechism',
  year: 'AD 1542/1545년',
  shortDescription: '종교개혁자 존 칼빈(John Calvin)이 제네바 교회와 성도들의 신앙 교육을 위해 4부(믿음·율법·기도·성례) 구조로 저술한 고전 요리문답',
  historicalContext:
    '1541년 제네바에 복귀한 장 칼뱅이 1542년 프랑스어로, 1545년 유럽 전역의 학자들과 교회를 위해 라틴어로 번역 출판한 교리문답입니다. 하이델베르크 요리문답과 웨스트민스터 요리문답의 직접적인 신학적 모태가 되었으며, 문답을 통해 어린 성도부터 장년에 이르기까지 신앙의 명료한 확신을 심어주도록 설계되었습니다.',
  themeColor: 'emerald',
  totalItems: 373,
  groupingType: 'topic',
  groups: [
    {
      groupIndex: 1,
      groupTitle: '제 1부: 믿음에 대하여 (사도신경 강해, 1문 ~ 130문)',
      itemRange: '1문 ~ 130문',
      items: [
        {
          number: 1,
          question: '사람 삶의 으뜸가는 목적은 무엇인가?',
          answer:
            '자신을 창조하신 하나님을 아는 것입니다.',
          proofTexts: [{ verse: '렘 9:23-24' }, { verse: '요 17:3' }],
        },
        {
          number: 2,
          question: '왜 그렇게 말하는가?',
          answer:
            '하나님께서 우리를 지으시고 이 세상에 두신 목적은 우리 안에서 영화롭게 되시기 위함이며, 우리의 생명은 하나님께로부터 시작되었으므로 마땅히 그분을 향해야 하기 때문입니다.',
          proofTexts: [{ verse: '롬 11:36' }, { verse: '고전 10:31' }],
        },
        {
          number: 3,
          question: '사람의 최고 행복은 무엇인가?',
          answer:
            '바로 하나님을 아는 것입니다.',
          proofTexts: [{ verse: '시 144:15' }, { verse: '요 17:3' }],
        },
        {
          number: 4,
          question: '하나님을 바르게 아는 것은 무엇인가?',
          answer:
            '하나님을 합당하게 영화롭게 하기 위하여 그분을 아는 것입니다.',
        },
        {
          number: 5,
          question: '하나님을 바르게 영화롭게 하는 방법은 무엇인가?',
          answer:
            '첫째, 우리의 모든 신뢰를 그분께 두는 것이요, 둘째, 그분의 계명에 순종하여 평생을 섬기는 것이요, 셋째, 모든 필요를 그분께 구하는 것이요, 넷째, 모든 선한 것들에 대하여 그분께 감사와 찬양을 돌리는 것입니다.',
        },
        {
          number: 8,
          question: '이 신앙고백(사도신경)을 요약하면 무엇인가?',
          answer:
            '성부 하나님과 우리를 창조하신 사역, 성자 예수 그리스도와 우리를 구속하신 사역, 그리고 성령 하나님과 우리를 성화시키시는 사역을 고백하는 것입니다.',
          proofTexts: [{ verse: '마 28:19' }],
        },
      ],
    },
    {
      groupIndex: 2,
      groupTitle: '제 2부: 율법에 대하여 (십계명 강해, 131문 ~ 232문)',
      itemRange: '131문 ~ 232문',
      items: [
        {
          number: 131,
          question: '하나님을 섬기는 바른 규칙은 무엇인가?',
          answer:
            '하나님께서 율법 안에 친히 규정하신 순종의 도리입니다.',
          proofTexts: [{ verse: '삼상 15:22' }, { verse: '신 12:32' }],
        },
        {
          number: 134,
          question: '십계명은 몇 부분으로 나뉘는가?',
          answer:
            '두 돌판으로 나뉩니다. 첫째 돌판은 하나님을 향한 예배와 사랑을 다루며(1~4계명), 둘째 돌판은 이웃을 향한 의무와 사랑을 다룹니다(5~10계명).',
          proofTexts: [{ verse: '마 22:37-40' }],
        },
        {
          number: 229,
          question: '율법은 우리에게 아무런 유익도 주지 못하는가?',
          answer:
            '그렇지 않습니다. 율법은 첫째로 우리의 죄와 무능력을 드러내어 그리스도께로 인도하고, 둘째로 의로운 삶의 모범과 규범이 되어 신자로 하여금 매일 거룩함을 추구하게 만듭니다.',
          proofTexts: [{ verse: '갈 3:24' }, { verse: '시 119:105' }],
        },
      ],
    },
    {
      groupIndex: 3,
      groupTitle: '제 3부: 기도에 대하여 (주기도문 강해, 233문 ~ 295문)',
      itemRange: '233문 ~ 295문',
      items: [
        {
          number: 233,
          question: '기도란 무엇인가?',
          answer:
            '기도는 하나님과의 거룩한 대화이며, 우리의 모든 마음과 필요를 그분께 솔직하게 토로하는 것입니다.',
          proofTexts: [{ verse: '시 62:8' }, { verse: '빌 4:6' }],
        },
        {
          number: 250,
          question: '우리는 누구의 이름으로 기도해야 하는가?',
          answer:
            '오직 우리 주 예수 그리스도의 이름으로만 기도해야 합니다. 그분만이 우리의 유일한 대제사장이요 중보자이시기 때문입니다.',
          proofTexts: [{ verse: '요 14:13-14' }, { verse: '딤전 2:5' }],
        },
        {
          number: 258,
          question: '기도의 모범은 무엇인가?',
          answer:
            '우리 주 예수 그리스도께서 제자들에게 친히 가르쳐 주신 주기도문입니다.',
          proofTexts: [{ verse: '마 6:9-13' }],
        },
      ],
    },
    {
      groupIndex: 4,
      groupTitle: '제 4부: 말씀과 성례에 대하여 (296문 ~ 373문)',
      itemRange: '296문 ~ 373문',
      items: [
        {
          number: 296,
          question: '성례란 무엇인가?',
          answer:
            '성례는 하나님께서 우리를 향해 베푸신 자비의 표식을 가시적으로 나타내시어 우리 믿음을 강하게 하시고, 우리로 하여금 감사를 고백하게 하시는 외적 표(Sign)이자 인(Seal)입니다.',
          proofTexts: [{ verse: '창 17:11' }, { verse: '롬 4:11' }],
        },
        {
          number: 310,
          question: '신약 교회에 주님께서 제정하신 성례는 몇 가지인가?',
          answer:
            '오직 세례와 주의 성찬 두 가지뿐입니다.',
          proofTexts: [{ verse: '마 28:19' }, { verse: '고전 11:23-26' }],
        },
        {
          number: 323,
          question: '세례의 의미는 무엇인가?',
          answer:
            '그리스도의 피로 죄 씻음을 받고 성령으로 거듭나 새 생명으로 그리스도와 연합되었음을 뜻합니다.',
          proofTexts: [{ verse: '행 22:16' }, { verse: '롬 6:3-4' }],
        },
        {
          number: 343,
          question: '성찬은 무엇을 나타내는가?',
          answer:
            '십자가에서 찢기신 그리스도의 몸과 흘리신 피가 우리 영혼의 참된 양식과 음료가 됨을 가시적으로 나타내며 보증합니다.',
          proofTexts: [{ verse: '요 6:55' }, { verse: '고전 10:16' }],
        },
      ],
    },
  ],
};
