/* НАСТРОЙКИ ШКОЛЫ — замените на свои */
const SCHOOL = {
  name: "Название вашей школы",
  link: "https://example.com",           // ссылка на запись на пробный урок
  cta: "Записаться на пробный урок"
};

/* СЛОВАРЬ. Формат: [выражение, перевод, значение по-английски, пример]
   В примере часть, которую надо угадать, берётся в {фигурные скобки}. */
const DECKS = {
  idioms: {
    title: "Идиомы",
    topics: {
      "Учёба и работа": [
        ["hit the books","засесть за учёбу","to start studying hard","Exams are next week, so I need to {hit the books}."],
        ["learn by heart","выучить наизусть","to memorise completely","We had to {learn} the whole speech {by heart}."],
        ["pass with flying colours","сдать блестяще","to succeed with a very high result","She {passed} the test {with flying colours}."],
        ["burn the midnight oil","сидеть до поздней ночи","to work or study late at night","He was {burning the midnight oil} to finish his essay."],
        ["learn the ropes","освоиться в новом деле","to learn how a job is done","It took me a month to {learn the ropes} at the new office."],
        ["cut corners","халтурить, срезать углы","to do something cheaply or carelessly to save time","If you {cut corners}, the bridge won't be safe."],
        ["think outside the box","мыслить нестандартно","to find unusual solutions","To win this contest you have to {think outside the box}."],
        ["call it a day","закончить на сегодня","to stop working","We've done enough, let's {call it a day}."]
      ],
      "Чувства": [
        ["over the moon","на седьмом небе","extremely happy","She was {over the moon} when she got the scholarship."],
        ["down in the dumps","в унынии","sad and without energy","He's been {down in the dumps} since his team lost."],
        ["have butterflies in one's stomach","волноваться","to feel very nervous","I always {have butterflies in my stomach} before going on stage."],
        ["lose one's temper","выйти из себя","to suddenly become angry","Dad {lost his temper} and started shouting."],
        ["on edge","на нервах","nervous and easily upset","Everyone was {on edge} while waiting for the results."],
        ["get cold feet","струсить в последний момент","to suddenly feel too afraid to do something","He wanted to try skydiving but {got cold feet}."],
        ["keep one's chin up","не вешать нос","to stay cheerful in difficulty","{Keep your chin up}, you'll do better next time."]
      ],
      "Общение": [
        ["break the ice","растопить лёд","to make people feel relaxed at first meeting","The teacher told a joke to {break the ice}."],
        ["spill the beans","проболтаться","to reveal a secret","Who {spilled the beans} about the surprise party?"],
        ["beat about the bush","ходить вокруг да около","to avoid saying something directly","Stop {beating about the bush} and tell me what happened."],
        ["get the wrong end of the stick","понять всё неправильно","to misunderstand a situation","You've {got the wrong end of the stick}: I wasn't complaining."],
        ["hit the nail on the head","попасть в точку","to say exactly the right thing","You {hit the nail on the head} with that comment."],
        ["see eye to eye","сходиться во взглядах","to agree","My sister and I don't always {see eye to eye}."],
        ["pull someone's leg","разыгрывать кого-то","to tease someone by saying something untrue","Relax, I'm only {pulling your leg}."]
      ],
      "Жизнь и случай": [
        ["once in a blue moon","крайне редко","very rarely","My uncle visits us {once in a blue moon}."],
        ["a piece of cake","проще простого","something very easy","The first task was {a piece of cake}."],
        ["cost an arm and a leg","стоить бешеных денег","to be very expensive","That laptop must have {cost an arm and a leg}."],
        ["under the weather","нездоровится","slightly ill","I'm feeling a bit {under the weather} today."],
        ["the last straw","последняя капля","the final problem that makes you give up","Losing my keys was {the last straw}."],
        ["a blessing in disguise","нет худа без добра","a bad thing that turns out to be good","Missing that bus was {a blessing in disguise}."],
        ["in the same boat","в одной лодке","in the same difficult situation","Don't complain, we're all {in the same boat}."],
        ["bite off more than one can chew","взять на себя слишком много","to try to do more than you are able to","With five courses, I've {bitten off more than I can chew}."]
      ]
    }
  },
  phrasal: {
    title: "Фразовые глаголы",
    topics: {
      "Учёба": [
        ["look up","найти (в словаре)","to search for information","I had to {look up} the word in a dictionary."],
        ["hand in","сдать (работу)","to give work to a teacher","Please {hand in} your essays by Friday."],
        ["catch up with","догнать, наверстать","to reach the same level as others","After my illness I had to {catch up with} the class."],
        ["fall behind","отстать","to make slower progress than others","If you skip lessons, you'll {fall behind}."],
        ["go over","повторить, проверить","to review carefully","Let's {go over} the answers once more."],
        ["figure out","разобраться, понять","to understand after thinking","I can't {figure out} this equation."],
        ["drop out","бросить учёбу","to leave a course before finishing","He {dropped out} of university in his second year."]
      ],
      "Отношения": [
        ["get along with","ладить","to have a friendly relationship","Do you {get along with} your neighbours?"],
        ["fall out with","поссориться","to stop being friends after an argument","She {fell out with} her best friend over money."],
        ["look up to","уважать, равняться","to admire and respect","I've always {looked up to} my grandmother."],
        ["let down","подвести","to disappoint someone","I promised to help, and I won't {let} you {down}."],
        ["take after","быть похожим на родственника","to resemble a parent or relative","You {take after} your father: same smile."],
        ["bring up","воспитывать","to care for a child until adulthood","She was {brought up} by her aunt."],
        ["make up","помириться","to become friends again","They argued but soon {made up}."]
      ],
      "Дела и планы": [
        ["put off","отложить","to postpone","Never {put off} until tomorrow what you can do today."],
        ["call off","отменить","to cancel","The match was {called off} because of the storm."],
        ["set up","основать, учредить","to start a business or organisation","They {set up} a charity in 2015."],
        ["carry out","проводить, выполнять","to perform a task or research","Scientists {carried out} a series of experiments."],
        ["look forward to","ждать с нетерпением","to feel excited about a future event","I {look forward to} hearing from you."],
        ["come up with","придумать","to think of an idea","Who {came up with} this brilliant plan?"],
        ["give up","бросить, сдаться","to stop doing or trying","Don't {give up}, you're almost there!"]
      ],
      "Повседневное": [
        ["run out of","израсходовать запас","to have no more of something","We've {run out of} milk."],
        ["turn down","отклонить; убавить","to refuse an offer","He {turned down} the job offer."],
        ["put up with","терпеть, мириться","to tolerate","I can't {put up with} this noise any longer."],
        ["break down","сломаться","to stop working (of a machine)","Our car {broke down} on the motorway."],
        ["pick up","нахвататься, выучить на практике","to learn without formal lessons","She {picked up} some Spanish while travelling."],
        ["come across","случайно наткнуться","to find by chance","I {came across} an old photo in the attic."],
        ["get over","оправиться","to recover from an illness or shock","It took him weeks to {get over} the flu."]
      ]
    }
  }
};
