'use strict';
const misstepRows=`
bump|Uy! Teka, may ikukwento ako, sandali lang.~Sorry, hinahabol ko yung ride ko.~Saglit lang naman!|Sinabi na niyang nagmamadali siya.|Ay go, ingat. Next time na yung kwento.
neighbor|Anong unit mo? Mag-isa ka lang ba rito?~Uh, bakit?~Wala lang, curious.|Masyadong personal para sa unang sakay sa elevator.|Sorry, wala pala akong kailangan malaman nun. Hi lang dapat.
party|Teka guys, ako muna. Mas malala yung nangyari sa ’kin.~Di pa pala tapos yung kwento niya.~Ay, sandali lang talaga ’to.|Sumingit ka bago matapos yung kwento.|Sorry, tinapos mo nga muna. Ano nangyari after?
name|Uy, Ma… Mark? Mario?~Paolo.~Sure ka? Haha.|Hula nang hula imbes na tanungin siya.|Sorry, Paolo. Nag-blank ako. Good to see you.
sports|Papasok ako sa next game ha.~May pila pa po.~Isang game lang naman.|Nilampasan mo yung mga nauna.|Ay sorry, di ko nakita. Saan magpapalista?
line|Ang bagal nila no? Boycott na dapat.~Ah, first time ko rito.~Grabe sanay ka sa ganyan?|Binigyan mo ng reklamo yung taong gusto lang umorder.|Haha gutom lang ako. Dito ba magsisimula yung pila?
quiet|Tahimik mo naman. Galit ka ba?~Hindi naman.~Bakit puro oo lang sagot mo?|Pinapadefend mo yung katahimikan niya.|Ay sorry. Sige, enjoy ka muna.
kid|Anong address n’yo? Punta kami mamaya.~Di ko po alam.~Text mo mama mo ngayon.|Sa magulang dapat dumaan ang lakad at private details.|Hi lang muna. Sa parent mo na ako magtatanong.
parent|Sabi ng anak ko si [child] daw may kasalanan kanina.~Ha? Anong nangyari?~Lagi raw eh.|Unang hello pa lang, bintang na agad.|Sorry, wala pa akong buong kwento. Ako pala yung parent ni [child].
relative|Asawa ka na? Bakit wala kang kasama?~Ah, hindi.~Kailan pa ba?|Pinagpaliwanag mo siya ng personal na bagay.|Sorry, napaka-personal pala nun. Saan pala kayo galing ngayon?
elder|Tita, bakit di n’yo alam gumamit nung app?~Ngayon ko lang nakita eh.~Madali lang naman.|Nagmukha siyang pinagtatawanan imbes na tinutulungan.|Ay sorry po. Gusto n’yo ituro ko yung isang button?
nosy|Sekreto ha, pero actually ito lahat ng numbers…~Pwede ko bang sabihin kay Tita?~Ay wag pala.|Sumagot ka kahit ayaw mong kumalat.|Wait, private pala yun. Paki-keep muna between us.
coworker|Sino dito yung mga dapat kong iwasan?~First day mo pa lang, di ba?~Para prepared lang.|Gossip agad bago mo pa kilala ang team.|Haha, ibang tanong na lang. Saan kayo nagla-lunch?
employee|Sama ka sa lunch. Bawal tumanggi.~May lakad po sana ako.~Cancel mo muna.|Invite ng boss puwedeng marinig bilang utos.|Go sa lakad mo. Optional yung lunch, no worries.
partnersoffice|Ikaw ba yung kinukwento niyang laging late?~Ah, kinukwento niya ako?~Oo, marami siyang sinasabi.|Nagdala ka ng private na usapan sa introduction.|Sorry, off yung joke. Nice meeting you. Kumusta yung event?
prof|Prof, urgent. Explain n’yo po lahat ng lesson?~Aling part?~Lahat po, di ko gets.|Malaki yung request, walang part na masimulan.|Sa problem 3 po ako na-stuck, dun sa second step.
public|Mayor, pa-special favor naman. Sandali lang.~Papunta pa po ako sa stage.~Sige na, favor lang.|Passing hello lang, ginawa mong ambush request.|Good evening po. Enjoy the event.
disagree|Boboto ka sa kanya? Akala ko matalino ka.~Ha? Personal na ’yan.~Totoo naman.|Ininsulto mo yung tao imbes na pag-usapan yung issue.|Sorry, personal yung banat ko. Iba lang tayo ng tingin dun sa issue.
movie|Hindi mo lang gets yung Avengers.~Gets ko. Di ko lang gusto.~Panoorin mo ulit.|Ginawa mong quiz yung panlasa niya.|Fair. Enjoy ako dun, pero di talaga pareho taste natin.
gossip|Alam ko kung bakit siya na-hire. Nepo baby ’yan.~May proof ka?~Sabi ng isang kakilala.|Ginawa mong fact yung sabi-sabi.|Di ko pala alam. Wag na nating ulitin na parang confirmed.
offended|Joke lang. Ang sensitive mo naman.~Hindi naman nakakatawa sa ’kin.~Eh yun yung humor ko.|Pinagtanggol mo yung joke imbes na ayusin yung comment.|Sorry, below the belt yun. Di ko na uulitin.
negative|Ikaw na naman? Puro ka reklamo.~May nangyari talaga ngayon.~Lagi naman.|Tinawag mong problema yung tao, hindi yung paulit-ulit na usapan.|Sorry. Wala lang akong bandwidth ngayon. Bukas na lang tayo magkwento.
push|Siguro pwede kung… ewan, tingnan natin.~Ayun, yes na yun ha?~Hindi pala.|Hindi malinaw ang no, kaya akala niya may agreement.|Linawin ko lang: hindi ako makakapunta.
overshare|Okay lang ako, pero eto lahat ng away namin at buong GC…~Uy, okay lang ba ikwento ’yan?~Wag mo na lang sabihin.|Nadagdag yung private details ng ibang tao.|Ay, private pala yung part na yun. Short version, pagod lang ako lately.
badnews|May oras ka naman ngayon. Tawag ako, kailangan mo makinig.~May meeting ako.~Five minutes lang, promise.|Kailangan mo ng kausap, pero di mo chineck kung available siya.|Free ka ba later? May gusto lang akong ikwento. Okay lang kung bukas.
askhelp|Tulungan mo akong ayusin lahat nito please.~Anong kailangan?~Basta ayusin mo na.|Hindi alam kung ano talaga ang hinihingi mo.|Pwede mo bang i-check yung first page lang? Ako na sa rest.
pitch|Ito na gawin natin. Magugustuhan mo ’to, promise.~Mukhang dagdag trabaho.~Basta ako nagsabi.|Di mo sinagot yung concern niya.|Ako muna magse-set up. Subukan sa isang order, stop kung mas mabagal.
vent|Madali lang yan, mag-resign ka na.~Gusto ko lang sana magkwento.~Hindi, makinig ka sa ’kin.|Binigyan mo ng solusyon bago malaman kung anong kailangan niya.|Sorry, nauna yung advice ko. Ano nangyari after?
follow|Hello??? Ako ’to. Naalala mo ba ako?~Sorry, sino ’to?~Grabe, nakalimutan mo na.|Pinag-guess mo pa kung sino ka.|Hi, [name] from game night. Ito pala yung link na nabanggit ko.
reconnect|Buhay ka pa pala. Di ka na marunong mangamusta?~Busy lang lately.~Lagi namang busy.|May guilt trip bago pa mag-hello.|Uy, nakita ko yung old photo natin. Naalala kita, kumusta?
call|Sige bye na… ano pa pala nangyari after?~Actually may mahaba pang kwento.~Ah sige, tuloy mo.|Binuksan mo ulit yung call na gusto mo nang tapusin.|Sorry, singit ko lang. Kailangan ko nang mag-go. Next time na yung rest.
followup|??? Nag-seen ka lang.~Busy ako kanina.~One reply lang naman.|Pinuna mo yung tao imbes na sabihin kung ano ang kailangan.|Quick follow-up lang: okay pa ba Friday pickup? If not, let me know.
pass|Ang pangit nung offer. Sino papayag dyan?~Okay, no problem.~Talaga namang lugi ako.|Pwede kang tumanggi nang hindi dinadawit yung judgment niya.|Pass muna ako sa offer, pero salamat sa pag-check.
plan|Tara!~Kailan?~Kahit kailan. Kayo na bahala.|Wala pa ring planong madaling sagutin.|Saturday 3 p.m. coffee? If di kaya, next time.
sell|Available. Bilhin mo na ngayon.~Pwede makita condition?~Nasa ad na lahat.|Tinulak yung sale bago masagot yung tanong.|Yes, available. May maliit na dent dito, send ko photo.
haggle|Ang mahal mo! Three thousand lang ’yan dapat.~Pass po.~Wala naman bibili nyan.|Insulto sa presyo imbes na actual offer.|Sorry sa wording. ₱3k budget ko. Gets ko po kung pass.
firm|Yung offer mo nakakatawa.~Nag-ask lang naman ako.~Sayang oras ko.|Pwede kang mag-set ng price nang walang insulto.|Salamat sa offer. Firm muna ako sa posted price.
pickup|Dyan na ako mamaya. Wait ka lang.~Anong oras?~Di ko pa alam, basta dyan ka.|Pinaghintay mo nang walang window.|Mga 4:15–4:30 sa main entrance. Confirm ko bago umalis.
buyer|Reserve mo agad. Di pa ako sure kailan kukunin.~May ibang buyer din po.~Wag mo muna ibenta.|Humingi ka ng hold nang walang commitment.|Okay lang kung first come. Message kita pag sure na pickup ko.
travel|Why don’t you speak English here?~I understand a little.~Can’t you find someone who does?|Tunog reklamo imbes na simpleng tanong.|Sorry. Market? This way? Thank you.
visitor|Where are you really from?~I live here.~No, originally. You don’t look local.|Kinuwestiyon mo yung sagot at itsura niya.|Sorry, I phrased that badly. Have you tried the food here yet?
grab|Bakit ang tagal mo? Nandito naman ako.~May guard po, di ako makapasok.~Ikaw na bahala.|Nagalit ka bago malaman yung problem sa pickup.|Nasa Gate 2 ako. Safe ba huminto dito o lipat ako sa loading bay?
thanks|Salamat. Next time bilisan mo lang.~Ah, okay.~Joke lang.|Binawi ng puna yung pasasalamat.|Salamat sa paghabol sa delivery kanina. Nakatulong talaga.
checkin|Kumusta appointment? Anong diagnosis?~Ayoko pa pag-usapan.~Sabihin mo na sa ’kin.|Check-in dapat, hindi pagkuha ng details.|No pressure magkwento. Naalala lang kita, hope okay ka.
newfriend|Every week na tayo ha. Promise mo.~Tingnan ko yung schedule ko.~Hindi, commit ka na.|Ginawang obligation yung invitation.|Next Friday may game ulit. Habol ka kung free, no pressure.
catchup|Sige kita tayo soon. Bahala ka magplano.~Okay, balitaan kita.~Basta ikaw maghanap araw.|Pareho kayong walang konkreto na mababalikan.|Free ako Sunday afternoon. Coffee near [place], mga 3?
sharelight|Na-promote ako!~Congrats. Ako nga, mas malaki yung ginawa ko last year…~Ah, okay.|Tinapatan mo agad yung good news niya.|Uy congrats! Anong pinaka-excited ka sa bagong role?
`;
const badParse=raw=>raw.split('~').map((line,i)=>[i%2===0?'You':'Them',line]);
window.missteps=Object.fromEntries(misstepRows.trim().split('\n').map(row=>{
 const [id,bad,why,repair]=row.split('|');return [id,{bad:badParse(bad),why,repair}];
}));
