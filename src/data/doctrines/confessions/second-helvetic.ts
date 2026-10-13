import { ConfessionDocument } from '../types';

export const secondHelveticConfession: ConfessionDocument = {
  slug: 'second-helvetic',
  title: '제2 스위스 신앙고백서',
  englishTitle: 'The Second Helvetic Confession (Confessio Helvetica Posterior)',
  category: 'confession',
  year: 'AD 1566년',
  shortDescription: '츠빙글리의 후계자 하인리히 불링거가 작성하여 스위스, 스코틀랜드, 헝가리, 프랑스 등 유럽 전역의 개혁교회가 수용한 30개 장의 종합 신앙고백',
  historicalContext:
    '1562년 취리히의 종교개혁자 하인리히 불링거(Heinrich Bullinger)가 개인적 신앙고백으로 작성하였다가, 1566년 팔츠의 선제후 프리드리히 3세의 요청으로 스위스 전 개혁교회와 제네바(칼빈의 후계자 베자)가 공인하고 출판하였습니다. 성경론에서 시작하여 교회와 국가에 이르는 개혁신학의 성숙한 체계를 30개 장으로 유려하게 서술하고 있습니다.',
  themeColor: 'cyan',
  totalChapters: 30,
  chapters: [
    {
      chapterNumber: 1,
      chapterTitle: '제 1장: 성경은 하나님의 참된 말씀이다',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 구약과 신약의 정경에 기록된 선지자들과 사도들의 글이 하나님의 참된 말씀이며 모든 신앙과 삶의 온전하고 충분한 권위를 지니고 있음을 믿고 가르칩니다. 하나님의 말씀 선포 또한 하나님의 말씀입니다.',
          proofTexts: [{ verse: '딤후 3:16-17' }, { verse: '살전 2:13' }],
        },
      ],
    },
    {
      chapterNumber: 2,
      chapterTitle: '제 2장: 성경의 해석과 교부들과 공회의 권위',
      articles: [
        {
          articleNumber: 1,
          content:
            '성경의 유일하고 참된 해석자는 성경 자신입니다. 우리는 고대 교부들의 주석과 공회의 결정을 존중하되, 오직 그것들이 성경과 온전히 일치할 때에만 받아들입니다.',
          proofTexts: [{ verse: '벧후 1:20-21' }],
        },
      ],
    },
    {
      chapterNumber: 3,
      chapterTitle: '제 3장: 하나님, 그분의 유일하심과 삼위일체',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님은 본질에 있어서 한 분이시며, 위격에 있어서 성부, 성자, 성령 삼위이십니다. 우리는 모든 다신론과 양태론, 삼신론의 이단을 배격합니다.',
          proofTexts: [{ verse: '신 6:4' }, { verse: '마 28:19' }],
        },
      ],
    },
    {
      chapterNumber: 4,
      chapterTitle: '제 4장: 우상과 형상 숭배의 금지',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님은 보이지 아니하시는 영이시므로, 어떠한 그림이나 조각상으로도 하나님을 형상화할 수 없으며 이를 예배의 수단으로 삼아서는 안 됩니다.',
          proofTexts: [{ verse: '출 20:4-5' }, { verse: '요 4:24' }],
        },
      ],
    },
    {
      chapterNumber: 5,
      chapterTitle: '제 5장: 오직 하나님만을 예배함과 유일한 중보자',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 오직 한 분 하나님만을 예배하며, 성인이나 천사에게 기도하지 않습니다. 하나님과 사람 사이의 유일한 중보자는 오직 예수 그리스도 한 분뿐이십니다.',
          proofTexts: [{ verse: '마 4:10' }, { verse: '딤전 2:5' }],
        },
      ],
    },
    {
      chapterNumber: 6,
      chapterTitle: '제 6장: 하나님의 섭리',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님은 모든 만물을 자신의 영원한 지혜와 전능하신 손길로 보존하시고 다스리십니다. 세상의 모든 사건은 그분의 섭리 안에 있습니다.',
          proofTexts: [{ verse: '시 115:3' }, { verse: '마 10:29-30' }],
        },
      ],
    },
    {
      chapterNumber: 7,
      chapterTitle: '제 7장: 만물의 창조와 천사들과 인간',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님은 모든 피조물을 선하게 지으셨으며, 인간을 자기 형상대로 창조하사 하나님과 교제하게 하셨습니다.',
        },
      ],
    },
    {
      chapterNumber: 8,
      chapterTitle: '제 8장: 인간의 타락과 죄, 원죄',
      articles: [
        {
          articleNumber: 1,
          content:
            '아담의 타락으로 인하여 모든 인간은 원죄의 부패에 물들었으며, 영적으로 완전히 죽은 상태가 되었습니다.',
          proofTexts: [{ verse: '창 3장' }, { verse: '롬 5:12' }],
        },
      ],
    },
    {
      chapterNumber: 9,
      chapterTitle: '제 9장: 자유의지와 인간의 무능력',
      articles: [
        {
          articleNumber: 1,
          content:
            '타락한 인간은 선을 행할 자유의지를 상실하였으며, 오직 성령으로 중생한 자만이 자원하여 하나님을 사랑하고 순종할 수 있습니다.',
          proofTexts: [{ verse: '요 8:34, 36' }, { verse: '빌 2:13' }],
        },
      ],
    },
    {
      chapterNumber: 10,
      chapterTitle: '제 10장: 하나님의 예정과 성도의 선택',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님은 창세 전에 자신의 기뻐하신 뜻대로 그리스도 안에서 성도들을 거저 구원하시기로 택하셨습니다. 우리는 그리스도 안에서 우리의 선택을 확신합니다.',
          proofTexts: [{ verse: '엡 1:4-5' }, { verse: '롬 8:29-30' }],
        },
      ],
    },
    {
      chapterNumber: 11,
      chapterTitle: '제 11장: 참 하나님이시요 참 사람이신 예수 그리스도',
      articles: [
        {
          articleNumber: 1,
          content:
            '예수 그리스도는 영원하신 하나님의 참 아들이시며, 동정녀 마리아에게서 나신 참 사람이십니다. 두 본성이 한 위격 안에서 연합되어 있습니다.',
          proofTexts: [{ verse: '요 1:14' }, { verse: '히 2:14-17' }],
        },
      ],
    },
    {
      chapterNumber: 12,
      chapterTitle: '제 12장: 하나님의 율법',
      articles: [
        {
          articleNumber: 1,
          content:
            '율법은 거룩하고 의롭고 선하나 우리를 구원하지 못하며 우리의 죄를 드러내어 그리스도께로 인도하는 몽학선생이 됩니다.',
          proofTexts: [{ verse: '롬 7:7, 12' }, { verse: '갈 3:24' }],
        },
      ],
    },
    {
      chapterNumber: 13,
      chapterTitle: '제 13장: 복음과 그리스도의 은혜',
      articles: [
        {
          articleNumber: 1,
          content:
            '복음은 예수 그리스도를 통하여 모든 믿는 자에게 거저 주시는 구원의 기쁜 소식입니다.',
          proofTexts: [{ verse: '롬 1:16-17' }, { verse: '막 1:15' }],
        },
      ],
    },
    {
      chapterNumber: 14,
      chapterTitle: '제 14장: 회개와 인간의 회심',
      articles: [
        {
          articleNumber: 1,
          content:
            '참된 회개는 죄를 진심으로 슬퍼하고 미워하여 하나님께로 돌이키며 새로운 삶을 추구하는 성령의 역사입니다.',
          proofTexts: [{ verse: '행 2:38' }, { verse: '고후 7:10' }],
        },
      ],
    },
    {
      chapterNumber: 15,
      chapterTitle: '제 15장: 믿음으로 말미암는 칭의',
      articles: [
        {
          articleNumber: 1,
          content:
            '사람은 자신의 행위나 공로로 의롭다 함을 얻는 것이 아니라, 오직 예수 그리스도의 피와 의를 믿음으로 값없이 의롭다 칭함을 받습니다.',
          proofTexts: [{ verse: '롬 3:24, 28' }, { verse: '갈 2:16' }],
        },
      ],
    },
    {
      chapterNumber: 16,
      chapterTitle: '제 16장: 믿음과 선행과 그 상급',
      articles: [
        {
          articleNumber: 1,
          content:
            '참된 믿음은 사랑으로 역사하여 선한 열매를 맺습니다. 선행은 칭의의 원인이 아니라 감사의 열매이며, 하나님은 은혜로 상급을 주십니다.',
          proofTexts: [{ verse: '갈 5:6' }, { verse: '엡 2:10' }],
        },
      ],
    },
    {
      chapterNumber: 17,
      chapterTitle: '제 17장: 거룩하고 보편적인 하나님의 교회',
      articles: [
        {
          articleNumber: 1,
          content:
            '교회는 창세로부터 세상 끝날까지 모든 성도들의 모임이며 그리스도의 신부요 몸입니다. 교회는 하나이며 거룩하고 보편적입니다.',
          proofTexts: [{ verse: '엡 1:22-23' }, { verse: '히 12:22-24' }],
        },
      ],
    },
    {
      chapterNumber: 18,
      chapterTitle: '제 18장: 교회의 직분자와 그 소명',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님은 교회를 돌보시기 위해 말씀과 성례를 맡은 사역자들을 세우십니다. 사역자들은 겸손히 양 무리를 섬겨야 합니다.',
        },
      ],
    },
    {
      chapterNumber: 19,
      chapterTitle: '제 19장: 교회의 성례',
      articles: [
        {
          articleNumber: 1,
          content:
            '성례는 하나님의 은혜의 약속을 나타내고 인치는 거룩한 표식입니다. 신약의 참된 성례는 세례와 성찬 두 가지뿐입니다.',
          proofTexts: [{ verse: '마 28:19' }, { verse: '고전 11:23-26' }],
        },
      ],
    },
    {
      chapterNumber: 20,
      chapterTitle: '제 20장: 거룩한 세례',
      articles: [
        {
          articleNumber: 1,
          content:
            '세례는 그리스도의 피로 죄 씻음 받고 하나님의 언약 백성이 되었음을 인치는 거룩한 예식입니다. 유아 세례 또한 성경적입니다.',
        },
      ],
    },
    {
      chapterNumber: 21,
      chapterTitle: '제 21장: 주님의 거룩한 성찬',
      articles: [
        {
          articleNumber: 1,
          content:
            '성찬에서 떡과 포도주는 그리스도의 몸과 피의 표이며, 우리는 믿음으로 성령을 통해 그리스도의 살과 피에 참되게 참여합니다.',
        },
      ],
    },
    {
      chapterNumber: 22,
      chapterTitle: '제 22장: 교회의 거룩한 집회와 예배',
      articles: [
        {
          articleNumber: 1,
          content:
            '성도들은 정기적으로 함께 모여 말씀을 듣고, 기도하며, 찬송하고, 성례에 참여해야 합니다. 모든 예배는 질서 있고 영적으로 드려져야 합니다.',
        },
      ],
    },
    {
      chapterNumber: 23,
      chapterTitle: '제 23장: 교회의 기도와 찬송',
      articles: [
        {
          articleNumber: 1,
          content:
            '기도는 성도가 하나님께 드리는 진실한 마음의 고백이며, 예배의 찬송은 하나님의 위대하심과 구원을 노래해야 합니다.',
        },
      ],
    },
    {
      chapterNumber: 24,
      chapterTitle: '제 24장: 주일과 절기',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 주의 부활을 기념하여 주일을 거룩하게 지키며, 그리스도의 성육신, 십자가, 부활, 승천, 성령강림을 감사함으로 기념합니다.',
        },
      ],
    },
    {
      chapterNumber: 25,
      chapterTitle: '제 25장: 금식과 절제',
      articles: [
        {
          articleNumber: 1,
          content:
            '금식은 자기 겸비와 간절한 기도를 위한 수단이며 결코 자기 의를 쌓는 수단이 되어서는 안 됩니다.',
        },
      ],
    },
    {
      chapterNumber: 26,
      chapterTitle: '제 26장: 교회의 권징',
      articles: [
        {
          articleNumber: 1,
          content:
            '권징은 교회의 순결을 보존하고 범죄한 형제를 회개케 하여 구원하기 위한 사랑의 훈련입니다.',
        },
      ],
    },
    {
      chapterNumber: 27,
      chapterTitle: '제 27장: 죽음과 영혼의 상태',
      articles: [
        {
          articleNumber: 1,
          content:
            '신자의 영혼은 죽음 즉시 그리스도와 함께 낙원에 거하며, 불신자의 영혼은 심판의 자리에 들어갑니다. 연옥 교리는 성경에 없습니다.',
        },
      ],
    },
    {
      chapterNumber: 28,
      chapterTitle: '제 28장: 육체의 부활과 최후 심판',
      articles: [
        {
          articleNumber: 1,
          content:
            '마지막 날에 모든 죽은 자가 육체로 부활하여 심판을 받을 것이며, 성도는 영원한 영광에 들어갈 것입니다.',
        },
      ],
    },
    {
      chapterNumber: 29,
      chapterTitle: '제 29장: 결혼과 가정생활',
      articles: [
        {
          articleNumber: 1,
          content:
            '결혼은 하나님께서 제정하신 거룩한 제도이며 한 남자와 한 여자의 순결한 연합입니다.',
        },
      ],
    },
    {
      chapterNumber: 30,
      chapterTitle: '제 30장: 국가의 통치자와 위정자',
      articles: [
        {
          articleNumber: 1,
          content:
            '국가 정부는 하나님의 종으로서 공의와 평화를 유지할 책임을 가지며, 성도는 양심의 자유와 복음의 진리를 지키며 위정자에게 순종해야 합니다.',
        },
      ],
    },
  ],
};
