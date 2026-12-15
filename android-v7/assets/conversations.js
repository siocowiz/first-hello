'use strict';
// Each small scene is an example between two people. Last row is a listening insight.
// Speaker order alternates. Keep IDs stable so an open example survives an update.
const topics = {
  catchup: 'Catching up',
  new: 'Meeting someone',
  court: 'Badminton',
  family: 'Family',
  school: 'Fellow parents',
  work: 'Business & work',
  old: 'School friends',
  play: 'Board games',
  care: 'A hard day',
};
const conversations = [];
for (const block of `
return catchup
Uy, kumusta? Ano’ng bago?~Hey, how’ve you been? What’s new?
Nagba-badminton na ulit ako.~I’m playing badminton again.
Ano’ng pinaka-miss mo?~Oh! What did you miss most?
Yung barkada. Ang tagal naming ’di nagkita.~My friends. We hadn’t seen each other in ages.
Parang mini-reunion pala!~That sounds fun! Like a little reunion.
“Ulit” is a chance to ask what they missed. Sometimes it’s the people.

queue new
Dito ba yung pila sa kape?~Is this the line for coffee?
Oo, pero parang hanggang lunch pa tayo dito.~Yeah, but we might be here till lunch.
Sakto, may oras pa akong pumili ng order.~Great, I’ve still got time to decide.
Ako nga, same order pa rin naman.~I’ll probably get the same thing I always do.
Ay, ano ’yan? Baka makigaya ako.~Oh, what’s that? I might copy you.
Playing along with their joke gives you both something to smile about.

pair court
Ang ganda nung drop mo kanina!~That was a lovely drop shot.
Tsamba lang ’yon!~Just luck!
Pati ba yung pangalawa?~Even the second one?
Haha, pinagpraktisan ko talaga ’yan.~Ha! I’ve actually been practicing it.
Kaya pala ang hirap basahin!~It shows! I couldn’t tell where it was going.
They called it luck. Mentioning the second shot shows you really noticed.

lumpia family
Tita, kayo po gumawa nitong lumpia?~Auntie, did you make these spring rolls?
Oo. Recipe pa ’to ng lola mo.~Yes. It’s your grandma’s recipe.
Si Lola rin nagturo sa inyo?~Did Grandma teach you how to make them?
Oo, pero taga-balat lang ako noon.~Yes, though I only got to peel things back then.
Puwede akong taga-balat next time!~I could do the peeling next time!
They shared a memory of Grandma. Offering to help could make a new one.

pickup school
Kumusta yung first week ng pasok?~How was the first week of school?
Hirap pa kami sa umaga.~Mornings are still rough.
Sa amin din. Tatlo anak ko, laging may kulang na medyas.~Same here. Three kids, always one sock missing.
Sa amin, buong sapatos!~Here it’s a whole shoe!
Ay, may nanalo na!~Okay, you win!
Sharing a small mess of your own helped another parent feel less alone.

shop work
Kumusta yung bagong branch?~How’s the new branch?
Pagod, pero nakauwi ako nang maaga kahapon.~Exhausting. But I got home early yesterday.
Uy, paano nangyari ’yon?~Hey, how did that happen?
Kaya na nilang mag-close kahit wala ako.~The team can close without me now.
Ang sarap siguro sa feeling na kaya na nila.~It must feel good to know they’ve got it.
Getting home early was the little win. Asking how it happened brought out the bigger one.

taft old
Naalala mo pa tambayan natin sa Taft?~Remember our old hangout on Taft?
Oo, yung lagi tayong nakikicharge!~The one where we always charged our laptops!
Grabe, parang doon na ako nag-IT.~I practically did my IT degree there.
Doon ko rin nakilala asawa ko.~That’s where I met my spouse, too.
Talaga? Paano kayo nagkakilala?~Really? How did you meet?
The story took a turn. A curious “How did you meet?” lets them tell it.

firstgame play
Kumusta yung first game mo?~How was your first game?
Nalito ako sa scoring.~The scoring threw me.
Ako rin nung una. Lalo na yung bonus.~Same here at first. Especially the bonus.
Yun! Doon ako nawala.~Yes! That’s where I got lost.
Gusto mo sabay tayo mag-score next round?~Want to score the next round together?
Naming the confusing part made it easier for a newcomer to ask for help.

rough care
Kumusta ka?~How are you doing?
Pagod. Ang haba ng linggong ’to.~Tired. It’s been a long week.
Gusto mong ikwento o tambay lang muna tayo?~Want to talk about it or just hang out?
Tambay lang muna.~Let’s just hang out.
Sige. Dito lang ako.~Sure. I’m here.
They asked for company. It’s okay to sit together without filling the silence.

memory catchup
Uy, natuloy yung trip n’yo ng dad mo?~Did you and your dad take that trip?
Oo! Naulan nga lang buong weekend.~Yes! It rained all weekend, though.
Naku. Ano’ng ginawa n’yo?~Oh no. What did you get up to?
Nagkape lang kami. Ang dami pala niyang kwento.~We just had coffee. Turns out he’s got stories.
Sarap ng ganung kwentuhan, ’no?~That kind of time with your dad sounds lovely.
You remembered the trip. The real highlight turned out to be coffee with Dad.

table new
Hi, may nakaupo na ba dito?~Hi, is anyone sitting here?
Wala, sige lang. First time ko dito.~Go ahead. It’s my first time here.
Ako rin, wala pa akong kilala. Ako nga pala si Alex.~Me too. I don’t know anyone yet. I’m Alex.
Sam. Akala ko ako lang!~Sam. I thought it was just me!
Dalawa na tayo, Sam. Sabay tayo sa buffet?~There’s two of us now, Sam. Buffet together?
Admitting you felt new gave them a chance to relax.

invite court
Lagi na tayong magkalaban ah.~We always seem to end up on opposite sides.
Kaya nga, kabisado mo na serve ko.~I know, you’ve figured out my serve.
Partners naman tayo sa Thursday?~Want to be partners on Thursday?
Tingnan ko pa, may lakad yung mga bata.~I’ll see. The kids might have plans.
Sige, kita na lang tayo pag nandito ka.~Sure, I’ll see you if you’re here.
They sound unsure. Leaving the invite open means they can decide later.

newyear family
Ang daming tikoy! May favorite ka ba?~So much tikoy! Do you have a favorite?
Yung plain, yung luto ni Papa.~The plain kind, the way Dad cooks it.
May style si Papa?~Does he have a special way of making it?
Tostado yung gilid. Inaagawan namin ’yon.~Crispy edges. We used to fight over those.
Haha, sa amin din, ubos agad yung kanto!~Same here, the corners disappear first!
The crispy edges are the part you both remember. That’s a story you can share.

event school
Nakita mo yung mga bata sa stage?~Did you see the kids on stage?
Oo! First time lumabas ng anak ko.~Yes! First time my kid went up there.
Uy, malaking bagay ’yon ah.~Oh, that’s a big step.
Last time, hanggang backstage lang kami.~Last time we only made it backstage.
Ikaw, kumusta ka nung umakyat siya?~How did you feel seeing them up there?
Everyone asks about the child. There’s a story in how the parent felt, too.

owner work
Paano ka napunta sa coffee business?~How did you get into the coffee business?
Dati tambayan lang namin ’to ng kapatid ko.~My sister and I used to hang out here.
Talaga? Tapos naging inyo na?~Really? And now you own it?
Oo, ayaw naming magsara nung nag-retire yung owner.~We didn’t want it to close when the owner retired.
Kaya pala kilala n’yo lahat ng suki.~That explains how you know all the regulars.
The story of how a business started can reveal what the owner cares about.

aim old
Ano’ng unang pumapasok sa isip mo pag AIM?~What stands out from your time at AIM?
Yung group namin. Laging nagdedebate.~Our group. We were always debating.
Sa case o sa oorderin na pagkain?~About the case or what to order for dinner?
Pareho! Hanggang ngayon ganyan kami.~Both! We’re still like that.
Uy, paano kayo nag-stay close?~That’s lovely. How have you stayed close?
You joked about the old days, then asked what keeps them close today.

teach play
Ang bilis nilang natuto ah. Paano mo tinuro?~They picked that up fast. How did you teach it?
Isang practice turn lang muna.~Just one practice turn first.
Napansin ko, hinayaan mo silang magkamali.~I noticed you let them make mistakes.
Oo, ayoko yung feeling na may exam.~Yeah, I hate feeling like there’s a test.
Kaya pala ang gaan sumali sa table mo.~That’s why it feels so easy to join your table.
“It’s easy to join your table” tells them exactly how they made you feel welcome.

listen care
Ano’ng nangyari sa meeting?~How did the meeting go?
Hindi natuloy yung project.~The project fell through.
Sayang. Ang tagal mong pinaghandaan ’yon.~That’s tough. You worked on it for so long.
Oo nga eh. Nakakapanghinayang.~Yeah. It’s hard to let it go.
Gusto mo bang maglabas muna ng sama ng loob?~Want to vent for a bit?
You remembered how hard they worked. That can mean more than a quick fix.

interest catchup
Kumusta na yung gitara mo?~How’s the guitar going?
Nakatambak. Naging busy eh.~Gathering dust. Life got busy.
Gets. Anong kanta sana gusto mong matutunan?~I get it. What song did you want to learn?
Yung paborito ng anak ko.~My kid’s favorite.
Uy, kakantahan mo siya?~Oh, are you going to sing it for them?
Asking about the song lets them share what they love without explaining the gap.

group new
Narinig ko yung Binondo. Food trip ba ’yan?~I heard Binondo. Are you talking about a food trip?
Oo, nagbabalak pa lang kami.~Yeah, we’re just planning one.
Puwede makinig? Naghahanap din ako ng bagong kainan.~Mind if I listen? I’m looking for new places too.
Sige! May suki ka ba doon?~Sure! Do you have a favorite there?
Mahilig ako sa hopia. Kayo, ano unang stop n’yo?~I love hopia. What’s your first stop?
They asked about your favorite spot. That’s an invitation to join in.

careful court
Kumusta laro mo today?~How did it feel out there today?
Kakabalik ko lang. Medyo alangan pa ako.~I’m just getting back into it. Still a little unsure.
Dahan-dahan lang tayo kung gusto mo.~We can take it easy if you like.
Salamat. Nahihiya akong magsabi.~Thanks. I felt awkward asking.
Ako rin gusto ko muna ng chill na rally.~I’d enjoy a relaxed rally too.
A slower rally lets them ease back in. They can explain more if they want to.

wedding family
Paano mo nakilala yung couple?~How do you know the couple?
Magkasama kami sa unang trabaho niya.~We worked together at her first job.
Ano siya noon?~What was she like back then?
Siya lagi yung nag-aaya sa bagong hire mag-lunch.~She always invited the new hires to lunch.
Hanggang ngayon! Kaya ang dami nating nandito.~She still does! That explains the crowd here.
Asking what she was like back then brought out something you both love about her.

rain school
Ang lakas ng ulan. May payong ka?~It’s pouring. Do you have an umbrella?
Meron, pero naiwan sa kotse.~I do, but it’s in the car.
Classic! Ako, lagi sa bahay naiiwan.~Classic! Mine’s usually at home.
Buti na lang maaga pa.~At least we’re early.
Kung gusto mo, sabay tayo hanggang parking.~We can share mine to the parking lot if you like.
A practical offer can be warmer than finding another question.

break work
Kumusta yung bagong schedule?~How’s the new schedule working out?
Mas maaga na akong nakakaalis.~I get to leave earlier now.
Ano’ng nagagawa mo sa extra time?~What do you get to do with that extra time?
Naaabutan ko na yung dinner sa bahay.~I’m home in time for dinner now.
Ang laking bagay nun. Salamat sa pagsabi.~That makes a big difference. Thanks for telling me.
When you’re the boss, thanking them here leaves the choice to share more with them.

code old
Naalala mo pa yung thesis demo natin?~Remember our thesis demo?
Yung gumana lang nung tapos na?~The one that only worked after we were done?
Oo! Ikaw yung kalmado pa nun.~Yes! You were the calm one.
Mukha lang. Nanginginig na kamay ko!~Only on the outside. My hands were shaking!
Di halata. Laking tulong mo sa akin nun.~I couldn’t tell. You really helped me that day.
It’s never too late to thank someone for a specific moment you still remember.

hobby play
Nakakapag-game night ka pa?~Do you still get to have game nights?
Sa bahay na lang, kasama mga bata.~Mostly at home now, with the kids.
Sino’ng pinakatuso sa inyo?~Who’s the sneakiest player in the house?
Yung bunso. Kunwari di alam yung rules.~The youngest. Pretends not to know the rules.
May strategy na bago pa magsimula!~Already playing before the game even starts!
A question about the kids brought out a story about the youngest.

limits care
Kumusta yung checkup?~How did the checkup go?
Ayoko muna pag-usapan.~I’d rather not talk about it yet.
Sige, salamat sa pagsabi.~Of course. Thanks for telling me.
Kwentuhan mo na lang ako ng iba.~Tell me about something else.
Alam mo ba kung sino tumalo sa akin sa board game?~Guess who beat me at a board game?
They asked to move on. Changing the subject shows you heard them.

walk catchup
Ano’ng ginagawa mo pag may free time?~What do you do when you get a little free time?
Lakad-lakad lang pag umaga.~Just a walk in the morning.
Ano’ng gusto mo sa umaga?~What do you like about mornings?
Tahimik. Wala pang tumatawag.~It’s quiet. Nobody’s calling yet.
Gets ko ’yan. Yung oras na sa ’yo lang.~I get that. A little time that’s just yours.
They like the quiet. Saying you get it can be enough.

intro new
Hi, ako si Sam. Sorry, ano ulit name mo?~Hi, I’m Sam. Sorry, what was your name again?
Jo! Sa launch tayo nagkita.~Jo! We met at the launch.
Jo, oo nga! Kumusta yung opening n’yo?~Jo, that’s right! How did your opening go?
Nakaraos din!~We made it through!
Congrats! Ano yung unang naubos?~Congrats! What sold out first?
It’s okay to ask for a name again. You still remembered their big day.

after court
Kain kayo after?~Are you eating after this?
May hinahabol akong dinner sa bahay.~I’m trying to make dinner at home.
Sige, next time na lang. Ang saya ng laro natin.~Another time, then. I loved our game.
Next week, same time?~Same time next week?
Game! Ako na bahala sa shuttle.~I’m in! I’ll bring the shuttles.
A warm goodbye leaves the door open without asking them to change their plans.

legacy family
Sino ’tong katabi mo sa picture, Pa?~Who’s that beside you in the photo, Dad?
Si Ben. Unang kasama ko sa tindahan.~Ben. The first person I worked with at the shop.
Ano’ng naaalala mo sa kanya?~What do you remember most about him?
Hinahatid niya ako pauwi pag gabi.~He used to walk me home after closing.
Ang bait naman. May picture pa ba kayo?~That was kind of him. Are there more photos?
A photo gave you a way to learn about someone who once looked after your parent.

schoolbreak school
May plano na kayo sa bakasyon?~Any plans for the school break?
Sa bahay lang muna.~Staying home this time.
Kami rin minsan. Ano’ng trip n’yong gawin sa bahay?~We do that sometimes too. What do you enjoy at home?
Movie night. Salitan kami sa pagpili.~Movie nights. We take turns choosing.
Pag mga bata ang pumili, ano’ng laging nauulit?~What do the kids keep picking on repeat?
Taking turns is a little family ritual. There’s a story in who picks what.

tech work
May tool ka bang talagang napakinabangan lately?~Any tools you’ve found genuinely useful lately?
AI para sa first draft ng emails.~AI for the first draft of emails.
Ako rin. Alin yung lagi mong binabago?~Same here. What do you always end up changing?
Yung tono. Parang hindi ako eh.~The tone. It doesn’t sound like me.
Oo! Bigla akong nagiging sobrang pormal.~I know! Suddenly I sound very formal.
They want to sound like themselves. You shared a time you felt that way too.

reunion old
Uy, ang tagal na! Saan ka na ngayon?~Hey, it’s been ages! Where are you based now?
Sa province na. Umuwi kami last year.~Back in the province. We moved last year.
Ano’ng paborito mo sa pag-uwi?~What’s your favorite part of being back?
Nakikita na ng mga anak ko yung lolo nila araw-araw.~My kids see their grandpa every day.
Ang saya nun. Ano’ng bonding nila?~That sounds lovely. What do they do together?
Asking about the best part of the move led to a story about Grandpa.

team play
Pansin ko puro co-op yung dala mo.~I noticed you brought all cooperative games.
Oo, ayokong may naiiwan pag natatalo.~Yeah, I don’t like anyone feeling left out when they lose.
Kaya pala kanina sinama mo agad yung bago.~That explains why you included the new player so quickly.
Naranasan ko na rin kasing maiwan.~I know what it feels like to be left out.
Buti nandito ka. Ang dali mong lapitan.~I’m glad you’re here. You’re easy to approach.
They know what it feels like to be left out. You let them know they belong here.

repair care
Uy, sorry. Naputol ko kwento mo.~Hey, sorry. I cut you off.
Okay lang, excited ka eh.~It’s okay, you were excited.
Sabi mo kanina may tumawag sa ’yo?~You said someone called you?
Oo, yung kapatid ko. Ang tagal naming di nag-usap.~My brother. We hadn’t talked in ages.
Nakikinig ako. Kumusta yung usap n’yo?~I’m listening. How did the call go?
You came back to their unfinished story. Now they know you still want to hear it.
`
  .trim()
  .split('\n\n')) {
  const [label, ...body] = block.split('\n');
  const [id, topic] = label.split(' ');
  const tip = body.pop();
  conversations.push({ id, topic, tip, lines: body.map((pair) => pair.split('~')) });
}

