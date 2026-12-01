javascript
window.QUESTION_BANK = (function() {
  var data = { A1: [], A2: [], B1: [], B2: [], C1: [], C2: [] };

  var a1 = [
    ['Book','Kitab','Məktəb','Alma'],['Water','Su','Od','Hava'],['House','Ev','Maşın','Ağac'],['Friend','Dost','Düşmən','Müəllim'],['Apple','Alma','Armud','Üzüm'],
    ['Sun','Günəş','Ay','Ulduz'],['Moon','Ay','Bulud','Yağış'],['Dog','İt','Pişik','Quş'],['Cat','Pişik','At','Balıq'],['Mother','Ana','Ata','Bacı'],
    ['Father','Ata','Qardaş','Əmi'],['School','Məktəb','Xəstəxana','Bazar'],['Teacher','Müəllim','Həkim','Sürücü'],['Student','Tələbə','Mühəndis','Aşpaz'],['Car','Maşın','Qatar','Təyyarə'],
    ['Bread','Çörək','Süd','Pendir'],['Milk','Süd','Çay','Qəhvə'],['Red','Qırmızı','Mavi','Yaşıl'],['Blue','Mavi','Sarı','Qara'],['Green','Yaşıl','Ağ','Boz'],
    ['Big','Böyük','Kiçik','Uzun'],['Small','Kiçik','Ağır','Geniş'],['Hot','İsti','Soyuq','Sərin'],['Cold','Soyuq','İlıq','Quru'],['Good','Yaxşı','Pis','Çətin'],
    ['Bad','Pis','Asan','Gözəl'],['Happy','Xoşbəxt','Kədərli','Yorğun'],['Sad','Kədərli','Şən','Cəsur'],['Morning','Səhər','Axşam','Gecə'],['Night','Gecə','Günorta','Səhər'],
    ['Day','Gün','Həftə','İl'],['Year','İl','Ay','Saat'],['Time','Vaxt','Məkan','Səs'],['Name','Ad','Soyad','Ünvan'],['City','Şəhər','Kənd','Ölkə'],
    ['Country','Ölkə','Küçə','Park'],['Money','Pul','Qızıl','Kağız'],['Work','İş','İstirahət','Oyun'],['Food','Yemək','İçki','Meyvə'],['Door','Qapı','Pəncərə','Divar'],
    ['Window','Pəncərə','Tavan','Döşəmə'],['Table','Masa','Stul','Çarpayı'],['Chair','Stul','Divan','Şkaf'],['Pen','Qələm','Dəftər','Pozan'],['Phone','Telefon','Saat','Kompyuter'],
    ['Hand','Əl','Ayaq','Baş'],['Eye','Göz','Qulaq','Burun'],['Head','Baş','Çiyin','Diz'],['Eat','Yemək','İçmək','Yatmaq'],['Drink','İçmək','Qaçmaq','Oxumaq']
  ];
  for (var i = 0; i < a1.length; i++) {
    var w = a1[i];
    data.A1.push({ q: 'What does "' + w[0] + '" mean?', a: w[1], b: w[2], c: w[3], ok: 1 });
    data.A1.push({ q: 'Translate into English: "' + w[1] + '"', a: w[2], b: w[0], c: w[3], ok: 2 });
  }

  var a2 = [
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
  for (var j = 0; j < a2.length; j++) {
    var p = a2[j];
    data.A2.push({ q: 'Past Simple of "' + p[0] + '": "Yesterday I ___ it."', a: p[2], b: p[1], c: p[3], ok: 2 });
    data.A2.push({ q: 'Choose the correct past form of "' + p[0] + '":', a: p[1], b: p[2], c: p[3], ok: 1 });
  }

  var b1 = [
    ['Call it a day','Stop working for today','Start working early','Make a phone call'],['Piece of cake','Something very easy','A difficult exam','A sweet dessert'],
    ['Break a leg','Good luck','Get injured','Run fast'],['Under the weather','Feeling slightly sick','Sunny forecast','Walking outside'],
    ['Once in a blue moon','Very rarely','Every single night','During full moon'],['Hit the sack','Go to sleep','Start fighting','Pack a bag'],
    ['Cost an arm and a leg','Very expensive','Very cheap','Free of charge'],['Bite the bullet','Face a hard situation bravely','Eat quickly','Avoid a problem'],
    ['Spill the beans','Reveal a secret','Cook dinner','Drop food'],['Let the cat out of the bag','Tell a secret by mistake','Buy a pet','Open a door'],
    ['Cut corners','Do something cheaply/fast','Turn left','Use scissors'],['Get out of hand','Lose control','Wash hands','Hold tightly'],
    ['Miss the boat','Miss an opportunity','Arrive at port','Swim fast'],['On the ball','Alert and competent','Playing football','Sitting down'],
    ['Pull someone’s leg','Joke with someone','Hurt someone','Help walk'],['See eye to eye','Agree completely','Look closely','Wear glasses'],
    ['Speak of the devil','Person appears when mentioned','Tell a scary story','Argue loudly'],['Time flies','Time passes very quickly','Airplanes depart','Look at a clock'],
    ['Wrap your head around','Understand something complex','Wear a hat','Feel dizzy'],['Better late than never','Better late than not at all','Always be late','Never show up'],
    ['Blessing in disguise','Good thing that seemed bad','Hidden gift','Religious ceremony'],['Beat around the bush','Avoid saying what you mean','Garden work','Walk in forest'],
    ['Back to the drawing board','Start over again','Draw a picture','Finish a project'],['Burn the midnight oil','Work or study late at night','Waste fuel','Turn off lights'],
    ['No pain, no gain','Hard work brings success','Avoid exercise','Take medicine']
  ];
  for (var k = 0; k < b1.length; k++) {
    var x1 = b1[k];
    data.B1.push({ q: 'What does "' + x1[0] + '" mean?', a: x1[1], b: x1[2], c: x1[3], ok: 1 });
    data.B1.push({ q: 'Which idiom means: "' + x1[1] + '"?', a: x1[2], b: x1[0], c: x1[3], ok: 2 });
    data.B1.push({ q: 'Idiom check: "' + x1[0] + '"', a: x1[0], b: x1[2], c: x1[3], ok: 1 });
    data.B1.push({ q: 'Meaning of "' + x1[0] + '" in English:', a: x1[3], b: x1[2], c: x1[1], ok: 3 });
  }

  var b2 = [
    ['Despite','___ the heavy rain, we went hiking.','Although','However'],['Unless','You will fail ___ you study harder.','if','provided'],
    ['Whereas','He loves cities, ___ she prefers nature.','despite','in spite of'],['Provided that','Borrow my car ___ you drive carefully.','unless','even though'],
    ['In order to','She woke up early ___ catch the train.','so that','for'],['Nevertheless','The task was tough; ___, they won.','although','despite'],
    ['Hardly','___ had I arrived when the phone rang.','Scarcely not','No sooner'],['Were','If I ___ you, I would accept the offer.','was','am'],
    ['Had known','If I ___ earlier, I would have helped.','knew','know'],['Used to','She ___ live in Baku years ago.','use to','using to'],
    ['Get used to','It takes time to ___ waking up at 6 AM.','used to','use to'],['Look forward to','I ___ meeting you next week.','look forward','looking forward'],
    ['Avoid','You should ___ making the same mistake.','to make','make'],['Suggest','He ___ going to the museum on Sunday.','suggested to go','suggested us go'],
    ['Capable of','She is ___ handling tough negotiations.','capable to','capable for'],['Accused of','He was ___ stealing confidential files.','accused for','accused with'],
    ['Succeed in','They finally ___ launching their startup.','succeeded to','succeeded at'],['Prevent from','The storm ___ us ___ leaving early.','prevented / to','prevented / of'],
    ['Result in','Poor planning can ___ serious delays.','result from','result to'],['Consist of','The course ___ twelve modules.','consists from','consists in'],
    ['Apologize for','He ___ being late to the meeting.','apologized to','apologized about'],['Rely on','You can always ___ her for advice.','rely in','rely at'],
    ['Take into account','We must ___ all possible risks.','take in account','take on account'],['Make up your mind','You need to ___ before Friday.','do up your mind','take up your mind'],
    ['Run out of','We have ___ coffee; let us buy some.','run away of','run off of']
  ];
  for (var m = 0; m < b2.length; m++) {
    var x2 = b2[m];
    data.B2.push({ q: x2[1], a: x2[0], b: x2[2], c: x2[3], ok: 1 });
    data.B2.push({ q: 'Select the accurate B2 grammar structure:', a: x2[2], b: x2[0], c: x2[3], ok: 2 });
    data.B2.push({ q: 'Which connector fits formal B2 English?', a: x2[3], b: x2[2], c: x2[0], ok: 3 });
    data.B2.push({ q: 'Identify the correct collocation:', a: x2[0], b: x2[3], c: x2[2], ok: 1 });
  }

  var c1 = [
    ['Ubiquitous','Present or found everywhere','Extremely rare','Temporary'],['Meticulous','Showing great attention to detail','Careless','Impulsive'],
    ['Pragmatic','Dealing with things realistically','Idealistic','Emotional'],['Ambiguous','Open to more than one meaning','Crystal clear','Unanimous'],
    ['Ephemeral','Lasting for a very short time','Eternal','Permanent'],['Resilient','Recovering quickly from difficulties','Fragile','Rigid'],
    ['Alleviate','Make suffering or a problem less severe','Aggravate','Ignore'],['Bolster','Support or strengthen','Undermine','Weaken'],
    ['Candid','Truthful and straightforward','Deceptive','Evasive'],['Detrimental','Tending to cause harm','Beneficial','Harmless'],
 
['Elusive','Difficult to find, catch, or achieve','Abundant','Obvious'],['Fluctuate','Rise and fall irregularly','Stabilize','Remain constant'],
['Gregarious','Fond of company; sociable','Introverted','Hostile'],['Hinder','Create difficulties resulting in delay','Facilitate','Accelerate'],
['Inevitable','Certain to happen; unavoidable','Preventable','Unlikely'],['Lucrative','Producing a great deal of profit','Unprofitable','Bankrupt'],
['Mitigate','Make less severe, serious, or painful','Intensify','Provoke'],['Nuance','A subtle difference in meaning','Bluntness','Uniformity'],
['Obsolete','No longer produced or used; outdated','Cutting-edge','Modern'],['Plausible','Seeming reasonable or probable','Absurd','Impossible'],
['Scrutinize','Examine or inspect closely','Glance over','Neglect'],['Substantiate','Provide evidence to support or prove','Refute','Contradict'],
['Tenacious','Tending to keep a firm hold; persistent','Indecisive','Yielding'],['Unprecedented','Never done or known before','Routine','Traditional'],
['Viable','Capable of working successfully','Impractical','Futile']
];
for (var n = 0; n < c1.length; n++) {
var x3 = c1[n];
data.C1.push({ q: 'C1 Vocabulary — "' + x3[0] + '" means:', a: x3[1], b: x3[2], c: x3[3], ok: 1 });
data.C1.push({ q: 'Which C1 word means "' + x3[1] + '"?', a: x3[2], b: x3[0], c: x3[3], ok: 2 });
data.C1.push({ q: 'Antonym check — Opposite of "' + x3[2] + '":', a: x3[3], b: x3[2], c: x3[0], ok: 3 });
data.C1.push({ q: 'Academic English: Precise term for "' + x3[1] + '":', a: x3[0], b: x3[3], c: x3[2], ok: 1 });
}
var c2 = [
['Pyrrhic victory','A victory won at too great a cost','An effortless triumph','A sudden defeat'],['Sycophant','Person who flatters to gain advantage','A fierce critic','Independent thinker'],
['Obfuscate','Render obscure, unclear, or confusing','Clarify','Illuminate'],['Magnanimous','Generous or forgiving toward a rival','Vindictive','Petty'],
['Esoteric','Understood by only a small group','Mainstream','Elementary'],['Perfunctory','Carried out with minimum effort','Thorough','Passionate'],
['Recalcitrant','Having an obstinately uncooperative attitude','Compliant','Obedient'],['Equivocate','Use ambiguous language to hide truth','Speak plainly','Confess'],
['Fastidious','Very attentive to accuracy and detail','Sloppy','Indifferent'],['Iconoclast','Person who attacks cherished beliefs','Traditionalist','Conformist'],
['Laconic','Using very few words','Verbose','Long-winded'],['Mendacious','Not telling the truth; lying','Veracious','Honest'],
['Nefarious','Wicked or criminal','Virtuous','Noble'],['Ostentatious','Characterized by pretentious display','Modest','Understated'],
['Panacea','A remedy for all difficulties','Poison','Obstacle'],['Quixotic','Exceedingly idealistic and impractical','Cynical','Calculating'],
['Sagacious','Having keen mental discernment','Foolish','Naive'],['Taciturn','Reserved or uncommunicative in speech','Talkative','Garrulous'],
['Ubiquity','Appearing everywhere at once','Rarity','Absence'],['Vicarious','Experienced through another person','Direct','Firsthand'],
['Zealous','Having great energy or enthusiasm','Apathetic','Lethargic'],['Anachronism','Belonging to another time period','Innovation','Prediction'],
['Cacophony','A harsh, discordant mixture of sounds','Harmony','Melody'],['Deleterious','Causing harm or damage','Salubrious','Helpful'],
['Ebullient','Cheerful and full of energy','Melancholic','Gloomy']
];
for (var r = 0; r < c2.length; r++) {
var x4 = c2[r];
data.C2.push({ q: 'C2 Mastery — Define "' + x4[0] + '":', a: x4[1], b: x4[2], c: x4[3], ok: 1 });
data.C2.push({ q: 'Select the C2 term meaning "' + x4[1] + '":', a: x4[2], b: x4[0], c: x4[3], ok: 2 });
data.C2.push({ q: 'Rhetoric: Which word contrasts with "' + x4[2] + '"?', a: x4[3], b: x4[2], c: x4[0], ok: 3 });
data.C2.push({ q: 'Native Lexicon: "' + x4[1] + '" corresponds to:', a: x4[0], b: x4[3], c: x4[2], ok: 1 });
}
return data;
})();
