import { CreedDocument } from '../types';

export const apostlesCreed: CreedDocument = {
  slug: 'apostles',
  title: '사도신경',
  englishTitle: "The Apostles' Creed",
  category: 'creed',
  year: '서기 2세기~8세기 확립',
  shortDescription: '기독교 신앙의 가장 기초적이고 표준적인 신앙고백',
  historicalContext:
    '초대교회의 세례 고백에서 유래하여 사도들의 핵심 신앙을 삼위일체 하나님 중심(성부, 성자, 성령)으로 요약한 기독교의 가장 보편적인 신경입니다.',
  content: `전능하사 천지를 만드신 하나님 아버지를 내가 믿사오며,
그 외아들 우리 주 예수 그리스도를 믿사오니,
이는 성령으로 잉태하사 동정녀 마리아에게 나시고,
본디오 빌라도에게 고난을 받으사, 십자가에 못 박혀 죽으시고,
장사한 지 사흘 만에 죽은 자 가운데서 다시 살아나시며,
하늘에 오르사, 전능하신 하나님 아버지 우편에 앉아 계시다가,
저리로서 산 자와 죽은 자를 심판하러 오시리라.

내가 성령을 믿사오며,
거룩한 공회와, 성도가 서로 교통하는 것과,
죄를 사하여 주시는 것과,
몸이 다시 사는 것과,
영원히 사는 것을 믿사옵나이다. 아멘.`,
  sections: [
    {
      subtitle: '제1부: 하나님 아버지와 우리의 창조',
      content: '전능하사 천지를 만드신 하나님 아버지를 내가 믿사오며,',
    },
    {
      subtitle: '제2부: 하나님의 아들과 우리의 구속',
      content: `그 외아들 우리 주 예수 그리스도를 믿사오니,
이는 성령으로 잉태하사 동정녀 마리아에게 나시고,
본디오 빌라도에게 고난을 받으사, 십자가에 못 박혀 죽으시고,
장사한 지 사흘 만에 죽은 자 가운데서 다시 살아나시며,
하늘에 오르사, 전능하신 하나님 아버지 우편에 앉아 계시다가,
저리로서 산 자와 죽은 자를 심판하러 오시리라.`,
    },
    {
      subtitle: '제3부: 성령 하나님과 우리의 성화',
      content: `내가 성령을 믿사오며,
거룩한 공회와, 성도가 서로 교통하는 것과,
죄를 사하여 주시는 것과,
몸이 다시 사는 것과,
영원히 사는 것을 믿사옵나이다. 아멘.`,
    },
  ],
  latinText: `Credo in Deum Patrem omnipotentem, Creatorem caeli et terrae.
Et in Iesum Christum, Filium eius unicum, Dominum nostrum,
qui conceptus est de Spiritu Sancto, natus ex Maria Virgine,
passus sub Pontio Pilato, crucifixus, mortuus, et sepultus,
descendit ad inferos, tertia die resurrexit a mortuis,
ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis,
inde venturus est iudicare vivos et mortuos.

Credo in Spiritum Sanctum,
sanctam Ecclesiam catholicam, sanctorum communionem,
remissionem peccatorum,
carnis resurrectionem,
vitam aeternam. Amen.`,
  englishText: `I believe in God, the Father Almighty, Maker of heaven and earth.
And in Jesus Christ, His only Son, our Lord;
who was conceived by the Holy Spirit, born of the Virgin Mary,
suffered under Pontius Pilate, was crucified, dead, and buried;
He descended into hell; the third day He rose again from the dead;
He ascended into heaven, and sits at the right hand of God the Father Almighty;
from thence He shall come to judge the quick and the dead.

I believe in the Holy Spirit;
the holy catholic Church; the communion of saints;
the forgiveness of sins;
the resurrection of the body;
and the life everlasting. Amen.`,
};