// Plain-language takeaways for use beyond this exact exchange.
const skills = {
  return: 'One word, a whole story',
  queue: 'A joke is an opening',
  pair: 'The second shot counts',
  lumpia: 'A family recipe',
  pickup: 'A little honesty',
  shop: 'A small win',
  taft: 'A surprise worth following',
  firstgame: 'Making it safe to ask',
  rough: 'Quiet counts too',
  memory: 'Remembering a detail',
  table: 'A shared first',
  invite: 'An easy invitation',
  newyear: 'A shared taste',
  event: 'A proud parent',
  owner: 'The story behind the shop',
  aim: 'An old joke still works',
  teach: 'The effect they had',
  listen: 'The effort behind the loss',
  interest: 'Room for a fresh start',
  group: 'A way into the group',
  careful: 'A gentler pace',
  wedding: 'One story says a lot',
  rain: 'A small kindness',
  break: 'Space to choose',
  code: 'A belated thank-you',
  hobby: 'Who’s at the table?',
  limits: 'A change of subject',
  walk: 'A quiet ending',
  intro: 'An honest reset',
  after: 'Leaving the door open',
  legacy: 'The person in the photo',
  schoolbreak: 'The fun in ordinary days',
  tech: 'A familiar frustration',
  reunion: 'What home means',
  team: 'Feeling included',
  repair: 'Picking up the thread',
};

