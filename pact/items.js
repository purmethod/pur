// pure pact: the statements and the page texts in six languages.
// statements are arrays (six languages) or {m, f, c}: what a man answers, what a woman answers, the shared line in the comparison.
// order matters: answers travel in the link as one digit per statement, in this order.
// add new statements only at the end of an area's list and bump VERSION in app.js if you ever reorder.
window.PACT = {
 "langs": [
  "en",
  "de",
  "fr",
  "es",
  "ar",
  "ru"
 ],
 "scale": [
  [
   "need it",
   "brauche ich",
   "indispensable",
   "imprescindible",
   "ضروري لي",
   "обязательно"
  ],
  [
   "want it",
   "will ich",
   "je veux",
   "lo quiero",
   "أريده",
   "хочу"
  ],
  [
   "don't mind",
   "egal",
   "peu importe",
   "me da igual",
   "لا يهم",
   "неважно"
  ],
  [
   "don't want it",
   "will ich nicht",
   "je ne veux pas",
   "no lo quiero",
   "لا أريده",
   "не хочу"
  ]
 ],
 "areas": [
  {
   "id": "intent",
   "t": [
    "what i am looking for",
    "was ich suche",
    "ce que je cherche",
    "lo que busco",
    "ما الذي أبحث عنه",
    "что я ищу"
   ],
   "note": [
    "most relationships break on what nobody said at the start. say it here.",
    "die meisten beziehungen zerbrechen an dem, was am anfang keiner gesagt hat. sag es hier.",
    "la plupart des relations se brisent sur ce que personne n'a dit au début. dis-le ici.",
    "la mayoría de las relaciones se rompen por lo que nadie dijo al principio. dilo aquí.",
    "تنكسر معظم العلاقات بسبب ما لم يقله أحد في البداية. قله هنا.",
    "большинство отношений ломается на том, чего никто не сказал в начале. скажи это здесь."
   ],
   "items": [
    [
     "marrying within the next three years",
     "in den nächsten drei jahren heiraten",
     "nous marier dans les trois prochaines années",
     "casarnos en los próximos tres años",
     "الزواج خلال السنوات الثلاث القادمة",
     "пожениться в ближайшие три года"
    ],
    [
     "my goal is to be with one partner for life",
     "mein ziel ist es, für immer mit einem partner zusammen zu sein",
     "mon but est de partager ma vie avec un seul partenaire, pour toujours",
     "mi objetivo es estar con una sola pareja para toda la vida",
     "هدفي أن أكون مع شريك واحد مدى الحياة",
     "моя цель: быть с одним партнёром на всю жизнь"
    ],
    [
     "getting to know each other really well before we commit",
     "uns richtig gut kennenlernen, bevor wir uns festlegen",
     "apprendre à vraiment bien nous connaître avant de nous engager",
     "conocernos de verdad antes de comprometernos",
     "أن نتعرّف على بعضنا جيدًا قبل أن نلتزم",
     "по-настоящему хорошо узнать друг друга, прежде чем связать себя обязательствами"
    ],
    [
     "saying early and clearly what i want from us",
     "früh und klar sagen, was ich von uns will",
     "dire tôt et clairement ce que j'attends de nous",
     "decir pronto y con claridad lo que quiero de nosotros",
     "أن أقول مبكرًا وبوضوح ما أنتظره منا",
     "рано и ясно сказать, чего я жду от нас"
    ]
   ]
  },
  {
   "id": "values",
   "t": [
    "what matters to me",
    "was mir wichtig ist",
    "ce qui compte pour moi",
    "lo que me importa",
    "ما يهمني",
    "что для меня важно"
   ],
   "items": [
    [
     "complete honesty, even when it hurts",
     "volle ehrlichkeit, auch wenn sie wehtut",
     "une honnêteté totale, même quand elle fait mal",
     "sinceridad total, aunque duela",
     "صدق كامل، حتى عندما يؤلم",
     "полная честность, даже когда больно"
    ],
    [
     "a shared goal for the next five years",
     "ein gemeinsames ziel für die nächsten fünf jahre",
     "un objectif commun pour les cinq prochaines années",
     "una meta común para los próximos cinco años",
     "هدف مشترك للسنوات الخمس القادمة",
     "общая цель на ближайшие пять лет"
    ],
    [
     "faith or spirituality as part of our life",
     "glaube oder spiritualität als teil unseres lebens",
     "la foi ou la spiritualité dans notre vie",
     "la fe o la espiritualidad como parte de nuestra vida",
     "الإيمان أو الروحانية جزء من حياتنا",
     "вера или духовность как часть нашей жизни"
    ],
    [
     "both of us looking after our health and body",
     "dass wir beide auf gesundheit und körper achten",
     "que nous prenions tous les deux soin de notre santé et de notre corps",
     "que los dos cuidemos la salud y el cuerpo",
     "أن يهتم كلانا بالصحة والجسد",
     "чтобы мы оба заботились о здоровье и теле"
    ],
    [
     "both of us working on ourselves: learning, training, growing",
     "dass wir beide an uns arbeiten: lernen, trainieren, wachsen",
     "que nous travaillions tous les deux sur nous-mêmes : apprendre, s'entraîner, grandir",
     "que los dos trabajemos en nosotros: aprender, entrenar, crecer",
     "أن يعمل كلانا على نفسه: تعلّم وتدريب ونمو",
     "чтобы мы оба работали над собой: учились, тренировались, росли"
    ],
    [
     "close contact with both our families",
     "enger kontakt zu unseren beiden familien",
     "un contact étroit avec nos deux familles",
     "contacto cercano con nuestras dos familias",
     "تواصل قريب مع عائلتينا",
     "тесный контакт с обеими нашими семьями"
    ]
   ]
  },
  {
   "id": "loyalty",
   "t": [
    "loyalty",
    "treue",
    "fidélité",
    "fidelidad",
    "الإخلاص",
    "верность"
   ],
   "items": [
    [
     "being exclusive: only the two of us, in body and heart",
     "exklusiv sein: nur wir zwei, körperlich und emotional",
     "être exclusifs : seulement nous deux, de corps et de cœur",
     "ser exclusivos: solo nosotros dos, en cuerpo y corazón",
     "الحصرية: نحن الاثنان فقط، جسدًا وقلبًا",
     "эксклюзивность: только мы вдвоём, телом и сердцем"
    ],
    [
     "staying in touch with exes",
     "kontakt zu ex-partnern halten",
     "garder le contact avec ses ex",
     "seguir en contacto con ex parejas",
     "البقاء على تواصل مع الشركاء السابقين",
     "общаться с бывшими"
    ],
    [
     "close friendships with the other sex",
     "enge freundschaften mit dem anderen geschlecht",
     "des amitiés proches avec l'autre sexe",
     "amistades cercanas con el otro sexo",
     "صداقات قريبة مع الجنس الآخر",
     "близкая дружба с противоположным полом"
    ],
    [
     "flirting with other people",
     "mit anderen flirten",
     "flirter avec d'autres personnes",
     "coquetear con otras personas",
     "مغازلة أشخاص آخرين",
     "флирт с другими людьми"
    ],
    [
     "an open relationship",
     "eine offene beziehung",
     "une relation libre",
     "una relación abierta",
     "علاقة مفتوحة",
     "открытые отношения"
    ],
    [
     "keeping my phone private, also from you",
     "mein handy privat halten, auch vor dir",
     "garder mon téléphone privé, même vis-à-vis de toi",
     "mantener mi móvil privado, también ante ti",
     "إبقاء هاتفي خاصًا، حتى عنك",
     "мой телефон — личное, даже для тебя"
    ]
   ]
  },
  {
   "id": "family",
   "t": [
    "children and family",
    "kinder und familie",
    "enfants et famille",
    "hijos y familia",
    "الأطفال والعائلة",
    "дети и семья"
   ],
   "items": [
    [
     "having children together",
     "gemeinsame kinder",
     "avoir des enfants ensemble",
     "tener hijos juntos",
     "إنجاب أطفال معًا",
     "общие дети"
    ],
    [
     "our first child within three to five years",
     "unser erstes kind in den nächsten drei bis fünf jahren",
     "notre premier enfant d'ici trois à cinq ans",
     "nuestro primer hijo en los próximos tres a cinco años",
     "طفلنا الأول خلال ثلاث إلى خمس سنوات",
     "первый ребёнок в ближайшие три–пять лет"
    ],
    [
     "getting married",
     "heiraten",
     "se marier",
     "casarnos",
     "الزواج",
     "пожениться"
    ],
    [
     "both of us raising our children together",
     "dass wir beide unsere kinder gemeinsam erziehen",
     "élever nos enfants ensemble, tous les deux",
     "criar a nuestros hijos juntos, los dos",
     "أن نربّي أطفالنا معًا، كلانا",
     "воспитывать наших детей вместе, вдвоём"
    ],
    [
     "passing on the right values to our children",
     "unseren kindern die richtigen werte vermitteln",
     "transmettre les bonnes valeurs à nos enfants",
     "transmitir a nuestros hijos los valores correctos",
     "أن نغرس في أطفالنا القيم الصحيحة",
     "передавать нашим детям правильные ценности"
    ],
    [
     "being there for our parents, also when they are very old",
     "für unsere eltern da sein, auch im hohen alter",
     "être là pour nos parents, même quand ils seront très âgés",
     "estar ahí para nuestros padres, también cuando sean muy mayores",
     "أن نكون بجانب والدينا، حتى في شيخوختهما",
     "быть рядом с нашими родителями, даже в глубокой старости"
    ]
   ]
  },
  {
   "id": "money",
   "t": [
    "money",
    "geld",
    "argent",
    "dinero",
    "المال",
    "деньги"
   ],
   "items": [
    [
     "a joint account for shared costs",
     "ein gemeinsames konto für gemeinsame kosten",
     "un compte commun pour les dépenses communes",
     "una cuenta común para los gastos comunes",
     "حساب مشترك للمصاريف المشتركة",
     "общий счёт на общие расходы"
    ],
    [
     "separate money: each keeps their own",
     "getrenntes geld: jeder behält seins",
     "argent séparé : chacun garde le sien",
     "dinero separado: cada uno el suyo",
     "مال منفصل: كل منا يحتفظ بماله",
     "раздельные деньги: у каждого свои"
    ],
    [
     "deciding big purchases together beforehand",
     "große ausgaben vorher gemeinsam entscheiden",
     "décider ensemble des grosses dépenses à l'avance",
     "decidir juntos antes los gastos grandes",
     "نقرر المشتريات الكبيرة معًا مسبقًا",
     "решать о крупных тратах вместе заранее"
    ],
    [
     "building a secure future for our family together",
     "gemeinsam eine sichere zukunft für unsere familie aufbauen",
     "construire ensemble un avenir sûr pour notre famille",
     "construir juntos un futuro seguro para nuestra familia",
     "أن نبني معًا مستقبلًا آمنًا لعائلتنا",
     "вместе строить надёжное будущее для нашей семьи"
    ]
   ]
  },
  {
   "id": "roles",
   "t": [
    "man and woman",
    "mann und frau",
    "homme et femme",
    "hombre y mujer",
    "الرجل والمرأة",
    "мужчина и женщина"
   ],
   "note": [
    "masculine and feminine energy: how you want to live it. a man answers for himself, a woman for herself.",
    "maskuline und feminine energie: wie du sie leben willst. der mann antwortet für sich, die frau für sich.",
    "l'énergie masculine et féminine : comment tu veux la vivre. l'homme répond pour lui, la femme pour elle.",
    "energía masculina y femenina: cómo quieres vivirla. el hombre responde por sí mismo, la mujer por sí misma.",
    "الطاقة الذكورية والأنثوية: كيف تريد أن تعيشها. يجيب الرجل عن نفسه، والمرأة عن نفسها.",
    "мужская и женская энергия: как ты хочешь её проживать. мужчина отвечает за себя, женщина — за себя."
   ],
   "items": [
    {
     "m": [
      "i provide for our family",
      "ich versorge unsere familie",
      "je subviens aux besoins de notre famille",
      "yo mantengo a nuestra familia",
      "أنا أعيل عائلتنا",
      "я обеспечиваю нашу семью"
     ],
     "f": [
      "a man who can provide for our family",
      "ein mann, der unsere familie versorgen kann",
      "un homme capable de subvenir aux besoins de notre famille",
      "un hombre capaz de mantener a nuestra familia",
      "رجل قادر على إعالة عائلتنا",
      "мужчина, способный обеспечить нашу семью"
     ],
     "c": [
      "the man provides for the family",
      "der mann versorgt die familie",
      "l'homme subvient aux besoins de la famille",
      "el hombre mantiene a la familia",
      "الرجل يعيل العائلة",
      "мужчина обеспечивает семью"
     ]
    },
    {
     "m": [
      "i lead our family: clear, steady, protective",
      "ich führe unsere familie: klar, ruhig, schützend",
      "je guide notre famille : clair, calme, protecteur",
      "yo guío a nuestra familia: claro, sereno, protector",
      "أنا أقود عائلتنا: بوضوح وثبات وحماية",
      "я веду нашу семью: ясно, спокойно, защищая"
     ],
     "f": [
      "a man who leads: clear, steady, protective",
      "ein mann, der führt: klar, ruhig, schützend",
      "un homme qui guide : clair, calme, protecteur",
      "un hombre que guía: claro, sereno, protector",
      "رجل يقود: بوضوح وثبات وحماية",
      "мужчина, который ведёт: ясно, спокойно, защищая"
     ],
     "c": [
      "the man leads: masculine energy",
      "der mann führt: maskuline energie",
      "l'homme guide : énergie masculine",
      "el hombre guía: energía masculina",
      "الرجل يقود: طاقة ذكورية",
      "мужчина ведёт: мужская энергия"
     ]
    },
    {
     "m": [
      "a woman with feminine energy: warm, soft, open",
      "eine frau mit femininer energie: warm, weich, offen",
      "une femme à l'énergie féminine : chaleureuse, douce, ouverte",
      "una mujer con energía femenina: cálida, suave, abierta",
      "امرأة ذات طاقة أنثوية: دافئة، ناعمة، منفتحة",
      "женщина с женской энергией: тёплая, мягкая, открытая"
     ],
     "f": [
      "i live my feminine energy: warm, soft, open",
      "ich lebe meine feminine energie: warm, weich, offen",
      "je vis mon énergie féminine : chaleureuse, douce, ouverte",
      "vivo mi energía femenina: cálida, suave, abierta",
      "أعيش طاقتي الأنثوية: دافئة، ناعمة، منفتحة",
      "я живу своей женской энергией: тёплая, мягкая, открытая"
     ],
     "c": [
      "the woman brings feminine energy",
      "die frau bringt feminine energie",
      "la femme apporte l'énergie féminine",
      "la mujer aporta energía femenina",
      "المرأة تجلب الطاقة الأنثوية",
      "женщина привносит женскую энергию"
     ]
    }
   ]
  },
  {
   "id": "everyday",
   "t": [
    "everyday life",
    "alltag",
    "quotidien",
    "día a día",
    "الحياة اليومية",
    "быт"
   ],
   "items": [
    [
     "moving in together within the first year",
     "innerhalb des ersten jahres zusammenziehen",
     "emménager ensemble dans la première année",
     "irnos a vivir juntos el primer año",
     "السكن معًا خلال السنة الأولى",
     "съехаться в течение первого года"
    ],
    [
     "sharing housework equally",
     "den haushalt gleich aufteilen",
     "partager les tâches ménagères à égalité",
     "repartir las tareas de casa a partes iguales",
     "تقسيم أعمال البيت بالتساوي",
     "делить домашние дела поровну"
    ],
    [
     "regular time alone for each of us",
     "regelmäßig zeit für sich allein, für jeden von uns",
     "du temps seul régulièrement, pour chacun",
     "tiempo a solas con regularidad para cada uno",
     "وقت منتظم لكل منا وحده",
     "регулярное время наедине с собой для каждого"
    ],
    [
     "a phone-free table and bed",
     "handyfreier esstisch und handyfreies bett",
     "une table et un lit sans téléphone",
     "mesa y cama libres de móvil",
     "مائدة وسرير خاليان من الهواتف",
     "стол и кровать без телефонов"
    ],
    [
     "each of us training regularly, in whatever form",
     "jeder von uns trainiert regelmäßig, in welcher form auch immer",
     "chacun de nous s'entraîne régulièrement, quel que soit le sport",
     "cada uno entrena con regularidad, sea cual sea el deporte",
     "كل منا يتمرن بانتظام، أيًا كان نوع الرياضة",
     "каждый из нас регулярно тренируется, любым видом спорта"
    ],
    [
     "going out to celebrate now and then as part of our life",
     "ab und zu feiern gehen als teil unseres lebens",
     "sortir faire la fête de temps en temps, comme partie de notre vie",
     "salir de fiesta de vez en cuando como parte de nuestra vida",
     "الخروج للاحتفال من حين لآخر كجزء من حياتنا",
     "время от времени выходить праздновать как часть нашей жизни"
    ]
   ]
  },
  {
   "id": "intimacy",
   "t": [
    "intimacy",
    "intimität",
    "intimité",
    "intimidad",
    "الحميمية",
    "близость"
   ],
   "items": [
    [
     "sex and passion, a big part of our relationship",
     "sex und leidenschaft, ein großer teil unserer beziehung",
     "le sexe et la passion, une grande part de notre relation",
     "el sexo y la pasión, una gran parte de nuestra relación",
     "الجنس والشغف جزء كبير من علاقتنا",
     "секс и страсть — большая часть наших отношений"
    ],
    [
     "physical closeness every day, also when there is no sex",
     "körperliche nähe jeden tag, auch an tagen ohne sex",
     "de la tendresse physique chaque jour, même les jours sans sexe",
     "cercanía física cada día, también los días sin sexo",
     "قرب جسدي كل يوم، حتى في الأيام التي لا جماع فيها",
     "телесная близость каждый день, и в дни без секса тоже"
    ],
    [
     "talking openly about what we want in bed",
     "offen über wünsche im bett reden",
     "parler ouvertement de nos envies au lit",
     "hablar abiertamente de lo que queremos en la cama",
     "الحديث بصراحة عن رغباتنا في الفراش",
     "открыто говорить о желаниях в постели"
    ],
    [
     "watching porn together now and then",
     "ab und zu gemeinsam pornos schauen",
     "regarder du porno ensemble de temps en temps",
     "ver porno juntos de vez en cuando",
     "مشاهدة الإباحية معًا من حين لآخر",
     "иногда смотреть порно вместе"
    ],
    [
     "watching porn alone, each on their own",
     "pornos alleine schauen, jeder für sich",
     "regarder du porno seul, chacun de son côté",
     "ver porno a solas, cada uno por su cuenta",
     "مشاهدة الإباحية على انفراد، كلٌّ على حدة",
     "смотреть порно в одиночку, каждый сам по себе"
    ],
    [
     "trying new things in bed",
     "im bett neues ausprobieren",
     "essayer de nouvelles choses au lit",
     "probar cosas nuevas en la cama",
     "تجربة أشياء جديدة في الفراش",
     "пробовать новое в постели"
    ],
    [
     "accepting a no in bed with zero pressure",
     "ein nein im bett akzeptieren, ganz ohne druck",
     "accepter un non au lit, sans la moindre pression",
     "aceptar un no en la cama, sin ninguna presión",
     "قبول الرفض في الفراش دون أي ضغط",
     "принимать «нет» в постели, совсем без давления"
    ]
   ]
  },
  {
   "id": "boundaries",
   "t": [
    "honest with myself",
    "ehrlich zu mir selbst",
    "honnête avec moi-même",
    "sinceridad conmigo",
    "الصدق مع نفسي",
    "честно о себе"
   ],
   "items": [
    [
     "keeping a few things to myself, even from you",
     "ein paar dinge für mich behalten, auch vor dir",
     "garder quelques choses pour moi, même vis-à-vis de toi",
     "guardarme algunas cosas para mí, también ante ti",
     "أن أحتفظ ببعض الأمور لنفسي، حتى عنك",
     "держать кое-что при себе, даже от тебя"
    ],
    [
     "a fight that clears the air, even if it gets loud",
     "ein streit, der die luft reinigt, auch wenn es laut wird",
     "une dispute qui crève l'abcès, même si ça monte d'un ton",
     "una pelea que despeja el ambiente, aunque se levante la voz",
     "شجار يصفّي الأجواء، حتى لو ارتفعت الأصوات",
     "ссора, которая разряжает обстановку, даже если становится громко"
    ],
    [
     "some distance after a fight, until you come to me",
     "nach einem streit abstand, bis du auf mich zukommst",
     "de la distance après une dispute, jusqu'à ce que tu viennes vers moi",
     "distancia después de una pelea, hasta que tú vengas a mí",
     "مسافة بعد الخلاف، حتى تأتي أنت إليّ",
     "дистанция после ссоры, пока ты не придёшь ко мне"
    ],
    [
     "knowing where you are and who you are texting",
     "wissen, wo du bist und mit wem du schreibst",
     "savoir où tu es et à qui tu écris",
     "saber dónde estás y con quién te escribes",
     "أن أعرف أين أنت ومع من تراسل",
     "знать, где ты и с кем переписываешься"
    ],
    [
     "chemical drugs",
     "chemische drogen",
     "les drogues chimiques",
     "drogas químicas",
     "المخدرات الكيميائية",
     "химические наркотики"
    ],
    [
     "talking our fights through with my closest friends",
     "unsere streits mit meinen engsten freunden durchsprechen",
     "parler de nos disputes avec mes amis les plus proches",
     "hablar nuestras peleas con mis amigos más cercanos",
     "مناقشة خلافاتنا مع أقرب أصدقائي",
     "обсуждать наши ссоры с самыми близкими друзьями"
    ],
    [
     "being right at the end of an argument",
     "am ende eines streits recht behalten",
     "avoir raison à la fin d'une dispute",
     "tener razón al final de una discusión",
     "أن أكون على حق في نهاية الخلاف",
     "оказаться правым в конце спора"
    ],
    [
     "you showing me again and again that i come first",
     "dass du mir immer wieder zeigst, dass ich an erster stelle stehe",
     "que tu me montres encore et encore que je passe en premier",
     "que me demuestres una y otra vez que soy lo primero",
     "أن تُثبت لي مرارًا أنني أولويتك",
     "снова и снова видеть, что я для тебя на первом месте"
    ]
   ],
   "note": [
    "no right or wrong here. the more honest you answer, the more you both learn.",
    "hier gibt es kein richtig oder falsch. je ehrlicher du antwortest, desto mehr erfahrt ihr beide.",
    "ici, pas de bonne ou de mauvaise réponse. plus tu es honnête, plus vous apprenez tous les deux.",
    "aquí no hay bien ni mal. cuanta más sinceridad pongas, más aprendéis los dos.",
    "لا صواب ولا خطأ هنا. كلما كنت أصدق، عرفتما أكثر.",
    "здесь нет правильных и неправильных ответов. чем честнее ты отвечаешь, тем больше вы оба узнаёте."
   ]
  },
  {
   "id": "conflict",
   "t": [
    "when we fight",
    "wenn wir streiten",
    "quand nous nous disputons",
    "cuando discutimos",
    "عندما نختلف",
    "когда мы ссоримся"
   ],
   "items": [
    [
     "settling a fight before we go to sleep",
     "einen streit klären, bevor wir schlafen gehen",
     "régler une dispute avant d'aller dormir",
     "resolver una discusión antes de dormir",
     "حل الخلاف قبل أن ننام",
     "мириться до того, как лечь спать"
    ],
    [
     "listening fully before answering",
     "erst ganz zuhören, dann antworten",
     "écouter jusqu'au bout avant de répondre",
     "escuchar del todo antes de responder",
     "الاستماع حتى النهاية قبل الرد",
     "дослушать до конца, прежде чем отвечать"
    ],
    [
     "a break when it gets too heated, then talking again",
     "eine pause, wenn es zu heiß wird, danach weiterreden",
     "une pause quand ça chauffe trop, puis reprendre la discussion",
     "una pausa cuando se calienta demasiado, y después seguir hablando",
     "استراحة عندما يشتد الأمر، ثم نكمل الحديث",
     "пауза, когда становится слишком горячо, потом разговор дальше"
    ],
    [
     "a full apology, straight, with nothing after it",
     "eine entschuldigung, klar und ohne „aber“ danach",
     "des excuses claires, sans « mais » derrière",
     "una disculpa clara, sin «pero» detrás",
     "اعتذار واضح، من غير «لكن» بعده",
     "чёткое извинение, без «но» после него"
    ],
    [
     "outside help for big problems, for example couples counselling",
     "hilfe von außen bei großen problemen, zum beispiel paarberatung",
     "de l'aide extérieure pour les gros problèmes, par exemple une thérapie de couple",
     "ayuda externa ante problemas grandes, por ejemplo terapia de pareja",
     "مساعدة خارجية في المشكلات الكبيرة، مثل الاستشارة الزوجية",
     "помощь со стороны при больших проблемах, например семейный консультант"
    ],
    [
     "you staying calm when i explode, until i have calmed down",
     "dass du ruhig bleibst, wenn ich explodiere, bis ich mich beruhigt habe",
     "que tu restes calme quand j'explose, jusqu'à ce que la colère retombe",
     "que mantengas la calma cuando exploto, hasta que se me pase",
     "أن تبقى هادئًا حين أنفجر، حتى أهدأ",
     "твоё спокойствие, когда я взрываюсь, пока я не остыну"
    ],
    [
     "when you reach out after a fight, i need a while before i can take your hand",
     "wenn du nach einem streit auf mich zukommst, brauche ich eine weile, bis ich deine hand nehmen kann",
     "quand tu fais le premier pas après une dispute, il me faut un moment avant de pouvoir prendre ta main",
     "cuando te acercas después de una pelea, necesito un rato antes de poder darte la mano",
     "حين تقترب مني بعد شجار، أحتاج وقتًا قبل أن أستطيع أن آخذ يدك",
     "когда ты делаешь шаг навстречу после ссоры, мне нужно время, прежде чем я смогу взять тебя за руку"
    ],
    [
     "putting a small fight aside and enjoying the evening anyway",
     "einen kleinen streit beiseitelegen und den abend trotzdem genießen",
     "mettre une petite dispute de côté et profiter quand même de la soirée",
     "dejar a un lado una pequeña pelea y disfrutar igualmente de la noche",
     "أن نضع شجارًا صغيرًا جانبًا ونستمتع بالمساء رغم ذلك",
     "отложить мелкую ссору и всё равно насладиться вечером"
    ],
    [
     "explaining why i acted the way i did, before i say sorry",
     "erklären, warum ich so gehandelt habe, bevor ich mich entschuldige",
     "expliquer pourquoi j'ai agi ainsi, avant de m'excuser",
     "explicar por qué actué así antes de pedir perdón",
     "أن أشرح لماذا تصرفت هكذا قبل أن أعتذر",
     "объяснить причины своего поступка, прежде чем извиниться"
    ]
   ]
  },
  {
   "id": "contact",
   "t": [
    "how we stay in touch",
    "wie wir in kontakt bleiben",
    "comment nous restons en contact",
    "cómo seguimos en contacto",
    "كيف نبقى على تواصل",
    "как мы остаёмся на связи"
   ],
   "note": [
    "phone, messages, distance: this is where most fights start, long before the fight.",
    "telefon, nachrichten, abstand: hier fangen die meisten streits an, lange vor dem streit.",
    "téléphone, messages, distance : c'est là que commencent la plupart des disputes, bien avant la dispute.",
    "teléfono, mensajes, distancia: aquí empiezan la mayoría de las peleas, mucho antes de la pelea.",
    "الهاتف، الرسائل، المسافة: هنا تبدأ معظم الخلافات، قبل الخلاف بوقت طويل.",
    "телефон, сообщения, расстояние: здесь начинается большинство ссор, задолго до самой ссоры."
   ],
   "items": [
    [
     "you picking up when i call",
     "dass du rangehst, wenn ich anrufe",
     "que tu décroches quand j'appelle",
     "que contestes cuando llamo",
     "أن ترد عندما أتصل",
     "ответ, когда я звоню"
    ],
    [
     "an answer once you have read my message",
     "eine antwort, sobald du meine nachricht gelesen hast",
     "une réponse dès que tu as lu mon message",
     "una respuesta en cuanto leas mi mensaje",
     "ردّ بمجرد أن تقرأ رسالتي",
     "ответ сразу после того, как сообщение прочитано"
    ],
    [
     "a short \"i'll get back to you\" when you can't talk",
     "ein kurzes „ich melde mich später“, wenn du gerade nicht kannst",
     "un petit « je te rappelle » quand tu ne peux pas parler",
     "un breve «te escribo luego» cuando no puedes hablar",
     "كلمة قصيرة «سأعود إليك لاحقًا» عندما لا تستطيع الكلام",
     "короткое «перезвоню позже», когда ты не можешь говорить"
    ],
    [
     "hearing from you several times a day",
     "mehrmals am tag von dir hören",
     "avoir de tes nouvelles plusieurs fois par jour",
     "saber de ti varias veces al día",
     "أن أسمع منك عدة مرات في اليوم",
     "слышать тебя несколько раз в день"
    ],
    [
     "time when i am unreachable, without having to explain it",
     "zeit, in der ich nicht erreichbar bin, ohne es erklären zu müssen",
     "des moments où je suis injoignable, sans avoir à m'expliquer",
     "ratos en los que estoy ilocalizable, sin tener que explicarlo",
     "أوقات لا يمكن الوصول إليّ فيها، دون أن أضطر للتبرير",
     "время, когда я вне связи, и объяснять это не нужно"
    ],
    [
     "apart for weeks or months, for travel or work: an invisible bond, knowing we belong together wherever we are in the world",
     "wochen oder monate getrennt, für reisen oder arbeit: ein unsichtbares band, und wir wissen, dass wir zusammengehören, egal wo auf der welt wir sind",
     "séparés des semaines ou des mois, pour voyager ou travailler : un lien invisible, et nous savons que nous nous appartenons, où que nous soyons dans le monde",
     "separados semanas o meses, por viajes o trabajo: un lazo invisible, y sabemos que nos pertenecemos, estemos donde estemos en el mundo",
     "منفصلان لأسابيع أو أشهر، للسفر أو العمل: رابط خفي، ونعرف أننا لبعضنا، أينما كنا في العالم",
     "недели или месяцы врозь, из-за поездок или работы: невидимая связь, и мы знаем, что принадлежим друг другу, где бы в мире мы ни были"
    ],
    [
     "a bond that holds anywhere in the world, with no daily proof needed",
     "ein band, das überall auf der welt hält, auch ohne täglichen beweis",
     "un lien qui tient partout dans le monde, sans preuve quotidienne",
     "un lazo que aguanta en cualquier lugar del mundo, sin pruebas diarias",
     "رابط يصمد في أي مكان في العالم، بلا حاجة إلى دليل يومي",
     "связь, которая держится в любой точке мира, без ежедневных доказательств"
    ],
    [
     "you showing me every day that you are there for me",
     "dass du mir jeden tag zeigst, dass du für mich da bist",
     "que tu me montres chaque jour que tu es là pour moi",
     "que me demuestres cada día que estás ahí para mí",
     "أن تُظهر لي كل يوم أنك موجود لأجلي",
     "каждый день видеть, что ты рядом со мной"
    ]
   ]
  },
  {
   "id": "talk",
   "t": [
    "communication",
    "kommunikation",
    "communication",
    "comunicación",
    "الحوار بيننا",
    "общение"
   ],
   "note": [
    "silence, sulking, little games: most relationships do not die in the fight, but in the silence after it. answer honestly.",
    "schweigen, beleidigt sein, spielchen: die meisten beziehungen sterben nicht im streit, sondern im schweigen danach. antworte ehrlich.",
    "le silence, la bouderie, les petits jeux : la plupart des relations ne meurent pas dans la dispute, mais dans le silence qui suit. réponds honnêtement.",
    "silencio, enfados, jueguecitos: la mayoría de las relaciones no mueren en la pelea, sino en el silencio de después. responde con sinceridad.",
    "الصمت، الزعل، الألاعيب الصغيرة: معظم العلاقات لا تموت في الخلاف، بل في الصمت الذي يليه. أجب بصدق.",
    "молчание, обиды, игры: большинство отношений умирает не в ссоре, а в тишине после неё. отвечай честно."
   ],
   "items": [
    [
     "when you hurt me, i show it first through my mood, not in words",
     "wenn du mich verletzt, zeige ich es dir zuerst mit meiner laune, nicht mit worten",
     "quand tu me blesses, je te le montre d'abord par mon humeur, pas par des mots",
     "cuando me hieres, te lo muestro primero con mi humor, no con palabras",
     "حين تجرحني، أُظهر لك ذلك أولًا بمزاجي، لا بالكلمات",
     "когда ты меня ранишь, я сначала показываю это настроением, а не словами"
    ],
    [
     "when i go quiet, you should know what is wrong without me telling you",
     "wenn ich still werde, musst du wissen, was los ist, ohne dass ich es dir sage",
     "quand je me tais, tu dois savoir ce qui ne va pas sans que je te le dise",
     "cuando dejo de hablar, tienes que saber qué pasa sin que te lo diga",
     "حين أصمت، عليك أن تعرف ما الأمر دون أن أقوله لك",
     "когда я замолкаю, тебе нужно понять, в чём дело, без моих слов"
    ],
    [
     "when i'm angry with you, i answer your messages later on purpose",
     "wenn ich sauer auf dich bin, antworte ich dir absichtlich später",
     "quand je t'en veux, je réponds exprès plus tard à tes messages",
     "cuando me enfado contigo, respondo a tus mensajes más tarde a propósito",
     "حين أغضب منك، أرد على رسائلك متأخرًا عن قصد",
     "когда я злюсь на тебя, я нарочно отвечаю на твои сообщения позже"
    ],
    [
     "after a fight, i am the one who comes to you first",
     "nach einem streit gehe ich als erstes auf dich zu",
     "après une dispute, c'est moi qui viens vers toi en premier",
     "después de una pelea, soy yo quien se acerca a ti primero",
     "بعد الشجار، أنا من يبادر بالاقتراب منك أولًا",
     "после ссоры я первым делом иду к тебе навстречу"
    ],
    [
     "saying in words what bothers me, the same day",
     "noch am selben tag in worten sagen, was mich stört",
     "dire avec des mots ce qui me dérange, le jour même",
     "decir con palabras lo que me molesta, el mismo día",
     "أن أقول بالكلمات ما يزعجني، في اليوم نفسه",
     "в тот же день сказать словами, что меня задевает"
    ],
    [
     "when we fight, what happened before counts too",
     "im streit zählt auch, was früher passiert ist",
     "dans une dispute, ce qui s'est passé avant compte aussi",
     "en una pelea, también cuenta lo que pasó antes",
     "في الشجار، يُحسب أيضًا ما حدث من قبل",
     "в ссоре считается и то, что было раньше"
    ],
    [
     "taking back something i said in anger, on my own",
     "etwas, das ich im zorn gesagt habe, von mir aus zurücknehmen",
     "retirer de moi-même ce que j'ai dit sous la colère",
     "retirar por mi cuenta algo que dije con rabia",
     "أن أتراجع من تلقاء نفسي عن كلام قلته في الغضب",
     "по своей инициативе забрать назад слова, сказанные в гневе"
    ],
    [
     "you apologising first, even when we both played a part",
     "dass du dich zuerst entschuldigst, auch wenn wir beide schuld hatten",
     "que tu t'excuses en premier, même quand nous y étions tous les deux pour quelque chose",
     "que te disculpes primero, aunque los dos tuviéramos parte de culpa",
     "أن تعتذر أولًا، حتى لو كان لكلينا دور",
     "твои извинения первыми, даже если виноваты оба"
    ],
    [
     "time to think on my own before i admit you might be right",
     "erst in ruhe nachdenken, bevor ich zugebe, dass du recht haben könntest",
     "un temps de réflexion seul avant d'admettre que tu as peut-être raison",
     "tiempo para pensar a solas antes de admitir que quizá tienes razón",
     "وقت للتفكير وحدي قبل أن أعترف بأنك قد تكون على حق",
     "время подумать в одиночку, прежде чем признать, что правда может быть на твоей стороне"
    ],
    [
     "sticking to a decision once i have made it, even if you see it differently",
     "bei einer entscheidung bleiben, wenn ich sie einmal getroffen habe, auch wenn du es anders siehst",
     "m'en tenir à une décision une fois prise, même si tu vois les choses autrement",
     "mantener una decisión una vez tomada, aunque tú lo veas de otra manera",
     "التمسك بقرار بعد أن أتخذه، حتى لو رأيت الأمر بشكل مختلف",
     "держаться принятого решения, даже если ты видишь это иначе"
    ],
    [
     "you giving in when we can't agree on something small",
     "dass du nachgibst, wenn wir uns bei einer kleinigkeit nicht einig werden",
     "que tu cèdes quand on n'arrive pas à s'entendre sur une petite chose",
     "que cedas cuando no nos ponemos de acuerdo en algo pequeño",
     "أن تتنازل حين لا نتفق على أمر صغير",
     "твою уступку, когда мы не можем договориться о мелочи"
    ],
    [
     "changing my mind when you bring a better argument",
     "meine meinung ändern, wenn du ein besseres argument bringst",
     "changer d'avis quand tu as un meilleur argument",
     "cambiar de opinión cuando tienes un argumento mejor",
     "أن أغيّر رأيي حين تأتي بحجة أفضل",
     "менять своё мнение, когда у тебя есть довод получше"
    ],
    [
     "hearing from you, straight, when i was wrong",
     "von dir klar hören, wenn ich falsch lag",
     "t'entendre me dire franchement quand j'ai eu tort",
     "que me digas claramente cuando me he equivocado",
     "أن تقول لي بصراحة حين أكون مخطئًا",
     "прямо слышать от тебя о моей ошибке"
    ],
    [
     "you telling me i was right, once things have calmed down",
     "dass du mir recht gibst, wenn sich alles beruhigt hat",
     "que tu me donnes raison, une fois que tout s'est calmé",
     "que me des la razón cuando todo se haya calmado",
     "أن تعترف بأنني كنت على حق بعد أن تهدأ الأمور",
     "признание моей правоты с твоей стороны, когда всё уляжется"
    ]
   ]
  },
  {
   "id": "outlook",
   "t": [
    "how i see the world",
    "wie ich die welt sehe",
    "comment je vois le monde",
    "cómo veo el mundo",
    "كيف أرى العالم",
    "как я вижу мир"
   ],
   "note": [
    "no right or wrong. answer with your first feeling.",
    "kein richtig oder falsch. antworte aus dem ersten gefühl.",
    "pas de bonne ou de mauvaise réponse. réponds avec ton premier ressenti.",
    "no hay respuesta correcta o incorrecta. responde con lo primero que sientas.",
    "لا صواب ولا خطأ. أجب بإحساسك الأول.",
    "здесь нет правильного или неправильного. отвечай первым чувством."
   ],
   "items": [
    [
     "being prepared for the worst, so nothing can disappoint me",
     "auf das schlimmste vorbereitet sein, damit mich nichts enttäuschen kann",
     "m'attendre au pire, pour que rien ne puisse me décevoir",
     "esperar lo peor, para que nada pueda decepcionarme",
     "أن أتوقع الأسوأ حتى لا يخيب أملي شيء",
     "ждать худшего, чтобы ничто не могло меня разочаровать"
    ],
    [
     "seeing the good in people first, until they show me otherwise",
     "in menschen zuerst das gute sehen, bis sie mir etwas anderes zeigen",
     "voir d'abord le bon chez les gens, jusqu'à ce qu'ils me montrent le contraire",
     "ver primero lo bueno en las personas, hasta que me demuestren lo contrario",
     "أن أرى الخير في الناس أولًا، حتى يُظهروا لي العكس",
     "сначала видеть в людях хорошее, пока они не покажут обратное"
    ],
    [
     "at the end of the day, talking first about what was good",
     "am ende des tages zuerst über das sprechen, was gut war",
     "en fin de journée, parler d'abord de ce qui était bien",
     "al final del día, hablar primero de lo que fue bien",
     "في نهاية اليوم، أن نتحدث أولًا عما كان جيدًا",
     "в конце дня сначала говорить о том, что было хорошего"
    ],
    [
     "complaining together about what is wrong in the world: it connects us",
     "gemeinsam darüber schimpfen, was in der welt falsch läuft: das verbindet uns",
     "râler ensemble sur ce qui ne va pas dans le monde : ça nous rapproche",
     "quejarnos juntos de lo que va mal en el mundo: eso nos une",
     "أن نتذمر معًا مما هو خاطئ في العالم: هذا يقرّبنا",
     "вместе ругать то, что в мире не так: это нас сближает"
    ]
   ]
  },
  {
   "id": "wishes",
   "t": [
    "my wishes",
    "meine wünsche",
    "mes souhaits",
    "mis deseos",
    "أمنياتي",
    "мои желания"
   ],
   "items": [
    [
     "a date every week, just the two of us",
     "jede woche ein date, nur wir zwei",
     "un rendez-vous chaque semaine, rien que nous deux",
     "una cita cada semana, solo nosotros dos",
     "موعد كل أسبوع، نحن الاثنان فقط",
     "свидание каждую неделю, только вдвоём"
    ],
    [
     "small gestures in everyday life",
     "kleine aufmerksamkeiten im alltag",
     "de petites attentions au quotidien",
     "pequeños detalles en el día a día",
     "لفتات صغيرة في الحياة اليومية",
     "маленькие знаки внимания в быту"
    ],
    [
     "travelling together at least once a year",
     "gemeinsam reisen, mindestens einmal im jahr",
     "voyager ensemble au moins une fois par an",
     "viajar juntos al menos una vez al año",
     "السفر معًا مرة في السنة على الأقل",
     "путешествовать вместе минимум раз в год"
    ],
    [
     "our own rituals, in the morning or evening",
     "eigene rituale, morgens oder abends",
     "nos propres rituels, le matin ou le soir",
     "nuestros propios rituales, por la mañana o por la noche",
     "طقوسنا الخاصة صباحًا أو مساءً",
     "свои ритуалы, утром или вечером"
    ],
    [
     "telling each other often what we value in each other",
     "uns oft sagen, was wir aneinander schätzen",
     "nous dire souvent ce que nous apprécions l'un chez l'autre",
     "decirnos a menudo lo que valoramos del otro",
     "أن نقول لبعضنا كثيرًا ما نقدّره في الآخر",
     "часто говорить друг другу, что мы ценим друг в друге"
    ],
    [
     "regular time with friends, also on my own",
     "regelmäßig zeit mit freunden, auch allein",
     "du temps régulier avec les amis, aussi seul",
     "tiempo con amigos con regularidad, también por mi cuenta",
     "وقت منتظم مع الأصدقاء، وأحيانًا وحدي",
     "регулярное время с друзьями, в том числе одному"
    ]
   ]
  },
  {
   "id": "love",
   "t": [
    "how i feel loved",
    "woran ich liebe spüre",
    "ce qui me fait sentir l'amour",
    "cómo siento el amor",
    "كيف أشعر بالحب",
    "как я чувствую любовь"
   ],
   "note": [
    "the five love languages (gary chapman): words, time, gifts, help and touch, plus desire. studies show that most people value all of them; what helps is knowing which matter most to the other.",
    "die fünf liebessprachen nach gary chapman: worte, zeit, geschenke, hilfe und berührung, dazu begehren. studien zeigen: die meisten menschen schätzen alle davon. was hilft, ist zu wissen, welche dem anderen am wichtigsten sind.",
    "les cinq langages de l'amour (gary chapman) : les mots, le temps, les cadeaux, l'aide et le toucher, plus le désir. les études montrent que la plupart des gens tiennent à tous ; ce qui aide, c'est de savoir lesquels comptent le plus pour l'autre.",
    "los cinco lenguajes del amor (gary chapman): palabras, tiempo, regalos, ayuda y contacto, además del deseo. los estudios muestran que la mayoría valora todos; lo que ayuda es saber cuáles importan más al otro.",
    "لغات الحب الخمس (غاري تشابمان): الكلمات، والوقت، والهدايا، والمساعدة، واللمس، إضافة إلى الرغبة. تُظهر الدراسات أن معظم الناس يقدّرونها كلها؛ وما يفيد هو معرفة أيها الأهم للطرف الآخر.",
    "пять языков любви (гэри чепмен): слова, время, подарки, помощь и прикосновения, плюс желание. исследования показывают, что большинство людей ценит их все; помогает знать, какие важнее всего для другого."
   ],
   "items": [
    [
     "hearing it in words: i love you, you matter to me",
     "es in worten hören: ich liebe dich, du bist mir wichtig",
     "l'entendre en mots : je t'aime, tu comptes pour moi",
     "oírlo en palabras: te quiero, me importas",
     "أن أسمعها بالكلمات: أحبك، وجودك يهمني",
     "слышать это в словах: я люблю тебя, ты мне дорог"
    ],
    [
     "your full attention: time just for us, phone away",
     "deine volle aufmerksamkeit: zeit nur für uns, handy weg",
     "toute ton attention : du temps rien que pour nous, téléphone rangé",
     "toda tu atención: tiempo solo para nosotros, móvil fuera",
     "انتباهك الكامل: وقت لنا فقط، والهاتف جانبًا",
     "всё твоё внимание: время только для нас, телефон в сторону"
    ],
    [
     "a gift that shows you were thinking of me",
     "ein geschenk, das zeigt, dass du an mich gedacht hast",
     "un cadeau qui montre que tu as pensé à moi",
     "un regalo que muestra que pensaste en mí",
     "هدية تُظهر أنك فكّرت بي",
     "подарок, по которому видно, что ты обо мне помнишь"
    ],
    [
     "help in everyday life: you take something off my plate before i ask",
     "hilfe im alltag: du nimmst mir etwas ab, bevor ich frage",
     "de l'aide au quotidien : tu me soulages d'une tâche avant que je demande",
     "ayuda en el día a día: me quitas algo de encima antes de que lo pida",
     "المساعدة في الحياة اليومية: تحمل عني شيئًا قبل أن أطلب",
     "помощь в быту: ты берёшь на себя что-то раньше, чем я попрошу"
    ],
    [
     "touch: holding hands, a hug, falling asleep close",
     "berührung: hand halten, umarmen, nah beieinander einschlafen",
     "le toucher : se tenir la main, un câlin, s'endormir l'un contre l'autre",
     "contacto: ir de la mano, un abrazo, dormirnos juntos",
     "اللمس: إمساك اليد، عناق، النوم متقاربين",
     "прикосновения: держаться за руки, объятия, засыпать рядом"
    ],
    [
     "desire: feeling that you want me",
     "begehren: spüren, dass du mich willst",
     "le désir : sentir que tu me veux",
     "deseo: sentir que me deseas",
     "الرغبة: أن أشعر بأنك تريدني",
     "желание: чувствовать, что ты меня хочешь"
    ]
   ]
  }
 ],
 "insights": [
  {
   "id": "trust",
   "when": [
    [
     "knowing where you are and who you are texting",
     [
      1,
      2
     ]
    ]
   ],
   "t": [
    "trust, not control",
    "vertrauen, nicht kontrolle",
    "la confiance, pas le contrôle",
    "confianza, no control",
    "الثقة، لا السيطرة",
    "доверие, а не контроль"
   ],
   "x": [
    "control is mistrust. of course you want to know that the other is safe. but once you check where they are and who they are texting, just to know, it is no longer care. it is mistrust, and no relationship grows on mistrust. the goal is peace love, and peace love is built on one foundation only: deep trust.",
    "kontrolle ist misstrauen. natürlich willst du wissen, dass der andere sicher ist. aber sobald du prüfst, wo er ist und mit wem er schreibt, nur um es zu wissen, ist es keine fürsorge mehr. es ist misstrauen, und auf misstrauen wächst keine beziehung. das ziel ist peace love, und peace love steht nur auf einem fundament: tiefem vertrauen.",
    "le contrôle, c'est de la méfiance. bien sûr, tu veux savoir que l'autre est en sécurité. mais dès que tu vérifies où il est et à qui il écrit, juste pour savoir, ce n'est plus de l'attention. c'est de la méfiance, et aucune relation ne grandit sur la méfiance. le but, c'est peace love, et peace love ne se construit que sur un seul fondement : une confiance profonde.",
    "el control es desconfianza. claro que quieres saber que el otro está bien. pero en cuanto compruebas dónde está y con quién se escribe, solo por saberlo, ya no es cuidado. es desconfianza, y ninguna relación crece sobre la desconfianza. el objetivo es peace love, y peace love solo se construye sobre un fundamento: una confianza profunda.",
    "السيطرة عدم ثقة. بالطبع تريد أن تعرف أن الآخر بخير. لكن ما إن تتحقق من مكانه ومع من يراسل، لمجرد أن تعرف، فلم يعد ذلك اهتمامًا. إنه عدم ثقة، ولا تنمو علاقة على عدم الثقة. الهدف هو peace love، وpeace love لا يُبنى إلا على أساس واحد: ثقة عميقة.",
    "контроль означает недоверие. конечно, ты хочешь знать, что другой в безопасности. но как только ты проверяешь, где он и с кем переписывается, просто чтобы знать, это уже не забота. это недоверие, а на недоверии не растут отношения. цель: peace love, и peace love строится только на одном фундаменте: глубоком доверии."
   ]
  },
  {
   "id": "silence",
   "when": [
    [
     "when you hurt me, i show it first through my mood, not in words",
     [
      1,
      2
     ]
    ],
    [
     "when i go quiet, you should know what is wrong without me telling you",
     [
      1,
      2
     ]
    ],
    [
     "when i'm angry with you, i answer your messages later on purpose",
     [
      1,
      2
     ]
    ],
    [
     "some distance after a fight, until you come to me",
     [
      1,
      2
     ]
    ],
    [
     "when you reach out after a fight, i need a while before i can take your hand",
     [
      1,
      2
     ]
    ]
   ],
   "t": [
    "say it in words",
    "sag es in worten",
    "dis-le avec des mots",
    "dilo con palabras",
    "قلها بالكلمات",
    "скажи это словами"
   ],
   "x": [
    "most relationships do not die in the fight, but in the silence after it. letting the other feel the hurt, waiting to be asked, staying quiet until they come to you: it feels like protection, but it is a test the other can only fail. say what bothers you, in words, the same day. that is how trust stays.",
    "die meisten beziehungen sterben nicht im streit, sondern in der stille danach. den anderen spüren lassen, dass man verletzt ist, warten, bis er fragt, schweigen, bis er kommt: es fühlt sich an wie schutz, aber es ist ein test, den der andere nur verlieren kann. sag, was dich stört, in worten, am selben tag. so bleibt vertrauen.",
    "la plupart des relations ne meurent pas dans la dispute, mais dans le silence qui suit. laisser l'autre sentir la blessure, attendre qu'il demande, se taire jusqu'à ce qu'il vienne : on croit se protéger, mais c'est un test que l'autre ne peut que perdre. dis ce qui te dérange, avec des mots, le jour même. c'est ainsi que la confiance reste.",
    "la mayoría de las relaciones no mueren en la pelea, sino en el silencio de después. hacer que el otro note la herida, esperar a que pregunte, callar hasta que venga: parece protección, pero es una prueba que el otro solo puede perder. di lo que te molesta, con palabras, el mismo día. así se mantiene la confianza.",
    "معظم العلاقات لا تموت في الشجار، بل في الصمت الذي يليه. أن تجعل الآخر يشعر بجرحك، أن تنتظر حتى يسأل، أن تصمت حتى يأتي إليك: يبدو ذلك حماية، لكنه اختبار لا يستطيع الآخر إلا أن يخسره. قل ما يزعجك بالكلمات، في اليوم نفسه. هكذا تبقى الثقة.",
    "большинство отношений умирает не в ссоре, а в молчании после неё. дать другому почувствовать обиду, ждать, пока он спросит, молчать, пока он не придёт: кажется, что это защита, но это проверка, которую другой может только провалить. скажи словами, что тебя задевает, в тот же день. так сохраняется доверие."
   ]
  },
  {
   "id": "anger",
   "when": [
    [
     "a fight that clears the air, even if it gets loud",
     [
      1,
      2
     ]
    ],
    [
     "you staying calm when i explode, until i have calmed down",
     [
      1,
      2
     ]
    ]
   ],
   "t": [
    "hold the fire",
    "das feuer halten",
    "tenir le feu",
    "contener el fuego",
    "احتواء النار",
    "держать огонь"
   ],
   "x": [
    "anger is energy. a strong person holds it the way a stove holds fire, without letting it out on the person next to them. a fight that has to explode to clear the air leaves marks, even when it is over ten minutes later.",
    "wut ist energie. ein starker mensch hält sie, wie ein ofen das feuer hält, ohne sie am menschen neben sich zu entladen. ein streit, der explodieren muss, um die luft zu reinigen, hinterlässt spuren, auch wenn er zehn minuten später vorbei ist.",
    "la colère est une énergie. une personne forte la tient comme un poêle tient le feu, sans la décharger sur la personne à côté d'elle. une dispute qui doit exploser pour crever l'abcès laisse des traces, même quand elle est finie dix minutes plus tard.",
    "la ira es energía. una persona fuerte la contiene como una estufa contiene el fuego, sin descargarla en quien tiene al lado. una pelea que tiene que estallar para despejar el ambiente deja marcas, aunque termine diez minutos después.",
    "الغضب طاقة. الإنسان القوي يحتويه كما يحتوي الموقد النار، دون أن يفرغه على من بجانبه. الشجار الذي يجب أن ينفجر ليصفّي الأجواء يترك أثرًا، حتى لو انتهى بعد عشر دقائق.",
    "гнев есть энергия. сильный человек держит его, как печь держит огонь, не выплёскивая на того, кто рядом. ссора, которой нужно взорваться, чтобы разрядить обстановку, оставляет следы, даже если через десять минут всё позади."
   ]
  },
  {
   "id": "ego",
   "when": [
    [
     "being right at the end of an argument",
     [
      1,
      2
     ]
    ],
    [
     "you apologising first, even when we both played a part",
     [
      1,
      2
     ]
    ],
    [
     "time to think on my own before i admit you might be right",
     [
      1
     ]
    ],
    [
     "sticking to a decision once i have made it, even if you see it differently",
     [
      1,
      2
     ]
    ],
    [
     "you giving in when we can't agree on something small",
     [
      1,
      2
     ]
    ],
    [
     "changing my mind when you bring a better argument",
     [
      4
     ]
    ],
    [
     "hearing from you, straight, when i was wrong",
     [
      4
     ]
    ],
    [
     "you telling me i was right, once things have calmed down",
     [
      1
     ]
    ],
    [
     "explaining why i acted the way i did, before i say sorry",
     [
      1,
      2
     ]
    ],
    [
     "putting a small fight aside and enjoying the evening anyway",
     [
      4
     ]
    ]
   ],
   "t": [
    "being right or understanding",
    "recht haben oder verstehen",
    "avoir raison ou comprendre",
    "tener razón o entender",
    "أن تكون على حق أم أن تفهم",
    "быть правым или понять"
   ],
   "x": [
    "this is where the ego speaks. you notice it when being right becomes more important than understanding, and when disagreement feels like disrespect. a relationship is not a contest. whoever can say \"you are right\" without adding anything is the stronger one.",
    "hier spricht das ego. du erkennst es, wenn recht haben wichtiger wird als verstehen und wenn widerspruch sich wie respektlosigkeit anfühlt. eine beziehung ist kein wettkampf. wer „du hast recht“ sagen kann, ohne etwas anzuhängen, ist der stärkere.",
    "c'est l'ego qui parle. tu le remarques quand avoir raison devient plus important que comprendre, et quand un désaccord ressemble à un manque de respect. une relation n'est pas une compétition. celui qui peut dire « tu as raison » sans rien ajouter est le plus fort.",
    "aquí habla el ego. lo notas cuando tener razón se vuelve más importante que entender, y cuando un desacuerdo se siente como una falta de respeto. una relación no es una competición. quien puede decir «tienes razón» sin añadir nada es el más fuerte.",
    "هنا يتكلم الأنا. تلاحظه حين يصبح أن تكون على حق أهم من أن تفهم، وحين يبدو الخلاف كأنه قلة احترام. العلاقة ليست منافسة. من يستطيع أن يقول «أنت على حق» دون أن يضيف شيئًا هو الأقوى.",
    "здесь говорит эго. ты замечаешь его, когда быть правым становится важнее, чем понять, и когда несогласие ощущается как неуважение. отношения не соревнование. сильнее тот, кто может сказать «ты прав» и ничего не добавить."
   ]
  },
  {
   "id": "outlook",
   "when": [
    [
     "being prepared for the worst, so nothing can disappoint me",
     [
      1,
      2
     ]
    ],
    [
     "complaining together about what is wrong in the world: it connects us",
     [
      1,
      2
     ]
    ],
    [
     "seeing the good in people first, until they show me otherwise",
     [
      4
     ]
    ],
    [
     "at the end of the day, talking first about what was good",
     [
      4
     ]
    ]
   ],
   "t": [
    "grey or colour",
    "grau oder bunt",
    "gris ou en couleurs",
    "gris o en color",
    "رمادي أم ملوّن",
    "серым или цветным"
   ],
   "x": [
    "how you look at the world shapes how you feel, how you think and how you act, and it shapes the person next to you too. heaviness is contagious, and so is lightness. you choose the glasses you look through, every day.",
    "wie du auf die welt schaust, prägt, wie du dich fühlst, wie du denkst und wie du handelst, und es prägt auch den menschen neben dir. schwere steckt an, leichtigkeit auch. du wählst jeden tag die brille, durch die du schaust.",
    "ta façon de regarder le monde façonne ce que tu ressens, ce que tu penses et ce que tu fais, et elle façonne aussi la personne à côté de toi. la lourdeur est contagieuse, la légèreté aussi. chaque jour, tu choisis les lunettes à travers lesquelles tu regardes.",
    "cómo miras el mundo da forma a cómo te sientes, cómo piensas y cómo actúas, y también a la persona que tienes al lado. el peso se contagia, y la ligereza también. cada día eliges las gafas con las que miras.",
    "طريقة نظرتك إلى العالم تشكّل ما تشعر به وكيف تفكر وكيف تتصرف، وتشكّل أيضًا من بجانبك. الثقل معدٍ، والخفة كذلك. كل يوم تختار النظارة التي تنظر من خلالها.",
    "то, как ты смотришь на мир, определяет, что ты чувствуешь, как думаешь и как поступаешь, и влияет на человека рядом с тобой. тяжесть заразительна, лёгкость тоже. каждый день ты выбираешь очки, через которые смотришь."
   ]
  }
 ],
 "ui": {
  "pure_says": ["what pure says", "was pure dazu sagt", "ce que pure en dit", "lo que dice pure", "ما يقوله pure", "что говорит pure"],
  "pure_says_note": ["read from your own answers, in the light of pure. trust is the foundation.", "aus euren eigenen antworten gelesen, im licht von pure. vertrauen ist das fundament.", "lu dans vos propres réponses, à la lumière de pure. la confiance est le fondement.", "leído en vuestras propias respuestas, a la luz de pure. la confianza es el fundamento.", "مقروء من إجاباتكما، في ضوء pure. الثقة هي الأساس.", "прочитано по вашим собственным ответам, в свете pure. в основе всего доверие."],
  "pure_says_none": ["nothing in these answers points to control, silence, anger, ego or a grey view.", "nichts in diesen antworten deutet auf kontrolle, schweigen, wut, ego oder einen grauen blick.", "rien dans ces réponses ne montre du contrôle, du silence, de la colère, de l'ego ou un regard gris.", "nada en estas respuestas apunta a control, silencio, ira, ego o una mirada gris.", "لا شيء في هذه الإجابات يشير إلى سيطرة أو صمت أو غضب أو أنا أو نظرة رمادية.", "ничто в этих ответах не указывает на контроль, молчание, гнев, эго или серый взгляд."],
  "tag": [
   "pure pact",
   "pure pact",
   "pure pact",
   "pure pact",
   "pure pact",
   "pure pact"
  ],
  "h1": [
   "the conversation most couples never have.",
   "das gespräch, das die meisten paare nie führen.",
   "la conversation que la plupart des couples n'ont jamais.",
   "la conversación que la mayoría de las parejas nunca tiene.",
   "الحديث الذي لا يخوضه معظم الأزواج أبدًا.",
   "разговор, который большинство пар так и не заводит."
  ],
  "lead": [
   "before you start a relationship, each of you says what matters, where the boundaries are and what you wish for. then you both see where you fit, where you need to talk and where it breaks.",
   "bevor ihr eine beziehung anfangt, sagt jeder von euch, was ihm wichtig ist, wo seine grenzen liegen und was er sich wünscht. dann seht ihr beide, wo ihr passt, wo ihr reden müsst und wo es bricht.",
   "avant de commencer une relation, chacun dit ce qui compte, où sont ses limites et ce qu'il souhaite. ensuite, vous voyez tous les deux où vous vous accordez, où il faut parler et où ça casse.",
   "antes de empezar una relación, cada uno dice lo que le importa, dónde están sus límites y lo que desea. después los dos veis dónde encajáis, dónde tenéis que hablar y dónde se rompe.",
   "قبل أن تبدآ علاقة، يقول كل منكما ما يهمه وأين حدوده وما يتمناه. بعدها تريان معًا أين تتوافقان، وأين تحتاجان إلى الحديث، وأين ينكسر الأمر.",
   "прежде чем начать отношения, каждый говорит, что ему важно, где его границы и чего он хочет. потом вы оба видите, где совпадаете, где нужно поговорить и где всё ломается."
  ],
  "step1": [
   "you fill it in. the standards are already there: you rate them and add your own.",
   "du füllst aus. die standards stehen schon da: du bewertest sie und ergänzt deine eigenen.",
   "tu remplis. les standards sont déjà là : tu les notes et tu ajoutes les tiens.",
   "tú rellenas. los estándares ya están ahí: los valoras y añades los tuyos.",
   "تملأ أنت. المعايير موجودة مسبقًا: تقيّمها وتضيف معاييرك.",
   "ты заполняешь. стандарты уже есть: ты их оцениваешь и добавляешь свои."
  ],
  "step2": [
   "you send the link. your answers stay hidden until the other has answered too.",
   "du schickst den link. deine antworten bleiben verborgen, bis der andere auch geantwortet hat.",
   "tu envoies le lien. tes réponses restent cachées jusqu'à ce que l'autre ait répondu aussi.",
   "envías el enlace. tus respuestas quedan ocultas hasta que el otro también responde.",
   "ترسل الرابط. تبقى إجاباتك مخفية حتى يجيب الطرف الآخر أيضًا.",
   "ты отправляешь ссылку. твои ответы скрыты, пока другой тоже не ответит."
  ],
  "step3": [
   "you both see the comparison: what fits, what to talk about, where it breaks.",
   "ihr seht beide den vergleich: was passt, worüber ihr reden müsst, wo es bricht.",
   "vous voyez tous les deux la comparaison : ce qui colle, ce dont il faut parler, où ça casse.",
   "los dos veis la comparación: lo que encaja, de qué hablar, dónde se rompe.",
   "تريان المقارنة معًا: ما يتوافق، وما يحتاج إلى حديث، وأين ينكسر الأمر.",
   "вы оба видите сравнение: что совпадает, о чём поговорить, где ломается."
  ],
  "privacy": [
   "no account, no database. your answers live only in the link you send.",
   "kein konto, keine datenbank. deine antworten stecken nur in dem link, den du schickst.",
   "pas de compte, pas de base de données. tes réponses vivent seulement dans le lien que tu envoies.",
   "sin cuenta, sin base de datos. tus respuestas viven solo en el enlace que envías.",
   "بلا حساب ولا قاعدة بيانات. إجاباتك موجودة فقط في الرابط الذي ترسله.",
   "без аккаунта и базы данных. твои ответы живут только в ссылке, которую ты отправляешь."
  ],
  "name": [
   "your first name",
   "dein vorname",
   "ton prénom",
   "tu nombre",
   "اسمك الأول",
   "твоё имя"
  ],
  "iam": [
   "i am",
   "ich bin",
   "je suis",
   "soy",
   "أنا",
   "я"
  ],
  "man": [
   "a man",
   "ein mann",
   "un homme",
   "un hombre",
   "رجل",
   "мужчина"
  ],
  "woman": [
   "a woman",
   "eine frau",
   "une femme",
   "una mujer",
   "امرأة",
   "женщина"
  ],
  "start": [
   "start",
   "los geht's",
   "commencer",
   "empezar",
   "ابدأ",
   "начать"
  ],
  "of": [
   "{i} of {n}",
   "{i} von {n}",
   "{i} sur {n}",
   "{i} de {n}",
   "{i} من {n}",
   "{i} из {n}"
  ],
  "rate_hint": [
   "how do you stand on each point? skip what you don't want to answer.",
   "wie stehst du zu jedem punkt? was du nicht beantworten willst, lässt du aus.",
   "que penses-tu de chaque point ? passe ce à quoi tu ne veux pas répondre.",
   "¿qué opinas de cada punto? salta lo que no quieras responder.",
   "ما موقفك من كل نقطة؟ تجاوز ما لا تريد الإجابة عنه.",
   "как ты относишься к каждому пункту? пропусти то, на что не хочешь отвечать."
  ],
  "next": [
   "next",
   "weiter",
   "suivant",
   "siguiente",
   "التالي",
   "дальше"
  ],
  "back": [
   "back",
   "zurück",
   "retour",
   "atrás",
   "رجوع",
   "назад"
  ],
  "own": [
   "your own points",
   "deine eigenen punkte",
   "tes propres points",
   "tus propios puntos",
   "نقاطك الخاصة",
   "твои пункты"
  ],
  "own_hint": [
   "anything that is not on the list, up to five. name the thing itself, not a rule: \"sundays with the family\", not \"no work on sundays\".",
   "alles, was nicht auf der liste steht, bis zu fünf. nenn die sache selbst, keine regel: „sonntags familie“, nicht „sonntags keine arbeit“.",
   "tout ce qui n'est pas sur la liste, jusqu'à cinq. nomme la chose elle-même, pas une règle : « le dimanche en famille », pas « pas de travail le dimanche ».",
   "todo lo que no está en la lista, hasta cinco. nombra la cosa en sí, no una regla: «domingos en familia», no «nada de trabajo los domingos».",
   "كل ما ليس في القائمة، حتى خمس نقاط. سمِّ الشيء نفسه لا القاعدة: «الأحد للعائلة»، لا «لا عمل يوم الأحد».",
   "всё, чего нет в списке, до пяти пунктов. называй саму вещь, а не правило: «воскресенье с семьёй», а не «никакой работы в воскресенье»."
  ],
  "own_ph": [
   "for example: sundays with the family",
   "zum beispiel: sonntags familie",
   "par exemple : le dimanche en famille",
   "por ejemplo: domingos en familia",
   "مثلًا: الأحد للعائلة",
   "например: воскресенье с семьёй"
  ],
  "add": [
   "add",
   "hinzufügen",
   "ajouter",
   "añadir",
   "أضف",
   "добавить"
  ],
  "remove": [
   "remove",
   "entfernen",
   "retirer",
   "quitar",
   "احذف",
   "убрать"
  ],
  "finish": [
   "finish",
   "fertig",
   "terminer",
   "terminar",
   "إنهاء",
   "готово"
  ],
  "ready": [
   "your pact is ready.",
   "dein pact ist fertig.",
   "ton pact est prêt.",
   "tu pact está listo.",
   "ميثاقك جاهز.",
   "твой pact готов."
  ],
  "send_hint": [
   "send this link. the other sees your answers only after answering too.",
   "schick diesen link. der andere sieht deine antworten erst, wenn er selbst geantwortet hat.",
   "envoie ce lien. l'autre ne voit tes réponses qu'après avoir répondu.",
   "envía este enlace. el otro ve tus respuestas solo después de responder.",
   "أرسل هذا الرابط. لن يرى الطرف الآخر إجاباتك إلا بعد أن يجيب.",
   "отправь эту ссылку. другой увидит твои ответы только после того, как ответит сам."
  ],
  "copy": [
   "copy link",
   "link kopieren",
   "copier le lien",
   "copiar enlace",
   "انسخ الرابط",
   "копировать ссылку"
  ],
  "copied": [
   "copied",
   "kopiert",
   "copié",
   "copiado",
   "تم النسخ",
   "скопировано"
  ],
  "share": [
   "send",
   "senden",
   "envoyer",
   "enviar",
   "أرسل",
   "отправить"
  ],
  "msg_a": [
   "my pure pact for us. fill in yours, then we both see where we fit: {url}",
   "mein pure pact für uns. füll deinen aus, dann sehen wir beide, wo wir passen: {url}",
   "mon pure pact pour nous. remplis le tien, puis nous verrons où nous nous accordons : {url}",
   "mi pure pact para nosotros. rellena el tuyo y veremos dónde encajamos: {url}",
   "ميثاقي pure pact لنا. املأ ميثاقك، ثم نرى معًا أين نتوافق: {url}",
   "мой pure pact для нас. заполни свой, и мы увидим, где совпадаем: {url}"
  ],
  "msg_b": [
   "my answers are in. here is our comparison: {url}",
   "meine antworten sind drin. hier ist unser vergleich: {url}",
   "mes réponses sont là. voici notre comparaison : {url}",
   "mis respuestas están dentro. aquí está nuestra comparación: {url}",
   "إجاباتي جاهزة. هذه مقارنتنا: {url}",
   "мои ответы готовы. вот наше сравнение: {url}"
  ],
  "got_m": [
   "{name} has sent you his pure pact.",
   "{name} hat dir seinen pure pact geschickt.",
   "{name} t'a envoyé son pure pact.",
   "{name} te ha enviado su pure pact.",
   "أرسل لك {name} ميثاقه pure pact.",
   "{name} отправил тебе свой pure pact."
  ],
  "got_f": [
   "{name} has sent you her pure pact.",
   "{name} hat dir ihren pure pact geschickt.",
   "{name} t'a envoyé son pure pact.",
   "{name} te ha enviado su pure pact.",
   "أرسلت لك {name} ميثاقها pure pact.",
   "{name} отправила тебе свой pure pact."
  ],
  "got_lead": [
   "fill in yours. then you both see where you fit. you see the answers only after you have answered yourself.",
   "füll deinen aus. dann seht ihr beide, wo ihr passt. die antworten siehst du erst, wenn du selbst geantwortet hast.",
   "remplis le tien. ensuite, vous verrez tous les deux où vous vous accordez. tu ne vois les réponses qu'après avoir répondu.",
   "rellena el tuyo. después los dos veréis dónde encajáis. ves las respuestas solo después de responder.",
   "املأ ميثاقك. بعدها تريان معًا أين تتوافقان. لن ترى الإجابات إلا بعد أن تجيب بنفسك.",
   "заполни свой. потом вы оба увидите, где совпадаете. ответы ты увидишь только после того, как ответишь сам."
  ],
  "fit": [
   "{p}% fit",
   "{p}% passen",
   "{p}% d'accord",
   "{p}% encaja",
   "توافق {p}%",
   "{p}% совпадает"
  ],
  "breaks": [
   "where it breaks",
   "wo es bricht",
   "là où ça casse",
   "donde se rompe",
   "أين ينكسر الأمر",
   "где ломается"
  ],
  "talk": [
   "talk about it",
   "redet darüber",
   "parlez-en",
   "hablad de ello",
   "تحدثا عن هذا",
   "обсудите это"
  ],
  "fits": [
   "what fits",
   "was passt",
   "ce qui colle",
   "lo que encaja",
   "ما يتوافق",
   "что совпадает"
  ],
  "show": [
   "show all",
   "alle zeigen",
   "tout afficher",
   "mostrar todo",
   "اعرض الكل",
   "показать всё"
  ],
  "none_break": [
   "nothing breaks: no point has need it on one side and don't want it on the other.",
   "nichts bricht: kein punkt hat auf einer seite brauche ich und auf der anderen will ich nicht.",
   "rien ne casse : aucun point n'a indispensable d'un côté et je ne veux pas de l'autre.",
   "nada se rompe: ningún punto tiene imprescindible de un lado y no lo quiero del otro.",
   "لا شيء ينكسر: لا نقطة فيها «ضروري لي» من جهة و«لا أريده» من الأخرى.",
   "ничего не ломается: ни один пункт не стоит «обязательно» с одной стороны и «не хочу» с другой."
  ],
  "owns": [
   "own points",
   "eigene punkte",
   "points personnels",
   "puntos propios",
   "نقاط خاصة",
   "свои пункты"
  ],
  "send_back": [
   "send the comparison back",
   "schick den vergleich zurück",
   "renvoie la comparaison",
   "devuelve la comparación",
   "أرسل المقارنة",
   "отправь сравнение обратно"
  ],
  "send_back_hint": [
   "{name} sees the comparison once you send this link.",
   "{name} sieht den vergleich, sobald du diesen link schickst.",
   "{name} verra la comparaison dès que tu enverras ce lien.",
   "{name} verá la comparación en cuanto envíes este enlace.",
   "سيرى {name} المقارنة بمجرد أن ترسل هذا الرابط.",
   "{name} увидит сравнение, как только ты отправишь эту ссылку."
  ],
  "new_pact": [
   "start your own pact",
   "eigenen pact starten",
   "commencer ton propre pact",
   "empezar tu propio pact",
   "ابدأ ميثاقك الخاص",
   "начать свой pact"
  ],
  "broken": [
   "this link is incomplete. ask for it to be sent again.",
   "dieser link ist unvollständig. lass ihn dir noch einmal schicken.",
   "ce lien est incomplet. demande qu'on te le renvoie.",
   "este enlace está incompleto. pide que te lo envíen de nuevo.",
   "هذا الرابط غير مكتمل. اطلب إرساله مرة أخرى.",
   "ссылка неполная. попроси прислать её ещё раз."
  ],
  "note": [
   "a start for a conversation, not a contract. talk about every point, especially the ones that fit too easily.",
   "ein anfang für ein gespräch, kein vertrag. redet über jeden punkt, gerade über die, die zu leicht passen.",
   "un début de conversation, pas un contrat. parlez de chaque point, surtout de ceux qui collent trop facilement.",
   "un comienzo para hablar, no un contrato. hablad de cada punto, sobre todo de los que encajan demasiado fácil.",
   "بداية لحديث، لا عقد. تحدثا عن كل نقطة، خاصة تلك التي تتوافق بسهولة زائدة.",
   "начало разговора, а не договор. обсудите каждый пункт, особенно те, что совпадают слишком легко."
  ],
  "loved": [
   "how each of you feels loved",
   "woran jeder von euch liebe spürt",
   "ce qui fait sentir l'amour à chacun",
   "cómo siente el amor cada uno",
   "كيف يشعر كل منكما بالحب",
   "как каждый из вас чувствует любовь"
  ],
  "loved_none": [
   "no need it here.",
   "hier kein brauche ich.",
   "aucun indispensable ici.",
   "ningún imprescindible aquí.",
   "لا «ضروري لي» هنا.",
   "здесь нет «обязательно»."
  ]
 }
};
