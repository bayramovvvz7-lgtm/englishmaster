window.QUESTION_BANK = (function() {
  var data = { A1: [], A2: [], B1: [], B2: [], C1: [], C2: [] };

  var a1Words = [
    ['Book','Kitab','Məktəb','Alma',1],['Water','Su','Od','Hava',1],['House','Ev','Maşın','Ağac',1],['Friend','Dost','Düşmən','Müəllim',1],['Apple','Alma','Armud','Üzüm',1],
    ['Sun','Günəş','Ay','Ulduz',1],['Moon','Ay','Bulud','Yağış',1],['Dog','İt','Pişik','Quş',1],['Cat','Pişik','At','Balıq',1],['Mother','Ana','Ata','Bacı',1],
    ['Father','Ata','Qardaş','Əmi',1],['School','Məktəb','Xəstəxana','Bazar',1],['Teacher','Müəllim','Həkim','Sürücü',1],['Student','Tələbə','Mühəndis','Aşpaz',1],['Car','Maşın','Qatar','Təyyarə',1],
    ['Bread','Çörək','Süd','Pendir',1],['Milk','Süd','Çay','Qəhvə',1],['Red','Qırmızı','Mavi','Yaşıl',1],['Blue','Mavi','Sarı','Qara',1],['Green','Yaşıl','Ağ','Boz',1],
    ['Big','Böyük','Kiçik','Uzun',1],['Small','Kiçik','Ağır','Geniş',1],['Hot','İsti','Soyuq','Sərin',1],['Cold','Soyuq','İlıq','Quru',1],['Good','Yaxşı','Pis','Çətin',1],
    ['Bad','Pis','Asan','Gözəl',1],['Happy','Xoşbəxt','Kədərli','Yorğun',1],['Sad','Kədərli','Şən','Cəsur',1],['Morning','Səhər','Axşam','Gecə',1],['Night','Gecə','Günorta','Səhər',1],
    ['Day','Gün','Həftə','İl',1],['Year','İl','Ay','Saat',1],['Time','Vaxt','Məkan','Səs',1],['Name','Ad','Soyad','Ünvan',1],['City','Şəhər','Kənd','Ölkə',1],
    ['Country','Ölkə','Küçə','Park',1],['Money','Pul','Qızıl','Kağız',1],['Work','İş','İstirahət','Oyun',1],['Food','Yemək','İçki','Meyvə',1],['Door','Qapı','Pəncərə','Divar',1],
    ['Window','Pəncərə','Tavan','Döşəmə',1],['Table','Masa','Stul','Çarpayı',1],['Chair','Stul','Divan','Şkaf',1],['Pen','Qələm','Dəftər','Pozan',1],['Phone','Telefon','Saat','Kompyuter',1],
    ['Hand','Əl','Ayaq','Baş',1],['Eye','Göz','Qulaq','Burun',1],['Head','Baş','Çiyin','Diz',1],['Eat','Yemək','İçmək','Yatmaq',1],['Drink','İçmək','Qaçmaq','Oxumaq',1]
  ];
  for (var i = 0; i < a1Words.length; i++) {
    var w = a1Words[i];
    data.A1.push({ q: 'What does "' + w[0] + '" mean?', a: w[1], b: w[2], c: w[3], ok: w[4] });
    data.A1.push({ q: 'Translate into English: "' + w[1] + '"', a: w[2], b: w[0], c: w[3], ok: 2 });
  }

  var a2Pairs = [
    ['go','went','goed','going'],['buy','bought','buyed','buying'],['see','saw','seed','seeing'],['come','came','comed','coming'],['take','took','taked','taking'],
    ['make','made','maked','making'],['know','knew','knowed','knowing'],['get','got','getted','getting'],['give','gave','gived','giving'],['find','found','finded','finding'],
    ['think','thought','thinked','thinking'],['tell','told','telled','telling'],['become','became','becomed','becoming'],['leave','left','leaved','leaving'],['feel','felt','feeled','feeling'],
    ['bring','brought','bringed','bringing'],['begin','began','begined','beginning'],['keep','kept','keeped','keeping'],['hold','held','holded','holding'],['write','wrote','writed','writing'],
    ['stand','stood','standed','standing'],['hear','heard','heared','hearing'],['let','let','letted','letting'],['mean','meant','meaned','meaning'],['set','set','setted','setting'],
    ['meet','met','meeted','meeting'],['run','ran','runned','running'],['pay','paid','payed','paying'],['sit','sat','sitted','sitting'],['speak','spoke','speaked','speaking'],
    ['lie','lay','lied','lying'],['lead','led','leaded','leading'],['read','read','readed','reading'],['grow','grew','growed','growing'],['lose','lost','losed','losing'],
    ['fall','fell','falled','falling'],['send','sent','sended','sending'],['build','built','builded','building'],['understand','understood','understanded','understanding'],['draw','drew','drawed','drawing'],
    ['break','broke','breaked','breaking'],['spend','spent','spended','spending'],['cut','cut','cutted','cutting'],['rise','rose','rised','rising'],['drive','drove','drived','driving'],
    ['wear','wore','weared','wearing'],['choose','chose','choosed','choosing'],['seek','sought','seeked','seeking'],['throw','threw','throwed','throwing'],['catch','caught','catched','catching']
  ];
  for (var j = 0; j < a2Pairs.length; j++) {
    var p = a2Pairs[j];
    data.A2.push({ q: 'Past Simple of "' + p[0] + '": "Yesterday I ___ it."', a: p[2], b: p[1], c: p[3], ok: 2 });
    data.A2.push({ q: 'Choose the correct past form of "' + p[0] + '":', a: p[1], b: p[2], c: p[3], ok: 1 });
  }

  var b1Items = [
    ['Call it a day','Stop working for today','Start working early','Make a phone call',1],
    ['Piece of cake','Something very easy','A difficult exam','A sweet dessert',1],
    ['Break a leg','Good luck','Get injured','Run fast',1],
    ['Under the weather','Feeling slightly sick','Sunny forecast','Walking outside',1],
    ['Once in a blue moon','Very rarely','Every single night','During full moon',1],
    ['Hit the sack','Go to sleep','Start fighting','Pack a bag',1],
    ['Cost an arm and a leg','Very expensive','Very cheap','Free of charge',1],
    ['Bite the bullet','Face a hard situation bravely','Eat quickly','Avoid a problem',1],
    ['Spill the beans','Reveal a secret','Cook dinner','Drop food',1],
    ['Let the cat out of the bag','Tell a secret by mistake','Buy a pet','Open a door',1],
    ['Cut corners','Do something cheaply/fast','Turn left','Use scissors',1],
    ['Get out of hand','Lose control','Wash hands','Hold tightly',1],
    ['Miss the boat','Miss an opportunity','Arrive at port','Swim fast',1],
    ['On the ball','Alert and competent','Playing football','Sitting down',1],
    ['Pull someone’s leg','Joke with someone','Hurt someone','Help walk',1],
    ['See eye to eye','Agree completely','Look closely','Wear glasses',1],
    ['Speak of the devil','Person appears right when mentioned','Tell a scary story','Argue loudly',1],
    ['Time flies','Time passes very quickly','Airplanes depart','Look at a clock',1],
    ['Wrap your head around','Understand something complex','Wear a hat','Feel dizzy',1],
    ['Better late than never','Better to arrive late than not at all','Always be late','Never show up',1],
    ['Blessing in disguise','Good thing that seemed bad at first','Hidden gift','Religious ceremony',1],
    ['Beat around the bush','Avoid saying what you mean','Garden work','Walk in forest',1],
    ['Back to the drawing board','Start over again','Draw a picture','Finish a project',1],
    ['Burn the midnight oil','Work or study late at night','Waste fuel','Turn off lights',1],
    ['No pain, no gain','Hard work is needed for success','Avoid exercise','Take medicine',1]
  ];
  for (var k = 0; k < b1Items.length; k++) {
    var b1 = b1Items[k];
    data.B1.push({ q: 'What does "' + b1[0] + '" mean?', a: b1[1], b: b1[2], c: b1[3], ok: b1[4] });
    data.B1.push({ q: 'Which idiom means: "' + b1[1] + '"?', a: b1[2], b: b1[0], c: b1[3], ok: 2 });
    data.B1.push({ q: 'Complete the idiom: "' + b1[0].split(' ')[0] + ' ..."', a: b1[0], b: b1[2], c: b1[3], ok: 1 });
    data.B1.push({ q: 'In conversation, "' + b1[0] + '" is used to express:', a: b1[3], b: b1[2], c: b1[1], ok: 3 });
  }

  var b2Items = [
    ['Despite','___ the heavy rain, we went hiking.','Although','However',1],
    ['Unless','You will fail ___ you study harder.','if','provided',1],
    ['Whereas','He loves city life, ___ she prefers the countryside.','despite','in spite of',1],
    ['Provided that','You can borrow my car ___ you drive carefully.','unless','even though',1],
    ['In order to','She woke up early ___ catch the first train.','so that','for',1],
    ['Nevertheless','The task was tough; ___, they succeeded.','although','despite',1],
    ['Hardly','___ had I arrived when the phone rang.','Scarcely not','No sooner',1],
    ['Were','If I ___ in your shoes, I would accept the offer.','was','am',1],
    ['Had known','If I ___ earlier, I would have helped you.','knew','know',1],
    ['Used to','She ___ live in Baku before moving abroad.','use to','using to',1],
    ['Get used to','It takes time to ___ waking up at 6 AM.','used to','use to',1],
    ['Look forward to','I ___ meeting you next week.','look forward','looking forward',1],
    ['Avoid','You should ___ making the same mistake twice.','to make','make',1],
    ['Suggest','He ___ going to the museum on Sunday.','suggested to go','suggested us go',1],
    ['Capable of','She is ___ handling complex negotiations.','capable to','capable for',1],
    ['Accused of','He was ___ stealing confidential files.','accused for','accused with',1],
    ['Succeed in','They finally ___ launching their startup.','succeeded to','succeeded at',1],
    ['Prevent from','The storm ___ us ___ leaving the airport.','prevented / to','prevented / of',1],
    ['Result in','Poor planning can ___ serious delays.','result from','result to',1],
    ['Consist of','The course ___ twelve interactive modules.','consists from','consists in',1],
    ['Apologize for','He ___ being late to the meeting.','apologized to','apologized about',1],
    ['Rely on','You can always ___ her for honest advice.','rely in','rely at',1],
    ['Take into account','We must ___ all possible risks.','take in account','take on account',1],
    ['Make up your mind','You need to ___ before Friday.','do up your mind','take up your mind',1],
    ['Run out of','We have ___ coffee; let us buy some.','run away of','run off of',1]
  ];
  for (var m = 0; m < b2Items.length; m++) {
    var b2 = b2Items[m];
    data.B2.push({ q: b2[1], a: b2[0], b: b2[2], c: b2[3], ok: 1 });
    data.B2.push({ q: 'Select the accurate B2 grammar structure:', a: b2[2], b: b2[0], c: b2[3], ok: 2 });
    data.B2.push({ q: 'Which connector/phrase fits formal B2 English?', a: b2[3], b: b2[2], c: b2[0], ok: 3 });
    data.B2.push({ q: 'Identify the correct collocation:', a: b2[0], b: b2[3], c: b2[2], ok: 1 });
  }

  var c1Words = [
    ['Ubiquitous','Present or found everywhere','Extremely rare','Temporary',1],
    ['Meticulous','Showing great attention to detail','Careless','Impulsive',1],
Use code with caution.
['Pragmatic','Dealing with things sensibly and realistically','Idealistic','Emotional',1],
['Ambiguous','Open to more than one interpretation','Crystal clear','Unanimous',1],
['Ephemeral','Lasting for a very short time','Eternal','Permanent',1],
['Resilient','Able to recover quickly from difficulties','Fragile','Rigid',1],
['Alleviate','Make suffering or a problem less severe','Aggravate','Ignore',1],
['Bolster','Support or strengthen','Undermine','Weaken',1],
['Candid','Truthful and straightforward','Deceptive','Evasive',1],
['Detrimental','Tending to cause harm','Beneficial','Harmless',1],
['Elusive','Difficult to find, catch, or achieve','Abundant','Obvious',1],
['Fluctuate','Rise and fall irregularly in number or amount','Stabilize','Remain constant',1],
['Gregarious','Fond of company; sociable','Introverted','Hostile',1],
['Hinder','Create difficulties resulting in delay','Facilitate','Accelerate',1],
['Inevitable','Certain to happen; unavoidable','Preventable','Unlikely',1],
['Lucrative','Producing a great deal of profit','Unprofitable','Bankrupt',1],
['Mitigate','Make less severe, serious, or painful','Intensify','Provoke',1],
['Nuance','A subtle difference in meaning or expression','Bluntness','Uniformity',1],
['Obsolete','No longer produced or used; out of date','Cutting-edge','Modern',1],
['Plausible','Seeming reasonable or probable','Absurd','Impossible',1],
['Scrutinize','Examine or inspect closely and thoroughly','Glance over','Neglect',1],
['Substantiate','Provide evidence to support or prove','Refute','Contradict',1],
['Tenacious','Tending to keep a firm hold; persistent','Indecisive','Yielding',1],
['Unprecedented','Never done or known before','Routine','Traditional',1],
['Viable','Capable of working successfully; feasible','Impractical','Futile',1]
];
for (var n = 0; n < c1Words.length; n++) {
var c1 = c1Words[n];
data.C1.push({ q: 'C1 Vocabulary — "' + c1[0] + '" means:', a: c1[1], b: c1[2], c: c1[3], ok: 1 });
data.C1.push({ q: 'Which C1 word means "' + c1[1] + '"?', a: c1[2], b: c1[0], c: c1[3], ok: 2 });
data.C1.push({ q: 'Antonym check — Opposite of "' + c1[2] + '":', a: c1[3], b: c1[2], c: c1[0], ok: 3 });
data.C1.push({ q: 'Academic English: Choose the precise term for "' + c1[1] + '":', a: c1[0], b: c1[3], c: c1[2], ok: 1 });
}
var c2Words = [
['Pyrrhic victory','A victory won at too great a cost','An effortless triumph','A sudden defeat',1],
['Sycophant','A person who acts obsequiously to gain advantage','A fierce critic','An independent thinker',1],
['Obfuscate','Render obscure, unclear, or unintelligible','Clarify','Illuminate',1],
['Magnanimous','Generous or forgiving, especially toward a rival','Vindictive','Petty',1],
['Esoteric','Intended for or understood by only a small group','Mainstream','Elementary',1],
['Perfunctory','Carried out with minimum effort or reflection','Thorough','Passionate',1],
['Recalcitrant','Having an obstinately uncooperative attitude','Compliant','Obedient',1],
['Equivocate','Use ambiguous language to conceal the truth','Speak plainly','Confess',1],
['Fastidious','Very attentive to accuracy and detail','Sloppy','Indifferent',1],
['Iconoclast','A person who attacks cherished beliefs or institutions','Traditionalist','Conformist',1],
['Laconic','Using very few words','Verbose','Long-winded',1],
['Mendacious','Not telling the truth; lying','Veracious','Honest',1],
['Nefarious','Wicked or criminal','Virtuous','Noble',1],
['Ostentatious','Characterized by vulgar or pretentious display','Modest','Understated',1],
['Panacea','A solution or remedy for all difficulties','Poison','Obstacle',1],
['Quixotic','Exceedingly idealistic; unrealistic and impractical','Cynical','Calculating',1],
['Sagacious','Having or showing keen mental discernment','Foolish','Naive',1],
['Taciturn','Reserved or uncommunicative in speech','Talkative','Garrulous',1],
['Ubiquity','The fact of appearing everywhere at once','Rarity','Absence',1],
['Vicarious','Experienced in the imagination through another person','Direct','Firsthand',1],
['Zealous','Having or showing great energy or enthusiasm','Apathetic','Lethargic',1],
['Anachronism','A thing belonging to a period other than that in which it exists','Innovation','Prediction',1],
['Cacophony','A harsh, discordant mixture of sounds','Harmony','Melody',1],
['Deleterious','Causing harm or damage','Salubrious','Helpful',1],
['Ebullient','Cheerful and full of energy','Melancholic','Gloomy',1]
];
for (var r = 0; r < c2Words.length; r++) {
var c2 = c2Words[r];
data.C2.push({ q: 'C2 Mastery — Define "' + c2[0] + '":', a: c2[1], b: c2[2], c: c2[3], ok: 1 });
data.C2.push({ q: 'Select the C2 term meaning "' + c2[1] + '":', a: c2[2], b: c2[0], c: c2[3], ok: 2 });
data.C2.push({ q: 'Rhetoric & Nuance: Which word contrasts with "' + c2[2] + '"?', a: c2[3], b: c2[2], c: c2[0], ok: 3 });
data.C2.push({ q: 'Native-level Lexicon: "' + c2[1] + '" corresponds to:', a: c2[0], b: c2[3], c: c2[2], ok: 1 });
}
return data;
})();