// The tiny detail that changes the next reply. Indices refer to the speaker's turn.
const details = {
  return: [1, 'ulit', 'again'],
  queue: [1, 'hanggang lunch', 'till lunch'],
  pair: [1, 'Tsamba', 'luck'],
  lumpia: [1, 'lola mo', 'grandma’s'],
  pickup: [1, 'Hirap', 'rough'],
  shop: [1, 'maaga', 'early'],
  taft: [3, 'asawa ko', 'my spouse'],
  firstgame: [1, 'scoring', 'scoring'],
  rough: [3, 'Tambay lang', 'hang out'],
  memory: [3, 'ang dami pala niyang kwento', 'he’s got stories'],
  table: [1, 'First time', 'first time'],
  invite: [3, 'Tingnan ko pa', 'I’ll see'],
  newyear: [1, 'luto ni Papa', 'Dad cooks it'],
  event: [3, 'hanggang backstage', 'only made it backstage'],
  owner: [1, 'tambayan', 'hang out'],
  aim: [3, 'Hanggang ngayon', 'still'],
  teach: [3, 'may exam', 'a test'],
  listen: [1, 'Hindi natuloy', 'fell through'],
  interest: [1, 'busy', 'busy'],
  group: [3, 'May suki ka', 'a favorite'],
  careful: [1, 'alangan', 'unsure'],
  wedding: [3, 'bagong hire', 'new hires'],
  rain: [1, 'naiwan', 'in the car'],
  break: [3, 'dinner sa bahay', 'home in time'],
  code: [3, 'Nanginginig', 'shaking'],
  hobby: [1, 'mga bata', 'the kids'],
  limits: [1, 'Ayoko muna', 'rather not'],
  walk: [3, 'Tahimik', 'quiet'],
  intro: [1, 'sa launch', 'the launch'],
  after: [1, 'dinner', 'dinner'],
  legacy: [1, 'Unang kasama', 'first person'],
  schoolbreak: [3, 'Salitan', 'take turns'],
  tech: [3, 'hindi ako', 'like me'],
  reunion: [1, 'Umuwi', 'moved'],
  team: [3, 'maiwan', 'left out'],
  repair: [3, 'Ang tagal', 'in ages'],
};
