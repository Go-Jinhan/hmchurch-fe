import { ConfessionDocument } from '../types';

export const belgicConfession: ConfessionDocument = {
  slug: 'belgic',
  title: '벨직 신앙고백서',
  englishTitle: 'The Belgic Confession (Confessio Belgica)',
  category: 'confession',
  year: 'AD 1561년',
  shortDescription: '하이델베르크 요리문답, 도르트 신조와 함께 개혁교회의 "세 일치신조(Three Forms of Unity)"를 이루는 37개 조항의 유서 깊은 신앙고백',
  historicalContext:
    '1561년 네덜란드 저지대 지역(현 벨기에 및 네덜란드)의 개혁교회 목회자 귀도 드 브레(Guido de Brès)가 스페인 펠리페 2세의 가혹한 박해 속에서 개혁신앙이 반역이나 이단이 아니라 성경과 고대 보편 교회의 순전한 신앙임을 변증하기 위해 작성하였습니다. 1618-1619년 도르트 총회에서 공식 채택되어 대륙 개혁교회의 기본 신앙 헌법으로 지금까지 이어져 오고 있습니다.',
  themeColor: 'amber',
  totalChapters: 37,
  chapters: [
    {
      chapterNumber: 1,
      chapterTitle: '제 1조: 유일하신 하나님에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 모두 마음으로 믿고 입으로 고백하기를, 단순하고 영적인 본질을 지니신 오직 한 분 하나님이 계시다는 사실입니다. 그분은 영원하시며, 이해할 수 없으시고, 보이지 아니하시며, 변함이 없으시고, 무한하시며, 전능하시고, 지극히 지혜로우시며, 공의로우시고, 선하시며, 모든 선한 것들의 넘치는 원천이십니다.',
          proofTexts: [{ verse: '엡 4:6' }, { verse: '신 6:4' }, { verse: '딤전 1:17' }, { verse: '요 4:24' }],
        },
      ],
    },
    {
      chapterNumber: 2,
      chapterTitle: '제 2조: 하나님을 아는 지식의 수단에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 두 가지 수단으로 하나님을 압니다. 첫째는 우주의 창조와 보존과 통치로 말미암습니다. 우주는 우리 눈앞에 펼쳐진 지극히 아름다운 책과 같아서 크고 작은 모든 피조물이 하나님의 보이지 아니하는 영원하신 능력과 신성을 증거합니다(롬 1:20). 둘째로 하나님은 그분의 거룩하고 신적인 말씀(성경)을 통하여 이 세상에서 그분의 영광과 우리의 구원에 필요한 만큼 자신을 훨씬 더 분명하고 온전하게 우리에게 알리십니다.',
          proofTexts: [{ verse: '시 19:1-4' }, { verse: '롬 1:20' }, { verse: '딤후 3:15-17' }],
        },
      ],
    },
    {
      chapterNumber: 3,
      chapterTitle: '제 3조: 기록된 하나님의 말씀에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 이 하나님의 말씀이 사람의 뜻으로 난 것이 아니라, 하나님의 거룩한 사람들이 성령의 감동하심을 받아 말한 것임을 고백합니다. 그 후 하나님께서는 우리와 우리의 구원을 돌보시는 특별한 배려로 그분의 종들인 선지자들과 사도들에게 이 계시된 말씀을 기록하도록 명하셨으며, 친히 두 돌판에 기록하기도 하셨습니다. 그러므로 우리는 이 기록들을 거룩하고 신적인 성경이라고 부릅니다.',
          proofTexts: [{ verse: '벧후 1:21' }, { verse: '출 24:4' }, { verse: '딤후 3:16' }],
        },
      ],
    },
    {
      chapterNumber: 4,
      chapterTitle: '제 4조: 정경에 대하여 (구약 39권과 신약 27권)',
      articles: [
        {
          articleNumber: 1,
          content:
            '성경은 구약 39권과 신약 27권, 총 66권의 정경으로 이루어져 있습니다. 이 책들은 교회가 믿고 실천하는 모든 진리의 유일하고 확고한 기초입니다.',
        },
      ],
    },
    {
      chapterNumber: 5,
      chapterTitle: '제 5조: 성경의 권위에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 이 모든 책들을 거룩하고 정경으로 받아들입니다. 교회가 이를 받아들이고 인정했기 때문만이 아니라, 무엇보다 성령께서 우리 마음속에서 이 책들이 하나님께로부터 온 것임을 증거하시기 때문이며, 성경에 기록된 일들이 실제로 이루어짐을 통해 스스로 그 신적 권위를 입증하기 때문입니다.',
          proofTexts: [{ verse: '고전 2:10-14' }, { verse: '요일 5:6' }],
        },
      ],
    },
    {
      chapterNumber: 6,
      chapterTitle: '제 6조: 정경과 외경의 차이에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 거룩한 책들과 외경(Apocrypha)을 구별합니다. 교회는 외경을 읽고 교훈을 얻을 수는 있으나, 신앙과 종교의 교리를 확립하거나 정경의 권위를 손상시키는 근거로 삼을 수 없습니다.',
        },
      ],
    },
    {
      chapterNumber: 7,
      chapterTitle: '제 7조: 성경의 완전성과 충족성에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 이 성경이 하나님의 뜻 전체를 온전히 담고 있으며, 사람이 구원을 얻기 위해 믿어야 할 모든 것을 충족하게 가르치고 있음을 믿습니다. 어떤 인간의 글이나 전통이나 관습이나 공회의 결정이라 할지라도 성경의 진리와 동일한 권위를 가질 수 없습니다.',
          proofTexts: [{ verse: '갈 1:8' }, { verse: '계 22:18-19' }, { verse: '딤후 3:16-17' }],
        },
      ],
    },
    {
      chapterNumber: 8,
      chapterTitle: '제 8조: 삼위일체 하나님에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '이 진리와 하나님의 말씀에 따라 우리는 한 본질(one essence) 안에 세 위격(three persons)으로 계시는 오직 한 하나님을 믿습니다. 성부, 성자, 성령은 영원부터 구별되시나 결코 분리되거나 나뉘지 아니하십니다.',
          proofTexts: [{ verse: '마 28:19' }, { verse: '고후 13:13' }, { verse: '요일 5:7' }],
        },
      ],
    },
    {
      chapterNumber: 9,
      chapterTitle: '제 9조: 삼위일체 교리의 성경적 증거와 역사적 신조',
      articles: [
        {
          articleNumber: 1,
          content:
            '이 교리는 성경의 수많은 증언에서 명백히 드러나며, 우리는 사도신경, 니케아 신경, 아타나시우스 신경 등 고대 공회가 성경에 따라 확립한 정통 신조들을 기꺼이 받아들입니다.',
        },
      ],
    },
    {
      chapterNumber: 10,
      chapterTitle: '제 10조: 예수 그리스도의 참되시고 영원하신 신성에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 예수 그리스도께서 그분의 신성에 따라 하나님의 독생자이시며, 피조되지 아니하시고 만세 전에 성부에게서 나신 참 하나님이심을 믿습니다.',
          proofTexts: [{ verse: '요 1:1-3' }, { verse: '골 1:15-17' }, { verse: '히 1:2-3' }],
        },
      ],
    },
    {
      chapterNumber: 11,
      chapterTitle: '제 11조: 성령의 참되시고 영원하신 신성에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 성령께서 영원부터 성부와 성자에게서 나오시며, 만들어지거나 창조되지 않으시고 성부와 성자와 동일한 본질과 위엄과 영광을 지니신 참 하나님이심을 믿습니다.',
          proofTexts: [{ verse: '행 5:3-4' }, { verse: '고전 3:16' }],
        },
      ],
    },
    {
      chapterNumber: 12,
      chapterTitle: '제 12조: 만물의 창조와 천사들에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '성부 하나님께서는 그분의 말씀 곧 성자를 통하여 무(無)에서 천지만물을 창조하셨으며, 천사들을 창조하사 섬기도록 하셨습니다. 타락한 악령들은 하나님과 교회를 대적하여 파멸에 이르렀습니다.',
          proofTexts: [{ verse: '창 1:1' }, { verse: '골 1:16' }, { verse: '벧후 2:4' }],
        },
      ],
    },
    {
      chapterNumber: 13,
      chapterTitle: '제 13조: 하나님의 섭리에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님께서는 만물을 창조하신 후 방치하지 않으시고, 그분의 거룩한 뜻에 따라 모든 것을 보존하시고 다스리십니다. 세상의 어떠한 일도 하나님의 작정과 섭리 밖에서 우연히 일어나는 것은 없습니다. 그러나 하나님은 결코 죄의 조성자가 아니십니다.',
          proofTexts: [{ verse: '시 104:27-30' }, { verse: '마 10:29-30' }, { verse: '롬 8:28' }],
        },
      ],
    },
    {
      chapterNumber: 14,
      chapterTitle: '제 14조: 인간의 창조와 타락, 무능력에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님은 흙으로 사람을 자기 형상대로 창조하사 의롭고 거룩하게 하셨으나, 인간은 마귀의 꾐에 빠져 불순종함으로 스스로를 타락시키고 전적으로 부패하여 모든 영적 능력을 상실하였습니다.',
          proofTexts: [{ verse: '창 1:26-27' }, { verse: '창 3:1-7' }, { verse: '롬 5:12' }],
        },
      ],
    },
    {
      chapterNumber: 15,
      chapterTitle: '제 15조: 원죄에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '아담의 불순종으로 인하여 원죄가 온 인류에게 전가되었습니다. 원죄는 인간 본성의 유전적인 부패이며, 태어나는 모든 사람을 하나님 앞에서 정죄 아래 두는 가증한 것입니다.',
          proofTexts: [{ verse: '시 51:5' }, { verse: '롬 3:10-18' }, { verse: '엡 2:3' }],
        },
      ],
    },
    {
      chapterNumber: 16,
      chapterTitle: '제 16조: 영원한 선택에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '아담의 모든 후손이 멸망에 빠졌을 때, 하나님께서는 자비와 공의를 나타내셨습니다. 그분은 창세 전에 택하신 자들을 거저 주시는 자비로 그리스도 안에서 구원하셨으며(자비), 나머지는 그들의 죄 가운데 내버려두어 심판을 받게 하셨습니다(공의).',
          proofTexts: [{ verse: '롬 9:11-23' }, { verse: '엡 1:4-5' }],
        },
      ],
    },
    {
      chapterNumber: 17,
      chapterTitle: '제 17조: 타락한 인간의 회복과 원시복음(창 3:15)에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '인간이 두려움에 떨며 도망하였을 때, 자비로우신 하나님께서는 여자의 후손을 보내어 뱀의 머리를 상하게 하실 것을 약속하심으로 그들을 찾아오시고 위로하셨습니다.',
          proofTexts: [{ verse: '창 3:15' }, { verse: '히 2:14' }],
        },
      ],
    },
    {
      chapterNumber: 18,
      chapterTitle: '제 18조: 예수 그리스도의 성육신에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님께서는 정하신 때에 독생자를 보내사 동정녀 마리아의 몸에서 성령의 능력으로 참된 인간 본성을 취하게 하셨습니다. 그리스도는 참 다윗의 자손이 되셨습니다.',
          proofTexts: [{ verse: '갈 4:4' }, { verse: '눅 1:35' }, { verse: '요 1:14' }],
        },
      ],
    },
    {
      chapterNumber: 19,
      chapterTitle: '제 19조: 그리스도의 한 위격 안의 두 본성의 연합에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '그리스도의 신성과 인성은 한 위격 안에서 결코 나뉘지 않게 결합되어 있습니다. 신성은 창조되지 아니하고 영원하며, 인성은 몸과 영혼을 지닌 유한한 본성입니다. 이 두 본성은 고유한 속성을 온전히 유지합니다.',
          proofTexts: [{ verse: '골 2:9' }, { verse: '롬 1:3-4' }],
        },
      ],
    },
    {
      chapterNumber: 20,
      chapterTitle: '제 20조: 그리스도 안에서 나타난 하나님의 공의와 자비에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님께서는 자신의 아들을 우리 대신 죄의 형벌을 받게 하심으로 엄격한 공의를 만족시키셨고, 동시에 죄인들을 무한한 사랑으로 용서하심으로 놀라운 자비를 베푸셨습니다.',
          proofTexts: [{ verse: '롬 3:25-26' }, { verse: '요일 4:9-10' }],
        },
      ],
    },
    {
      chapterNumber: 21,
      chapterTitle: '제 21조: 우리 대제사장이신 그리스도의 속죄에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '예수 그리스도는 멜기세덱의 반차를 따른 영원한 대제사장이십니다. 그분은 십자가 위에서 자신을 단번에 거룩한 제물로 드리사 하나님의 진노를 온전히 달래셨습니다.',
          proofTexts: [{ verse: '히 7:26-28' }, { verse: '사 53:5' }, { verse: '고후 5:21' }],
        },
      ],
    },
    {
      chapterNumber: 22,
      chapterTitle: '제 22조: 믿음으로 말미암는 칭의에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '성령께서는 우리 마음에 참된 믿음을 일으키셔서 그리스도와 그분의 모든 은덕을 영접하게 하십니다. 믿음은 수단에 불과하며, 오직 그리스도의 의가 우리에게 전가되어 의롭다 하심을 받습니다.',
          proofTexts: [{ verse: '롬 3:28' }, { verse: '갈 2:16' }, { verse: '빌 3:9' }],
        },
      ],
    },
    {
      chapterNumber: 23,
      chapterTitle: '제 23조: 하나님 앞에서의 우리의 칭의에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리의 의는 오직 예수 그리스도의 피로 인한 죄 사함과 그분의 완전한 순종에 기초합니다. 우리는 자신의 공로나 선행에 의지하지 않고 오직 은혜로 담대히 하나님 앞에 나아갑니다.',
          proofTexts: [{ verse: '시 32:1-2' }, { verse: '롬 4:6-8' }, { verse: '고전 1:30' }],
        },
      ],
    },
    {
      chapterNumber: 24,
      chapterTitle: '제 24조: 성화와 선행에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '참된 믿음은 사람을 결코 나태하게 만들지 않고, 감사함으로 하나님의 계명에 순종하는 선행을 맺게 합니다. 그러나 선행이 칭의의 근거가 되는 것은 결코 아닙니다.',
          proofTexts: [{ verse: '약 2:17-26' }, { verse: '갈 5:6' }, { verse: '엡 2:10' }],
        },
      ],
    },
    {
      chapterNumber: 25,
      chapterTitle: '제 25조: 율법의 의식적 규례 폐지와 그리스도의 성취에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '구약의 제사와 예표와 그림자들은 그리스도의 오심으로 완전히 성취되어 폐지되었습니다. 그러나 그 진리와 실체는 그리스도 안에서 우리에게 남아 있으며, 도덕법은 여전히 순종의 표준입니다.',
          proofTexts: [{ verse: '골 2:17' }, { verse: '히 10:1' }, { verse: '롬 10:4' }],
        },
      ],
    },
    {
      chapterNumber: 26,
      chapterTitle: '제 26조: 유일한 중보자이신 그리스도에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 하나님과 사람 사이의 유일한 중보자이신 예수 그리스도 외에 다른 어떠한 성인이나 천사에게 기도하거나 의지해서는 안 됩니다. 그분만이 우리를 온전히 동정하시며 대언하십니다.',
          proofTexts: [{ verse: '딤전 2:5' }, { verse: '요일 2:1' }, { verse: '히 4:14-16' }],
        },
      ],
    },
    {
      chapterNumber: 27,
      chapterTitle: '제 27조: 보편적 그리스도의 교회에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '우리는 세상 시작부터 끝날까지 예수 그리스도의 보배로운 피로 씻음 받고 거룩하게 된 참된 신자들의 거룩한 회중인 오직 하나의 보편적 교회가 있음을 믿습니다.',
          proofTexts: [{ verse: '엡 1:22-23' }, { verse: '고전 12:13' }, { verse: '마 16:18' }],
        },
      ],
    },
    {
      chapterNumber: 28,
      chapterTitle: '제 28조: 참된 교회에 연합할 의무에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '교회 밖에는 구원이 없으므로, 어떤 사람도 신분이나 직위와 상관없이 교회로부터 분리되어 홀로 살아서는 안 됩니다. 모든 사람은 참된 지역교회에 가입하여 교제하고 권징에 복종해야 합니다.',
          proofTexts: [{ verse: '히 10:25' }, { verse: '행 2:42' }, { verse: '시 22:22' }],
        },
      ],
    },
    {
      chapterNumber: 29,
      chapterTitle: '제 29조: 참된 교회와 거짓 교회의 표지에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '참된 교회의 세 가지 표지는 다음과 같습니다: 1) 순수한 복음의 말씀 전파, 2) 그리스도께서 제정하신 성례의 순결한 시행, 3) 죄를 교정하고 치리하는 성경적 권징의 신실한 시행입니다. 교회의 유일한 머리는 예수 그리스도이십니다.',
          proofTexts: [{ verse: '요 10:27' }, { verse: '갈 1:8-9' }, { verse: '고전 11:23-26' }, { verse: '마 18:15-18' }],
        },
      ],
    },
    {
      chapterNumber: 30,
      chapterTitle: '제 30조: 교회의 정치와 직분자들에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '교회는 주께서 세우신 영적 질서에 따라 목사, 장로, 집사로 다스려져야 합니다. 이 직분자들은 순수한 교리를 지키고, 교회를 돌보며, 가난한 자들을 구제합니다.',
          proofTexts: [{ verse: '딤전 3:1-13' }, { verse: '딛 1:5-9' }, { verse: '행 6:1-6' }],
        },
      ],
    },
    {
      chapterNumber: 31,
      chapterTitle: '제 31조: 직분자의 부르심과 사역에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '직분자들은 합법적인 교회의 선거와 소명을 통해 세워져야 합니다. 목사들은 어느 곳에서 사역하든지 동등한 권위와 권능을 가지며, 장로와 집사 또한 각자의 직무에 충실해야 합니다.',
          proofTexts: [{ verse: '고전 4:1' }, { verse: '딤전 5:17' }, { verse: '히 13:17' }],
        },
      ],
    },
    {
      chapterNumber: 32,
      chapterTitle: '제 32조: 교회의 질서와 권징에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '교회의 치리회는 질서와 평화를 유지하기 위해 규칙을 제정할 수 있으나, 하나님의 말씀에 어긋나거나 양심을 속박하는 규정을 결코 만들어서는 안 되며 오직 성경에 일치해야 합니다.',
          proofTexts: [{ verse: '고전 14:40' }, { verse: '골 2:20-23' }],
        },
      ],
    },
    {
      chapterNumber: 33,
      chapterTitle: '제 33조: 성례에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '성례는 하나님께서 우리의 연약함을 도우사 그분의 약속을 보증하시고 우리 믿음을 인치기 위해 제정하신 거룩하고 가시적인 표요 인입니다. 성례 자체에 은혜가 내재하는 것이 아니라 그리스도와 성령으로 말미암아 효력이 있습니다.',
          proofTexts: [{ verse: '창 17:11' }, { verse: '롬 4:11' }, { verse: '고전 10:16' }],
        },
      ],
    },
    {
      chapterNumber: 34,
      chapterTitle: '제 34조: 거룩한 세례에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '세례는 예수 그리스도의 피와 성령으로 우리의 죄가 씻김을 받고 새 생명으로 거듭남을 인치는 표입니다. 신자의 자녀들 역시 언약의 백성이므로 세례를 받아야 합니다.',
          proofTexts: [{ verse: '마 28:19' }, { verse: '행 2:38-39' }, { verse: '골 2:11-12' }],
        },
      ],
    },
    {
      chapterNumber: 35,
      chapterTitle: '제 35조: 우리 주 예수 그리스도의 성찬에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '성찬은 이미 중생하여 교회의 지체가 된 자들을 영적으로 양육하시기 위해 그리스도께서 친히 제정하신 만찬입니다. 우리는 믿음으로 떡과 포도주를 먹고 마심으로써 그리스도의 살과 피에 영적으로 참예합니다.',
          proofTexts: [{ verse: '고전 11:23-29' }, { verse: '요 6:53-56' }],
        },
      ],
    },
    {
      chapterNumber: 36,
      chapterTitle: '제 36조: 국가 위정자(정부)에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '하나님께서는 인간의 타락과 무질서를 막으시기 위해 칼의 권세를 가진 정부와 위정자를 세우셨습니다. 국가 권력은 사회의 공공질서를 유지하고 참된 예배와 복음 전파를 보호할 책임이 있으며, 성도는 말씀에 어긋나지 않는 한 위정자에게 복종하고 기도해야 합니다.',
          proofTexts: [{ verse: '롬 13:1-7' }, { verse: '딤전 2:1-2' }, { verse: '벧전 2:13-14' }],
        },
      ],
    },
    {
      chapterNumber: 37,
      chapterTitle: '제 37조: 최후의 심판과 육체의 부활에 대하여',
      articles: [
        {
          articleNumber: 1,
          content:
            '주께서 정하신 때에 예수 그리스도께서 하늘로부터 영광 중에 가시적으로 다시 오실 것입니다. 모든 죽은 자가 부활하여 심판대 앞에 설 것이며, 불신자는 영벌에, 성도는 영원한 영광과 새 하늘과 새 땅의 안식에 들어갈 것입니다. 아멘, 주 예수여 오시옵소서!',
          proofTexts: [{ verse: '마 25:31-46' }, { verse: '고후 5:10' }, { verse: '계 20:11-15' }, { verse: '계 22:20' }],
        },
      ],
    },
  ],
};
