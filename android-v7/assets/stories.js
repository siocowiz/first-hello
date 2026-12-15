'use strict';
// Original parallel dialogues. The five-line opening is shared with the short example.
// # marks a scene break, ! a brief alternative ending, * a listening cue.
const bookTitles = {
  fine: ['The Fine Art of Small Talk', 'Debra Fine'],
  brooks: ['Talk', 'Alison Wood Brooks'],
  duhigg: ['Supercommunicators', 'Charles Duhigg'],
};
const editions = [];
for (const raw of `
@@return
#Back on the court
Oo! Pagdating ko, may sumigaw agad ng “Late ka na naman!” Parang last week lang kami naglaro. Dalawang taon na pala.~Yeah! I walked in and someone yelled, “Late again!” You’d think we played last week. It’s been two years.
Two years? Tapos yun pa rin ang bati? Ang consistent ah.~Two years, and that’s still your welcome? I admire the consistency.
Yung isa nga, dala pa rin yung malaking jug na may pangalan ng anak niya. Nasa college na yung bata ngayon.~One guy still brings that giant water jug with his kid’s name on it. The kid’s in college now.
Grabe. Sino unang nag-aya sa ’yo bumalik?~Wow. Who talked you into going back?
Si Jay. Ilang buwan na akong nasa GC. Puro heart lang ako sa pictures nila. Tapos isang gabi, *ako mismo ang minessage niya*.~Jay. I’d been in the group chat for months, just putting hearts on their photos. Then one night he *messaged me directly*.
Iba pag pangalan mo talaga yung tinatawag, ’no?~Feels different when someone asks you by name, doesn’t it?
Oo. Sabi niya, “Kulang kami ng isa sa Thursday. Sunduin kita?” Nakaabang na pala sa labas nung araw na ’yon. Wala na akong lusot.~Yeah. “We’re one short on Thursday. Want a ride?” Come Thursday he was already parked outside. No getting out of that one.
May service pa! Buti kasya pa sapatos mo. Ako, bumuka yung swelas ko minsan sa gitna ng rally.~Door to door service! Good thing your shoes still fit. I lost a sole in the middle of a rally once.
Ay, nangyari rin sa akin ’yan. May duct tape lagi si Jay sa bag. Kahit anong masira mo, may dala siyang pang-ayos.~I’ve done that too! Jay always carries duct tape in his bag. Whatever breaks, he’s got a fix for it.
Mukhang lahat kayo may utang na loob kay Jay.~Sounds like everyone on that court owes Jay a favor.
!Oo! Teka, siya na tumatawag. Nasa labas na naman siguro.~We do! Hang on, that’s him calling. Probably outside already.
!Sige, baka ma-late ka na naman. Pakisabi bilib ako sa kanya.~Go on, you’ll be late again. Tell him I’m impressed.
!Sasabihin ko. Kita tayo next week!~I’ll tell him. See you next week!
#The invitation
Dati, siya yung lagi naming kinukulit na lumabas. Pagkatapos ng laro uwi agad yun. Minsan sabay na kaming naghubad ng sapatos, pagtingin ko naka-motor na.~He used to be the one we had to talk into going out. He’d leave straight after a game. Once we started taking our shoes off together. I looked up and he was already on his bike.
Kaya medyo nakakagulat din na siya yung nag-aya sa ’yo?~So it was a surprise that he was the one who asked you back?
Oo. Mas close ako doon sa iba. Akala ko nga nung una baka may ipapakuha siya sa akin na gamit sa bahay.~Yeah, I’m closer to the others. At first I wondered if he just needed me to bring some gear from the house.
Baka yung isang rolyo ng duct tape. Pero sinundo ka pa talaga niya.~Maybe another roll of duct tape. But he did come all that way to pick you up.
Alam mo, nalaman ko lang nung pauwi na kami. Walo pala sila kahit wala ako. Hindi sila kulang.~You know what I found out on the way home? There were eight of them without me. They weren’t short a player.
Ah. Ginawan ka lang niya ng dahilan para sumama?~Oh. Did he make up a reason so you’d come along?
Oo. Natawa ako nung una. Tapos medyo naiyak ako sa kotse. Nakakahiya, pawis na nga ako, tumutulo pa sipon ko.~Yeah. First I laughed. Then I actually teared up in the car. So embarrassing. Already drenched in sweat and now my nose is running.
Grabe si Jay. Naalala ka niya kahit ang tagal mo nang wala.~Wow. All that time away and he was still thinking of you.
Kasi nung nawala ako sa laro, ako naman talaga yung hindi sumasagot. Akala ko *nagsawa na sila sa akin*.~When I stopped playing, I was the one who stopped replying. I figured *they’d given up on me*.
Gets ko yun. May kaibigan din akong ilang beses kong tinanggihan dahil sa trabaho. Pag maluwag na ako, ako na nahihiyang mag-text.~I know that feeling. I turned a friend down so many times because of work. By the time I was free, I felt awkward texting him.
Di ba? Ano pa bang sasabihin mo after six months? “Hi, buhay pa ako.”~Right? What do you even say after six months? “Hi, I’m still alive.”
Actually, parang ganyan yung sinend ko. Picture nung dati naming tambayan tapos “Buhay pa ba ’tong lugar na ’to?”~That’s pretty much what I sent. A photo of our old coffee place with “Is this place still alive?”
At buhay pa ba?~And was it?
Hindi na. Dental clinic na ngayon. Pero nagkape kami sa katabi.~Nope. It’s a dental clinic now. But we got coffee next door.
#Picking it up again
Ang saya nun. Minsan kasi iniisip ko kailangan ko munang ikwento lahat ng nangyari bago ako makabalik.~I love that. Sometimes I think I have to explain everything that happened before I can show up again.
Parang kailangan mong ipaliwanag yung dalawang taon na nawala ka bago ka makalaro?~Like you have to account for two whole years before you can play?
Oo. Tapos ang unang tanong sa akin ni Jay sa kotse, “Gutom ka?” Yun lang. Dumaan kami sa siomai.~Exactly. And the first thing Jay asked me in the car was, “Hungry?” That was it. We stopped for dumplings.
Anong ginawa mo nung nalaman mong kumpleto pala sila?~What did you do when you found out they had enough players?
Sinagot ko na yung siomai. Tapos sabi ko sa kanya, “Salamat ha. Di ako pupunta kung hindi mo ako sinundo.”~I paid for the dumplings. Then I told him, “Thanks. I wouldn’t have gone if you hadn’t come to get me.”
Ang ganda na nasabi mo sa kanya yun. Ako minsan saka ko lang naiisip sabihin pag nakauwi na ako.~I’m glad you told him that. Sometimes I only think to say those things after I get home.
Ako rin. Buti na lang traffic. Uy, free ka ba next Thursday? May court kami, seven ng gabi.~Same. Thank goodness for traffic. Hey, are you free next Thursday? We’ve got a court at seven.
Teka, ilan ba kayo talaga?~Hang on. How many players do you actually have?
Hahaha! Kumpleto na. Pero gusto kitang makalaro ulit.~Ha! We have enough. But I’d love to play with you again.
Game. Ako na bahala sa siomai pagkatapos.~I’m in. Dumplings are on me afterward.
>When a name matters|A group invitation can be easy to ignore. Asking who reached out uncovered the part that mattered.
>Room to come back|They worried the group had given up on them. Sharing your own awkward return made it easier to keep talking.
:brooks|Asking who invited them builds on “my friends.” The old joke about being late makes an easy exit.
:duhigg|When the ride brings up tears, the conversation shifts from a practical favor to belonging. Sharing a time you felt awkward too shows you understand.
@@queue
#In line for coffee
Iced americano, kahit malamig dito sa loob. Pero kung gutom ka, masarap yung ensaymada nila. Pa-init mo nang konti.~Iced Americano, even with the air conditioning on full blast. But if you’re hungry, try the ensaymada. Get them to warm it up.
Ay, yun pala yung mabango. Mukhang kabisado mo na rito. Madalas ka sa mga ganitong event?~Oh, that’s what smells so good. You know your way around. Do you come to these events often?
Sa kape, oo. Sa event, *first time*. Kanina pa ako paikot-ikot sa lobby. Ikaw?~For coffee, yes. The event is a *first for me*. I’ve been doing laps of the lobby. You?
First time ko rin. Naka-dalawang basa na ako nung program sa labas. Pati sponsors kilala ko na. Ako nga pala si Alex.~My first time too. I’ve read the program outside twice. I even know the sponsors now. I’m Alex, by the way.
Mika. Buti pa tayo may name tag. Saan mo nakuha yang tali na mahaba? Yung akin parang medalya sa intrams.~Mika. Thank goodness for name tags. Where’d you find a long strap? Mine looks like a school sports medal.
Doon sa registration, Mika. May extra sa dulo. Teka, ano ba yung sinalihan mo mamaya?~At registration, Mika. They’ve got spares at the far end. Which session did you sign up for?
Yung tungkol sa mga tindahan sa Binondo. Gusto ko makita yung mga lumang picture. Baka makita ko pa tindahan namin.~The one about shops in Binondo. I want to see the old photos. I might even spot our store.
Uy, may hahanapin ka palang specific. Ako rin yun ang pupuntahan ko. Mukhang tama yung pinilahan ko ah.~Oh, you’ve got something to look for. I’m going to that one too. Looks like I picked the right line.
!Tayo na yung susunod. Ano na, decided ka na sa order mo?~We’re up next. Have you made up your mind?
!Oo, yung ensaymada. Salamat sa tip, Mika. Kita tayo sa loob!~Yes, the ensaymada. Thanks for the tip, Mika. See you inside!
!See you, Alex!~See you, Alex!
#One sign in a photograph
Teka nga, may hawak ka bang floor plan? Hindi ko alam kung nasa tamang building tayo. Kanina pa ako sumusunod sa mga may parehong kulay ng ID.~Wait, do you have a floor plan? I’m not even sure we’re in the right building. I’ve just been following people with the same color badge.
Meron dito sa likod ng program. Buti na lang dalawang beses ko binasa. Nasa taas lang pala, sa tapat ng elevator.~It’s on the back of the program. Good thing I read it twice. Just upstairs, opposite the elevators.
Ay salamat. May fifteen minutes pa tayo. Sabi kasi ng organizer, ang dami raw pictures, kaya agahan ko raw kung may hinahanap ako.~Thank you. We’ve got fifteen minutes. The organizer said they have so many photos I should come early if I want to find something.
Paano mo makikilala yung tindahan n’yo kung luma na yung picture?~How will you recognize your shop if the pictures are really old?
May malaking pulang karatula kasi kami dati. Bakal yung mga letra. Yung isang letra, baliktad yung kabit ng tito ko. Madaling hanapin.~We used to have this huge red sign. Metal letters. My uncle put one of them on backward. Easy to spot.
Sinadya o hinayaan na lang?~On purpose or did he just leave it?
Naku, walang gustong umakyat ulit. Hanggang sa naging palatandaan na. “Baba ka doon sa baliktad yung S.”~Oh, nobody wanted to go back up there. Eventually it became a landmark. “Get off at the backward S.”
Ang galing. Mas maalala ko pa yun kaysa street number. Anong tinda n’yo noon?~I love it. I’d remember that better than a street number. What did you sell?
Mga butones, zipper, sinulid. Sabado ako taga-sort. Akala ko noon trabaho ko talaga. Yun pala para *may magawa ako* habang nagbabantay sila.~Buttons, zippers, thread. I sorted things on Saturdays. I thought it was a real job. Turns out it was just to *keep me busy* while they worked.
Ang seryoso mo siguro mag-sort. Yung anak ko nagpapalagay pa ng pangalan sa mesa pag tumutulong sa akin.~I bet you took it very seriously. My kid wants a nameplate on the desk whenever they help me out.
May pangalan din ako! Masking tape sa lata ng biskwit. Hanggang ngayon nasa bahay pa yung lata.~I had one! Masking tape on a biscuit tin. We still have that tin at home.
Ay, may sarili ka na palang exhibit. Ano laman ngayon?~You’ve got your own exhibit at home. What’s in it these days?
#A reason to say hello again
Mga resibo ni Mama. Siya talaga yung gustong pumunta ngayon. Sabi niya baka raw may makita akong picture ni Angkong sa pinto.~Mom’s receipts. She’s the one who wanted to come today. She thinks there might be a picture of my grandfather in the doorway.
Ah, kaya pala pati yung pinto importante. Siya ba yung madalas nandoon?~Oh, so the doorway matters too. Did he usually sit there?
Oo. Palagi siyang may maliit na bangko doon. Pag nakita ko siya, picture-an ko agad para kay Mama. Pasensya na, ang dami ko nang kwento.~Yeah. He always had a little stool out there. If I spot him, I’m sending Mom a picture right away. Sorry, I’ve been going on a bit.
Naku, excited na nga ako hanapin yung S. Kung gusto mo, sa kaliwa ako titingin, ikaw sa kanan.~I’m already looking forward to finding that S. If you like, I’ll take the left side of the room. You take the right.
Sige nga. Ikaw ba, anong pinunta mo dito? Baka naman may karatula ka rin.~Deal. What brought you here? Do you have a sign I should be looking out for too?
Mga lumang menu sana. May kainan kaming pinupuntahan dati ni Papa. Yung naaalala ko lang yung drawing ng isda sa plato.~I’m hoping for old menus. Dad used to take me to this little place. All I can remember is the fish drawn on the plates.
Isda sa plato, baliktad na S. Okay. Uy, tinatawag na yung order mo, Alex.~Fish on a plate, backward S. Got it. Hey, they’re calling your order, Alex.
Salamat, Mika. Kukunin ko lang ’to. Sabay na tayong pumasok?~Thanks, Mika. Let me grab this. Want to walk in together?
Sige. Daan muna tayo sa registration. Sumasakal na talaga ’tong medalya ko.~Sure. Let’s stop at registration first. This medal really is choking me.
>Two first-timers|A tiny admission about rereading the program gave Mika a reason to relax. Using her name made the goodbye personal.
>Something to look for|A backward letter gave two strangers a shared purpose. Mika even found a way to help you back.
:fine|A question about the line starts the chat. A quick introduction and a goodbye that uses Mika’s name make it easy to meet again.
:brooks|The jokes about the badge lighten the mood. A follow-up about the sign keeps the focus on Mika’s story before you share your own.
@@pair
#Between games
Dapat lang! Isang buwan akong nagpraktis kay Coach, iisang sulok lang ang target. Nagsawa na ata yung katabi naming court sa tunog.~I hope so! My coach had me hitting to the same corner for a month. The people on the next court must be sick of the sound.
Ako yung katabi n’yo minsan. Akala ko ang sipag mo lang magpulot ng shuttle.~I was next door one day. I just thought you really loved picking up shuttles.
Yan ang tunay kong talent. Ikaw, gaano ka na katagal naglalaro dito?~That’s my real talent. How long have you been playing here?
Mga dalawang taon na rin. Pero hanggang ngayon may isang tira akong takot gamitin pag dikit yung score.~About two years. There’s still one shot I’m scared to try when the score gets close.
Yung backhand mo? Sorry, nahalata ko kasi kanina. Inikutan mo talaga kahit muntik ka nang lumabas ng court.~Your backhand? Sorry, I noticed earlier. You ran all the way around it. Almost took yourself off the court.
Grabe, akala ko subtle ako. Kaya pala tinutukan mo yung side na yun.~Wow, I thought I was being subtle. So that’s why you kept aiming over there.
Ganyan din ako dati. Ang tagal bago ko sinubukan sa totoong game. Buti na lang *si Ate May yung partner ko*.~I used to do that too. Took me forever to try it in a real game. Lucky for me, *May was my partner*.
Si Ate May na laging may dalang saging para sa buong court?~May who brings bananas for the whole court?
!Oo. Ayan o, tinatawag na siya. Ikaw, pasok ka na rin?~Yes. Look, they’re calling her now. You going back in?
!Tubig muna ako. Salamat sa game. Next time, magugulat ka sa backhand ko.~Water first. Thanks for the game. Just wait till you see my backhand next time.
!Abangan ko ’yan!~I’ll be watching for it!
#The point they lost
Oo! Minsan dalawampu na sila, dose pa lang kami. Sabi niya, “O, libre na ’to. Subukan mo na yung pinagpraktisan mo.”~That’s her! Once they were on twenty and we were on twelve. She goes, “This one’s on the house. Try that shot you’ve been practicing.”
Match point mismo? Ang tapang din niya ah. Pumasok?~On match point? She’s brave. Did you get it in?
Sa net. Tapos tawanan kami. Paglabas namin, tinanong niya ako kung gusto ko ulit siyang partner sa susunod.~Straight into the net. We cracked up. And when we walked off, she asked if I wanted to partner with her again.
Yun yung gusto mong marinig pagkatapos mong itapon yung last point.~That’s exactly what you want to hear when you’ve just blown the last point.
Oo, kasi dati pag nagkamali ako, tumitingin muna ako sa likod. Tinitingnan ko kung *naiinis na yung partner ko*.~Yeah. Whenever I made a mistake, the first thing I used to do was look behind me to see if *my partner was annoyed*.
Naku, ako pa naman tahimik pag naglalaro. Minsan nagbibilang lang ako ng score sa isip ko. Baka mukha akong galit.~Oh no, I go quiet when I play. Half the time I’m just trying to remember the score. I probably look furious.
Kanina seryoso ka nga. Pero tinanong mo ako kung tama pa ba yung serve mo. Doon ko nalaman na pareho tayong naliligaw.~You did look serious. But then you asked me if it was your serve. That’s how I knew we were both lost.
Nung nakaraan, may nagtanong nga sa akin kung gusto ko pa raw ba siyang partner. Nagtaka ako kasi nanalo naman kami. Yun pala nakasimangot ako buong game.~Last time someone actually asked if I still wanted to be their partner. I was surprised because we’d won. Turns out I was frowning the whole game.
Buti nagsabi siya. Ako dati, lilipat na lang ako ng schedule pag feeling ko may naiinis sa akin. Ang hirap magtanong nang diretso, lalo na kung bago ka pa lang sa grupo.~I’m glad they said something. I used to just switch to another time slot if I thought I’d annoyed someone. It’s hard to ask directly, especially when you’re new.
Totoo. May mga araw ba na hindi ka na bumalik dahil doon?~Yeah. Were there days you stayed away because of that?
Meron. Isang beses umabot ng tatlong linggo. Nung bumalik ako, si Ate May yung unang kumaway sa akin. Naka-reserve na raw pangalan ko sa listahan nila.~Yeah, once for three weeks. When I came back May was the first person to wave at me. She said she’d put my name down on their list.
So kay Ate May, puwede kang pumalpak tapos sure ka pa rin na may kalaro ka bukas?~So with May you could mess up and still know someone would play with you tomorrow?
#The next partner
Oo, eksakto. Nung sumunod na linggo, nagamit ko rin yung tira. Wala na nga si Ate May doon, pero narinig ko sa isip ko yung “libre na ’to.”~Yes, exactly. The next week I finally used the shot. May wasn’t even there. I could still hear her saying, “This one’s on the house.”
Ang ganda nun. Parang gusto kong hiramin yung linya niya para sa laro natin mamaya.~That’s lovely. I might borrow her line for our game later.
Bakit, tayo ba ang magkapartner? Akala ko kalaban ulit kita. Nakaplano na lahat ng tira ko sa backhand mo.~Wait, are we partners? I thought I was playing against you again. I’d already planned all my shots to your backhand.
Kung okay sa ’yo, tayo naman. Basta pag nagkamali ako, wag ka munang magtanong ng score. Isa lang kaya kong isipin.~How about we team up? Just don’t ask me the score right after I miss. I can only think about one thing at a time.
Deal. Ako sa score. Ikaw na bahala sa saging pagkatapos. Uy, tingnan mo yung bago doon, mag-isa pa rin sa bench.~Deal. I’ll keep score. You’re in charge of bananas after. Hey, see the new guy? He’s still sitting on the bench alone.
Yung naka-green? Kasama natin siya sa next game kung gusto niya. Kilala mo ba?~In green? He can play with us next if he wants. Do you know him?
Hindi pa. Tara, sabay nating tanungin. Baka naghihintay din ng mag-aaya sa kanya.~Not yet. Come on, let’s ask him together. Maybe he’s waiting for someone to invite him too.
Sige. Ako na rin kukuha ng extra racket. May dala akong dalawa ngayon.~Sure. I’ll grab my spare racket while I’m there. I brought two today.
>A compliment that lands|They brushed off the compliment. Recalling a second shot showed you meant it, and a joke about your own game evened things out.
>Why that partner mattered|The missed shot was funny. What they remembered was being invited back. Checking your interpretation gave them room to agree or correct it.
:brooks|Levity works here because you can laugh about your own backhand. Both players get to tease and be teased.
:duhigg|The subject turns from playing well to feeling welcome. You say what you think they meant and check that you got it right.
@@lumpia
#At the family table
Ay, sige. Basta wag kang gagaya sa pinsan mo. Bawat limang nababalot niya, meron ding isang nawawala sa plato.~Sure. Just don’t take after your cousin. For every five he rolls, one disappears off the plate.
Quality control daw po yun. Tita, bakit ang liit nung sa dulo? Para sa mga bata?~He calls it quality control. Auntie, why are the ones at the end so tiny? For the kids?
Para sa akin! Yung dulo ng wrapper, sayang naman kung itatapon. Yan yung pinakagusto ko kasi malutong hanggang gitna.~For me! They’re made from the corners of the wrappers. Shame to waste them. I like those best because they’re crispy all the way through.
Ay, muntik ko nang ipaubos sa bunso ko. Yung tatlo ko pa naman, pag may nakita silang maliit, lahat gusto nung maliit.~Oh, I nearly gave them all to my youngest. With my three, as soon as they see a little one, everyone wants the little one.
Ganyan din kayo noon. Umuupo kayo sa ilalim ng mesa. Akala n’yo hindi namin alam na may kamay na kumukuha pag talikod namin.~You kids did that too. You’d sit under the table. You thought we didn’t notice a hand reaching up whenever we turned around.
Teka, naaalala ko yung mahabang mantel na may ubas. Dito rin po ba yun sa bahay na ’to?~Wait, I remember a long tablecloth with grapes on it. Was that here in this house?
Hindi, sa lumang bahay pa yun. Doon kay Lola sa may palengke. Nasa akin pa nga yung *mesa ninyo*.~No, that was the old house. Grandma’s place near the market. I’ve actually still got *your table*.
Yung may guhit sa ilalim? Ang tagal ko nang hindi naiisip yung mesang yun!~The one with the scratches underneath? I haven’t thought about that table in years!
!Oo. Puntahan mo ako sa Sabado. Tingnan natin kung nandun pa yung mga guhit.~Yes. Come by on Saturday. We’ll see if the scratches are still there.
!Sige po, Tita. Dala ako ng pangbalat. Salamat sa kwento, ha.~I will, Auntie. I’ll bring a peeler. Thanks for the story.
!O, magtabi ka muna ng maliliit para sa mga anak mo.~Here, put some little ones aside for your kids first.
#Under the table
Guhit pala tawag mo doon. Pangalan mo yun ah. Pati pangalan ng aso ninyo, sinulat mo sa lapis. Ayaw ipabura ng Lola mo.~Scratches, you say. That’s your name down there. You wrote the dog’s name in pencil too. Grandma wouldn’t let us erase it.
Talaga po? Akala ko magagalit siya. Lagi siyang may dalang basahan, kahit kumakain pa tayo pinupunasan na yung tapat natin.~Really? I thought she’d be cross. She was always carrying a cloth. She’d be wiping the spot in front of us while we were still eating.
Oo. Pero nung ipapaliha na namin yung mesa, sabi niya, “Sa ibabaw lang.” Nagtaka nga yung karpintero. Eh paano, *doon niya sinusukat* kung gaano na kayo katangkad.~She was. But when we had it sanded she said, “Just the top.” The carpenter was puzzled. You see, *that’s how she measured* how much you’d grown.
Sa ilalim ng mesa? Paano yun, nakaupo kami?~Under the table? How did that work? Were we sitting down?
Hindi. Pag nauuntog na kayo pag tumatayo, sasabihin niya sa akin, “Malaki na ’to. Bigyan mo na ng upuan.” Isa-isa kayong umaakyat sa mesa.~No. When you started bumping your heads as you stood up, she’d say, “This one’s getting big. Bring a chair.” One at a time, you graduated to the table.
Naku, akala ko ginugulo lang namin kayo doon. Naalala n’yo pa pala pati kung kelan kami nagsimulang umupo kasama ninyo.~Oh wow. I thought we were just getting in your way. You even remember when we started sitting with you.
Siyempre. Ikaw yung huling pumayag. Ayaw mong maiwan yung pinsan mo sa ilalim. Sabi mo baka wala siyang kausap habang kumakain kami.~Of course. You were the last to agree. You didn’t want to leave your cousin under there. You said he’d have nobody to talk to while we ate.
Hanggang ngayon, Tita, siya yung hinahanap ko pag may handaan. Nakakatawa, pareho na kaming may mga anak.~Even now, Auntie, he’s the first person I look for at a party. Funny, we both have kids of our own.
#A place for the kids
Nandito siya kanina. Inabutan niya ako ng plato, tapos imbes na kumuha ng sarili niya, nakikain na lang sa akin. Akala mo maliit pa rin siya.~He was here earlier. Brought me a plate and then ate off it himself instead of getting his own. Just like when he was little.
Ay, kaya pala dalawa yung tinidor ninyo! Nakaupo pa rin kayo sa may kusina, gaya ng dati.~Oh, that explains the two forks! You’re still sitting by the kitchen, just like old times.
Kaya nga gusto ko sana ilabas ulit yung mesa. Kaso ang bigat at ang dami nang nakapatong. Puro kahon ng mga gamit sa Pasko.~That’s why I’ve been wanting to get the table out again. But it’s heavy and it’s covered in boxes of Christmas decorations.
Kung gusto n’yo, tawagan ko siya. Kaya naming dalawa yun. Saan n’yo po gustong ilagay?~If you’d like, I could call him. Between us we can manage. Where would you like it?
Sa kusina siguro. Gusto ko lang minsan kumain doon ulit nang marami tayo. Ang tahimik na kasi ngayon pag Sabado.~In the kitchen, I think. I’d love to have a crowd around it again. Saturdays have gotten so quiet lately.
Yung ingay ng kuwentuhan habang nagluluto, yun po ba ang nami-miss ninyo?~Is it all the chatter while everyone’s cooking that you miss?
Yun, pati yung may uutusan akong bumili ng suka sa kanto. Sa totoo lang, gusto ko rin makilala yung mga anak n’yo. Pag reunion, hi, bye, uwi na.~That, and having someone to send down the street for vinegar. Honestly, I’d like to get to know your kids. At reunions it’s hello, goodbye, home we go.
Puwede ko silang isama sa Sabado. Yung panganay ko gustong matutong magluto. Yung dalawa, magaling sa quality control.~I could bring them on Saturday. My eldest wants to learn to cook. The other two are experts in quality control.
Sige. Kahit tanghali na kayo dumating. Magtatabi ako ng wrapper. Sabihin mo sa kanila may sarili silang mesa.~Wonderful. Come around noon if that’s easier. I’ll save them some wrappers. Tell them they’ve got a table of their own.
Salamat, Tita. Patingin naman po nung ilalim bago natin lagyan ng mantel?~Thanks, Auntie. Can we have a look underneath before we put the cloth on?
Oo naman. Nandoon pa pangalan ng aso ninyo. Buti pa yung aso, ang ganda ng sulat mo.~Of course. The dog’s name is still there. At least you managed neat handwriting for the dog.
>A detail you can taste|The tiny rolls led to a childhood memory. A question about something right in front of you is an easy way in.
>What she misses|You checked what a noisy Saturday meant to her. She added something you couldn’t have guessed. She wants time with your kids.
:fine|A question about food already on the table opens a chat without needing a prepared introduction.
:duhigg|The table starts as a practical problem. Checking what she misses gives her space to talk about feeling close to the next generation.
@@pickup
#Outside the school gate
Nasa ilalim pala ng car seat. Ang tagal naming hinahanap sa bahay. Naka-medyas siya hanggang sa parking, tapos biglang, “Ay, Ma, nandito.”~It was under the car seat. We’d turned the house upside down. She wore socks all the way to the parking lot, then suddenly, “Oh, Mom, here it is.”
Buti umabot kayo. Ako minsan may baon akong dalawang magkaibang size ng PE shirt sa kotse. Hindi ko na rin alam kanino yung alin.~Good thing you made it. I sometimes have two different sizes of gym shirt in the car. I’ve lost track of which kid owns which.
Paano mo naman napapapasok yung tatlo nang sabay? Isa lang sa akin, pero feeling ko nakapagtrabaho na ako ng walong oras bago mag-eight.~How do you get three out the door at once? I’ve only got one, but by eight it feels like I’ve worked a full shift.
May araw na sabay. May araw na hinahabol ako ng guard kasi naiwan ko yung lunch bag sa bubong ng kotse.~Some days they make it together. Other days the guard runs after me because I’ve left a lunch bag on the car roof.
Ay, si Kuya Ben? Siya rin yung nag-abot ng tissue sa akin nung Monday. Akala ko ako lang yung *naiyak sa gate*.~Was that Ben? He handed me a tissue on Monday. I thought I was the only one who *cried at the gate*.
Naku, suki din ako ng tissue ni Kuya Ben. Unang pasok ba niya rito?~Oh, I’ve had my share of his tissues. Is this her first year here?
Oo. Bago lang kami sa area. Pag tinatanong niya ako kung may kaibigan na ako dito, wala rin akong maisagot.~Yes. We just moved here. When she asks if I’ve made friends yet, I don’t have an answer either.
Dalawa pala kayong bago. Ako nga pala si Alex. Madalas nandito ako sa ilalim ng puno, yung may dalawang bag.~So there are two new kids here. I’m Alex. I’m usually right under this tree, the one with two bags.
!Lia. Ako yung may hawak na isang sapatos. Uy, palabas na sila!~Lia. I’m the one holding a single shoe. Hey, here they come!
!Nice meeting you, Lia. Kita tayo bukas dito sa puno.~Nice meeting you, Lia. See you by the tree tomorrow.
!Sige. Sasabihin ko sa anak ko may kilala na ako rito.~Great. I’ll tell my daughter I’ve met someone here.
#Two new kids
Lia. Natutuwa ako sa anak ko. Ako yung nagsasabi sa kanya na mag-hello sa katabi niya. Tapos ako, kunwari may importanteng binabasa sa phone.~I’m Lia. My daughter makes me laugh. I keep telling her to say hello to the person next to her. Meanwhile I’m pretending to read something important on my phone.
Minsan calculator yung bukas sa akin. Basta may tinitingnan. Ang hirap din sumingit pag parang lahat may kuwentuhan na.~Sometimes I’ve got the calculator open. Just something to look at. It’s hard to join in when everyone seems to be in the middle of a conversation.
Yun nga. Sa luma naming school, ang tagal bago kami makauwi kasi kahit saan kami lumingon may kakilala kami. Ngayon ang bilis namin makalabas.~Exactly. At our old school it took forever to go home. Everywhere we turned there was someone we knew. Now we’re out of here so fast.
Dati siguro gusto mo nang umuwi, ngayon parang nakaka-miss din yung natatagalan kayo?~I bet you used to be in a hurry to leave. Do you miss getting held up now?
Oo! Lalo na yung isang nanay doon. Lagi kaming magkatabi sa pila. Hindi kami super close pero *alam niya pag puyat ako*.~Yes! Especially one mom there. We’d always stand together in line. We weren’t best friends, but *she could tell when I’d been up all night*.
Yung tipong isang tingin pa lang, may nag-aabot na ng kape?~The kind of person who takes one look at you and hands you a coffee?
Banana cue! May tindera sa tapat. Hahatiin namin yung isang stick habang kinukwento niya yung pinapanood niyang Korean drama. Kahit wala akong napapanood, updated ako.~Fried bananas! There was a stall across the street. We’d split a stick and she’d fill me in on her Korean drama. I never watched a single episode but I knew the whole plot.
Ang sarap nung may regular kang kausap kahit limang minuto lang. Nagkakausap pa kayo ngayon?~It’s lovely having someone you see for even five minutes every day. Do you still talk?
#The next pickup
Alam mo, kaka-message lang niya nung isang araw. May nagtanong daw sa kanya kung lumipat na rin siya ng school. Hindi na kasi siya nakikita doon sa dati naming puwesto.~Actually, she messaged the other day. Someone asked if she’d changed schools too. They hadn’t seen her in our old spot.
Pati pala yung puwesto n’yo sa pila, kilala ng mga tao. Kumusta naman siya?~Even your spot in line is famous. How’s she doing?
Okay siya. Kagabi nagpadala siya ng picture nung artista, may asawa na raw sa totoong buhay. Ang haba ng usapan namin tungkol sa taong di naman namin kilala.~She’s good. Last night she sent a picture of the actor. Apparently he got married in real life. We talked forever about a man neither of us knows.
Grabe, feeling ko kilala ko na rin siya. Ano bang title? Baka yun din yung pinapanood sa bahay namin pag natutulog na ako.~I feel like I know him too now. What’s the show called? It might be the one my family watches after I’ve gone to bed.
Wala akong idea. Basta yung may hospital. Alam ko, malaking tulong yun sa ’yo.~I have no idea. There’s a hospital in it. I know, that really narrows it down.
Mga tatlo na lang siguro. Tatlong daan. Uy, may nagtitinda rin dito ng banana cue sa kabila ng gate pag Friday.~That leaves about three. Three hundred. Hey, someone sells fried bananas just outside the other gate on Fridays too.
Talaga? Hindi ko pa nakikita yung kabilang gate. Dito lang lagi daan namin. Malayo ba kung dala ko lahat ng gamit niya?~Really? I haven’t even seen the other gate yet. We always come this way. Is it far if I’ve got all her stuff?
Mga dalawang minuto. Dadaan ako doon bukas bago mag-dismissal. Kung nandito ka na, sabay tayo. Dito lang din tayo babalik.~A couple of minutes. I’m going that way tomorrow before the bell. If you’re here, come with me. We’ll walk right back here.
Game ako diyan. Ayun na anak ko, o. Kumpleto yung sapatos! Mukhang may gustong ipakilala sa akin.~I’d like that. Oh, there’s my daughter. Both shoes present! Looks like she wants to introduce me to somebody.
Sige, Lia. Kita tayo bukas. May ikukwento ka na rin sa kanya pag tinanong ka ulit.~Go ahead, Lia. See you tomorrow. You’ve got something to tell her too if she asks again.
Oo nga. May kilala na rin ako sa puno.~I do. I know someone by the tree now.
>A familiar face|A story about your own messy morning made it easier for Lia to say she was new. She now knows who to wave to tomorrow.
>What a friend looked like|Lia missed a tiny routine. A walk to the other gate is a small enough invitation for a parent you’ve just met.
:fine|Introduce yourself while you still have time together. Saying where you usually stand makes the next hello easy.
:brooks|Humor about your own morning lowers the pressure. Asking about the other mom keeps Lia’s experience at the center.
@@shop
#Closing time
Oo. Kaso pagdating ko sa bahay, umupo ako sa sofa, kinuha ko yung phone ko, pinanood ko pa rin sila sa CCTV.~It is. Except I got home, sat down on the couch, took out my phone and watched them on the security camera anyway.
Naka-work from home ka pa rin pala. Ilang minuto bago mo napansin?~So you were still working from home. How long before you caught yourself?
Anak ko nakapansin. “Pa, sino nananalo?” Akala niya may pinapanood akong basketball. Nahiya naman ako, pinatay ko na.~My son caught me. “Dad, who’s winning?” He thought I was watching basketball. I felt a bit sheepish and turned it off.
Ang lakas ng tanong niya. May ganyan din ako. Minsan habang nagbabasa ng bedtime story, nasabi ko yung pangalan ng supplier ko.~That’s quite a question. I did something similar once. I read out the name of a supplier in the middle of a bedtime story.
Ano yun, supplier ng prinsesa? At least ako tahimik. Pero sa totoo lang, ang hirap din palang *walang tumatawag*.~What, the princess’s supplier? At least I was quiet. Honestly, though, it’s strange when *nobody calls*.
Sa tagal mong ikaw ang huling umaalis, biglang ang aga ng uwian. Ano ginawa n’yo nung pinatay mo yung phone?~You’ve been the last one out for years. Suddenly you’re home early. What did you two do once you put the phone down?
Nagturo siya sa akin ng card game. Dinaya yata ako, tatlong beses akong talo. May rule na lumalabas pag malapit na akong manalo.~He taught me a card game. I suspect he cheated. I lost three times. Every time I got close he’d discover a new rule.
Mukhang magaling din mag-manage ng negosyo yung anak mo ah.~Sounds like your son knows how to run a business too.
!Mana sa nanay. O, magbabayad muna ako, malapit na sundo ko.~Takes after his mother. I’d better settle up. My ride’s nearly here.
!Sige, congrats sa team mo. Sana makabawi ka mamaya sa cards.~Congratulations to your team. I hope you get a rematch tonight.
!Salamat. Babasahin ko muna nang maigi yung rules!~Thanks. I’m reading the rules very carefully first!
#When the phone goes quiet
Magaling makipagtawaran. Sabi niya bukas daw ulit. Doon ako natigilan. Hindi ko alam kung kaya kong mangako kahit ako naman gumagawa ng schedule ko.~He drives a hard bargain. He said, “Tomorrow again?” That stopped me. I didn’t know if I could promise him that, and I’m the one who makes my schedule.
Kanina sabi mo ang hirap pag walang tumatawag. Iniisip mo ba baka may mangyari sa shop pag wala ka doon?~You said it felt strange when nobody called. Are you worried something might go wrong at the shop while you’re away?
Dati oo. Ngayon kung may problema alam kong tatawag yung manager. Mas nakakailang yata yung *okay naman pala kahit wala ako*.~I used to be. Now I know the manager will call if there’s trouble. It’s more that *they’re doing fine without me*. That takes some getting used to.
Ah, mali pala hula ko. Kampante ka sa kanila. Ikaw yung naninibago sa kung ano na yung role mo?~Oh, I had that wrong. You trust them. Is it your own role that feels a little unfamiliar?
Oo. Nung isa pa lang yung branch, kilala ko lahat ng suki. Alam ko kung sino yung laging humihingi ng dagdag na sabaw. Ngayon puro spreadsheet na lang nakikita ko.~Exactly. When we only had one branch I knew all the regulars. I knew who always asked for extra soup. Now all I see are spreadsheets.
Yung dagdag na sabaw, may naisip ka agad na tao nung sinabi mo yun, ’no?~That extra soup. I bet you had someone in mind as soon as you said that.
Si Mang Tony. Driver ng tricycle. Minsan dadaan yun kahit sarado na kami para lang sabihin na pumasa yung anak niya sa board exam. Doon ako masaya dati.~Tony. He drove a tricycle. Once he stopped by after closing just to tell me his daughter passed her board exam. That was the part I loved.
Ang sarap na isa ka sa mga naisip niyang balitaan. May mga ganyang suki rin ako. Alam nila yung birthdays ng mga anak ko.~How lovely that he thought to tell you the news. I have a few regulars like that too. They know my kids’ birthdays.
#One seat by the door
Ang dami rin pala nilang alam tungkol sa ’yo. Sa akin, yung isang suki namin nagdala pa ng maliit na cake nung nalaman niyang birthday ko.~They know a lot about you too. One of my customers actually brought me a little cake when she found out it was my birthday.
Ang sweet naman nun. Siguro iba rin yung pakiramdam pag ikaw naman yung pinuntahan nila.~That’s sweet. I imagine it felt different being the one they came to see.
Oo. Parang nung nawala ako sa harap, ang konti na ng nangungumusta sa akin na walang kailangan. Ay, pati ba naman sa kape natin trabaho pinag-usapan ko.~Yeah. Since I stopped working out front, fewer people ask me how I am without needing something. Look at me talking shop even over coffee.
Okay lang. Na-miss din kitang makakwentuhan nang ganito. Usually pag nagkikita tayo, nakaabang na yung susunod na meeting.~I’m glad we’re talking. I’ve missed this. Usually when I see you somebody’s waiting to start the next meeting.
Totoo. Ikaw, may oras ka pa bang pumunta sa mga tindahan mo nang walang dalang checklist?~True. Do you still get to visit your places without bringing a checklist along?
Paminsan. Pag umaga nauupo ako malapit sa pinto. May isang lolo na ang akala sa akin, customer din. Pinapagalitan ako pag mali order ko.~Sometimes. In the morning I sit near the door. There’s an older gentleman who thinks I’m a customer too. He tells me off when I order the wrong thing.
Hahaha! Parang gusto ko yun. Baka sa Sabado mag-almusal na lang ako sa una naming branch. Baka maabutan ko pa si Mang Tony.~Ha! I’d like that. Maybe I’ll have breakfast at our first branch on Saturday. I might even catch Tony.
Pag nakita mo siya, balitaan mo ako kung anong trabaho nung anak niya ngayon. Naging invested na ako sa kwento.~If you see him, let me know what his daughter’s doing now. I’m invested in this story.
Sige. Basta next time pag nagkape tayo, ikaw naman ang magkukwento. Wala pa akong narinig tungkol sa bago mong project.~Deal. But next time we get coffee, it’s your turn. I still haven’t heard anything about your new project.
Game. O, alis na tayo. May laban ka pa mamaya sa cards.~You got it. Come on, let’s go. You’ve got a big card game tonight.
>After the good news|The team’s success gave them an evening at home. Asking what they did with it led to the card game.
>Let them correct you|Your first guess was wrong. Accepting the correction brought out what the owner actually missed about working in the shop.
:brooks|A joke about a supplier makes it safe to admit that switching off is hard. The next question stays with their evening.
:duhigg|The owner trusts the manager. Checking your guess moves the conversation from operations to the pleasure of being known by customers.
@@taft
#An old spot on Taft
Naalala mo yung extension cord na kulay orange? Nasa dulo siya, ako yung nasa tabi ng pinto. Pareho kaming nakasaksak doon nung biglang nawalan ng kuryente.~Remember that orange extension cord? She was at the far end and I was by the door. We were both plugged into it when the power went out.
Teka, yung may masking tape na nakasulat “Property of IT”? Hindi naman sa department yun. Kay Carlo yun!~Wait, the one with “Property of IT” on masking tape? That didn’t belong to the department. It was Carlo’s!
Ayun nga. Akala niya ako yung nakasipa. Lumapit siya sa akin dala yung charger niya. Ready na akong mag-sorry, tapos tinanong kung may ballpen ako.~That’s the one. She thought I’d kicked it loose. She came over holding her charger. I was ready to apologize and she asked if I had a pen.
Ballpen talaga? Ano isusulat niya, incident report?~A pen? What was she writing, an incident report?
Gagawa daw kami ng listahan ng mga taong nakasaksak doon para malaman kanino isasauli yung mga charger. May umalis na kasi para maghanap ng ibang café.~She wanted a list of everyone plugged in so we could return the chargers. Some people had already left to find another café.
Ayos ah. So kaninong number ang unang nakuha mo, kanya o kay Carlo?~Very organized. So whose number did you get first, hers or Carlo’s?
Kay Carlo! *Tatlong linggo pa* bago kami ulit nagkita nung asawa ko. Siya na yung may dalang extension cord.~Carlo’s! I didn’t see my wife again for *three whole weeks*. That time she brought her own extension cord.
Yan yung taong handa sa lahat. May picture pa ba kayo doon sa café?~Now there’s someone who comes prepared. Do you still have a photo of you two at the café?
!Meron. Hanapin ko mamaya, baka kasama ka pa sa likod.~Somewhere. I’ll look tonight. You might be in the background.
!Sige, send mo sa akin. Teka, tawagin ko si Carlo, dapat marinig niya ’to.~Please send it to me. Let me get Carlo. He needs to hear this.
!Oo nga, may utang pa kaming extension cord sa kanya!~Right, we still owe him an extension cord!
#Who else was there
Meron. Yung pinost mo sa group nung anniversary ng batch natin. Teka, pakita ko sa ’yo. Ayan, tingnan mo yung nasa likod ng pinto.~Yes. The one you posted in the group on our class anniversary. Hang on, let me show you. There, look behind the door.
Hala, ikaw pala yun. Bakit parang may hawak kang rice cooker? I-zoom mo nga nang konti.~Oh wow, that’s you. Why does it look like you’re holding a rice cooker? Zoom in a bit.
Project mo yun! Yung dispenser na bumubukas pag tinapatan ng ID. Ako yung inutusan mo magbitbit habang hinahanap mo yung cable sa bag.~That’s your project! The dispenser that opened when you put your ID against it. You made me hold it while you dug around for the cable in your bag.
Grabe, gusto ko nang kalimutan yun. Ilang araw akong hindi natulog. Pasensya na, ginawa pa kitang taga-bitbit.~I’ve been trying to forget that thing. I hadn’t slept in days. Sorry I turned you into a porter.
Alam mo, *buti nga inutusan mo ako*. Kakalipat ko lang sa section n’yo noon. Isang linggo na akong mag-isang nagla-lunch.~You know, *I was glad you asked*. I’d just moved to your section. I’d been eating lunch on my own for a week.
Hindi ko alam yun. Akala ko ang dami mo nang kakilala kasi lagi kang may binabati sa hallway.~I didn’t know that. I thought you knew everyone. You were always waving at somebody in the hallway.
Mga taga-dorm yun. Iba rin yung may katabi ka sa klase. Nung pinahawak mo sa akin yun, may dahilan na akong sumama sa mesa ninyo.~Those were people from my dorm. Having someone to sit with in class is different. Holding that thing gave me a reason to come over to your table.
Ang liit ng tingin ko sa nangyari noon. Kailangan ko lang ng dalawang kamay. Ang laking bagay pala sa ’yo.~I remember it as such a small thing. I just needed both hands free. I had no idea it meant that much to you.
#A seat at the reunion
May isa pa diyan sa picture. Yung nakatalikod, naka-blue. Siya yung unang nagtanong sa akin kung gusto kong sumali sa thesis group n’yo. Nakalimutan ko na pangalan niya.~There’s someone else in that picture. The guy in blue facing away. He was the first to ask me to join your thesis group. I’ve forgotten his name.
Si Nico! May hawak pa ring tinapay. Kakausap ko lang sa kanya kanina sa registration. Tuwang-tuwa siguro yun na naalala mo pa ginawa niya.~Nico! Still holding a sandwich. I just talked to him at registration. He’d be thrilled you remember what he did.
Oo. Kaya nga pumunta ako ngayon. Sabi ko sa asawa ko baka magkita tayo. Sa chat puro tayo “Set na ’yan!” pero walang nagse-set.~It did. That’s why I came tonight. I told my wife I might see you. In the group chat we keep saying we should meet up, but nobody picks a date.
Guilty ako diyan. Minsan pag nakita kong trenta na yung nag-reply, saka ko pa lang bubuksan. Tapos tapos na yung usapan.~Guilty. Sometimes I wait until there are thirty replies before I open the chat. Then the whole thing’s over.
Same. Mas gusto ko nga ito, dalawa lang tayo sa gilid. Nakakapagod din ikwento nang paulit-ulit kung saan ka nagtatrabaho ngayon.~Same. I like this better, just the two of us over here. It’s tiring telling everyone where you work over and over.
Buti na lang hindi ko yun tinanong. Hanggang ngayon wala pa rin akong idea kung anong ginagawa mo.~Good thing I didn’t ask. I still have no idea what you do for a living.
Nagbebenta ako ng extension cord. Joke lang. Sige, ikwento ko sa ’yo pag nagkape tayo. Madalas ka pa ba sa Taft?~I sell extension cords. Kidding. I’ll tell you over coffee. Do you still go down to Taft often?
May dadaanan ako doon next Friday. Kung nandun ka, game ako mag-lunch. Tayong dalawa lang para walang botohan sa group chat.~I have an errand there next Friday. If you’re around, I’m up for lunch. Just us, so the group doesn’t have to vote.
Pwede ako ng alas dose. Send ko sa ’yo yung bagong kainan sa tapat. Teka, may nakatayo doon mag-isa. Si Carlo ba yun?~Noon works. I’ll send you the new place across the street. Wait, who’s that standing alone over there? Is that Carlo?
Siya nga. Usog tayo nang konti. Carlo! May upuan pa dito!~It is. Let’s move over a little. Carlo! We’ve got a seat for you!
>A story with a prop|The orange cord gave both of you a way to remember the day. A playful question kept the story moving.
>A small favor in reverse|You thought they helped you. Hearing their version let you discover how they found a place at the table.
:brooks|A playful guess about an incident report adds levity. The follow-up about a photo keeps a shared memory alive.
:duhigg|Looking at the same photo reveals two experiences. Acknowledging the difference gives your classmate room to describe feeling alone.
@@firstgame
#Game night
Sige nga. Akala ko pang-display lang yung mga ibon sa gilid. Bakit biglang may twelve points ka dahil sa tatlong ibon?~Yes, please. I thought the birds on the side were decorative. How did you suddenly get twelve points for three birds?
May maliit na drawing ng pugad dito sa card ko. Pag kumpleto yung tatlong kulay, may bonus. Gusto mo makita kung ilan yung sa ’yo?~There’s a tiny nest on my card. If you collect all three colors you get a bonus. Want to see how many you got?
Teka, ako muna. May red ako, may blue, tapos dalawa yung green ko. So may bonus din ako?~Wait, let me try. I’ve got red, blue and two greens. So do I get the bonus too?
Oo, isang set! Teka, ibig sabihin tabla tayo. Binabawi ko na yung offer kong tumulong.~Yes, one set! Hang on, that means we’re tied. I’d like to withdraw my offer of help.
Huli ka na. May witness na tayo. Nakakatawa, *muntik na akong umuwi* bago pa magsimula ’tong game.~Too late. We have witnesses. Funny, I *almost went home* before this game even started.
Muntik ka nang umuwi? Sayang naman sana yung bago mong record na twelve points sa ibon.~You almost left? We’d have missed out on that impressive twelve-point bird score.
Oo, naka-book na nga ako ng sasakyan. Nung nakita kong fifteen minutes pa bago makarating, kinansel ko muna. Sabi ko, isang ikot pa sa room.~Yeah, I’d already booked a ride. When I saw it was fifteen minutes away I canceled it. Figured I’d take one more lap of the room.
Akala ko may hinihintay ka sa may pinto. Kanina pa kita nakikita doon na may hawak na box.~I thought you were waiting for someone by the door. I saw you over there earlier holding a box.
Meron. Yung nag-aya sa akin na-stuck sa traffic. Wala akong kilala rito tapos parang ang daming nangyayari sa bawat mesa.~I was. The friend who invited me got stuck in traffic. I didn’t know anyone and every table looked like it had a lot going on.
Buti tumuloy ka. Kung hindi, wala sanang makakapansin na mali yung score natin.~I’m glad you stayed. Otherwise nobody would’ve noticed our score was wrong.
!Rematch tayo? Ngayon alam ko na yung mga ibon, baka may laban na ako.~Rematch? Now I know about the birds I might have a chance.
!Game. Ikaw na magbibilang sa akin. Kuha lang ako ng tubig bago tayo ulit magsimula.~Absolutely. You can check my score. Let me get some water before we start.
!Sige. Itatabi ko yung upuan mo.~Sure. I’ll save your seat.
#Watching from the door
Actually, yung nag-aya sa akin nag-message na, hindi na raw siya aabot. Buti na lang nakita ko yung maliit na sign ninyo.~Actually, my friend just texted. He won’t make it after all. Good thing I saw the little sign you had out.
Yung sulat-kamay sa likod ng resibo? Wala kaming makitang papel kanina. Akala ko hindi mababasa yung sulat ko.~The one on the back of the receipt? We couldn’t find any paper earlier. I wasn’t sure anyone could read my writing.
Oo. “May isang bakante. Tuturuan ka namin.” Ang laking bagay nung *tuturuan ka namin*. Yung iba kasi nakalagay lang ilang players kailangan.~Yeah. “One seat free. We’ll teach you.” That *we’ll teach you* made a huge difference. Most of the others just had the player count.
Ah, parang hindi mo alam kung puwede kang umupo kung hindi mo pa alam yung rules?~Ah, so it wasn’t clear whether you could sit down if you didn’t already know the rules?
Oo. May experience kasi ako dati na sinabihan ako, “Panoorin mo muna itong video.” Thirty minutes pala. Pagbalik ko tapos na sila.~Exactly. Once someone told me, “Watch this video first.” It turned out to be thirty minutes long. By the time I got back they were done.
Aray. Ako minsan sobrang haba ko mag-explain. Yung mga anak ko, pag binuksan ko na yung manual, sabay-sabay nagsasabi ng “Pa, laro na.”~Ouch. I can go on forever explaining a game. The second I open the manual my kids all go, “Dad, just play.”
Gets ko sila. Mas mabilis din akong matuto pag may hawak na akong card. Kaya nga gusto ko yung unang round natin, puwedeng bawiin yung tira.~I’m with them. I learn faster with a card in my hand. I liked that we could take our moves back in the first round.
Ako rin. May mga game akong nilalaro pa rin nang mali kahit ilang taon na. Nung isang araw binasa ng anak ko yung likod ng card, biglang iba pala dapat yung nananalo.~Same here. There are games I’ve played wrong for years. My kid read the back of a card the other day and it turned out a different person should have been winning.
Ay, house rules na lang tawag natin doon. Basta pareho kayong masaya, pwede na yun.~Let’s call those house rules. As long as you’re both having fun, that works for me.
Tama. Yung box mo pala kanina, sariling game mo ba yun? Parang may mga drawing sa takip.~Fair enough. That box you were holding earlier, is that your game? I thought I saw drawings on the lid.
#A turn to teach
Oo, gawa namin ng pamangkin ko nung bakasyon. Mga pusa na nag-uunahan sa ibabaw ng bubong. Siya nagdrawing, ako naggupit. Gusto mo makita?~Yes, my niece and I made it over the holidays. It’s cats racing across rooftops. She drew them and I cut them out. Want to see?
Oo naman. Teka, bakit may isang pusa dito na may suot na tsinelas sa ulo?~Of course. Wait, why is this cat wearing a flip-flop on its head?
Si Miming yan. Totoong pusa namin. Mahilig magtago ng tsinelas kaya nilagyan niya ng special power. Puwede niyang nakawin yung turn mo.~That’s our actual cat, Miming. She loves hiding shoes, so my niece gave her a special power. She can steal your turn.
Ang daya. Siya na agad pipiliin ko. Ilan kailangan para makapagsimula tayo?~That’s outrageous. I call dibs on Miming. How many do we need to get started?
Puwede dalawa. Sure ka? Hindi pa namin napalaro sa ibang tao. Baka may kulang pa sa rules.~Two is fine. Are you sure? We’ve never had anyone else play it. There might be holes in the rules.
Masaya yun, baka tayo pa yung unang makahanap. Turuan mo ako ng isang turn. Saka na natin problemahin yung iba.~That’ll be fun. Maybe we’ll be the first to find one. Show me one turn and we can figure out the rest later.
Sige. Pero puwede ba kunan ko ng picture yung mga pusa pag nakaayos na? Gusto kong makita niya na may ibang naglaro.~Okay. Would it be all right if I got a photo of the cats once we set them up? I want her to see somebody else played.
Oo, teka lang. Itatabi ko yung mga baso. Dapat kita yung tsinelas ni Miming.~Absolutely. Let me move the glasses. We need a clear shot of Miming’s flip-flop.
>The joke is on you|They found their own points. Joking about losing your lead makes the newcomer an equal at the table.
>Let them be the expert|You noticed the box they carried. By the end they get to teach you something they made with someone they love.
:brooks|The mock protest about the tie shows levity. Giving them time to count their own points shows kindness.
:duhigg|Checking what the sign meant uncovers a question about belonging. Asking to play their game gives them a different role at the table.
@@rough
#On the front steps
%They sit quietly for a while.
May tubig ka pa ba diyan? Naiwan ko sa taas yung tumbler ko. Ayoko munang umakyat, baka may magtanong na naman sa akin kung okay ako.~Have you got any water left? I left my bottle upstairs. I don’t want to go up yet. Someone’s bound to ask if I’m okay again.
Meron, eto. Hindi pa bukas ’to. Dito muna tayo sa lilim, ang init na nung semento sa kabila.~Here. This one’s still sealed. Let’s stay in the shade. That concrete over there is getting hot.
Salamat. Alam mo, kanina pa ako tinatanong kung ano raw kailangan ko. Sa pang-apat na beses, gusto ko nang sabihin na *hindi ko pa rin alam*.~Thanks. Everyone keeps asking me what I need. By the fourth time I just wanted to say *I still don’t know*.
Okay lang yun. Kanina tubig. Solved na natin yung isa.~That’s okay. A minute ago it was water. We’ve got that one covered.
Oo nga, ’no? Sorry kung masungit ako kanina sa loob. May tinatanong ka yata sa akin, tinalikuran lang kita.~True. Sorry I was a bit short with you inside. I think you were asking me something and I just walked away.
Yung susi lang ng kotse. Nasa bulsa ko pala. Halos maubos ko na yung laman ng bag ko bago ko naisip kapain yung pantalon ko.~It was just the car keys. They were in my pocket. I pretty much emptied my bag before it occurred to me to check my pants.
Yung may malaking keychain na dilaw? Paano mo pa nawawala yun? Mas malaki pa yata yun sa phone mo.~The ones with the huge yellow key ring? How do you lose that thing? It’s bigger than your phone.
Talent ko yun. Kahit anong laki, kaya kong iwala.~It’s a gift. I can lose anything, no matter how big.
!Pwede pa tayo dito nang konti? Mas mahangin na ngayon.~Can we sit here a little longer? There’s a nice breeze now.
!Oo naman. Wala naman akong hinahabol.~Sure. I’m in no hurry.
#When they’re ready
Umuwi na ba yung iba? Gusto ko sanang may ikwento sa ’yo. Pero atin lang muna, ha. Hindi ko pa masabi nang maayos sa kanila.~Have the others left? I’d like to tell you something. Just between us for now, okay? I can’t quite put it into words for them yet.
Tayo na lang dito. Sige, sa atin lang. Dahan-dahan lang.~It’s just the two of us out here. Of course. Take your time.
Na-offer sa akin yung trabaho sa Cebu. Yung inapplyan ko nung January. Tinawagan ako kahapon habang nasa grocery. Nakalimutan ko tuloy bilhin yung sadya ko.~I got offered the job in Cebu. The one I applied for in January. They called yesterday while I was shopping. I forgot the one thing I went in for.
Yung tatlong interview na ikinuwento mo? Ang tagal mo ring hinintay yung tawag na yun ah.~The one with the three interviews you told me about? You’ve been waiting a long time for that call.
Oo. Ang una kong naisip, *sino na kasama ni Papa* maglakad sa umaga? Natawa ako sa sarili ko. Ang daming dapat isipin, yun pa talaga.~Yeah. And my first thought was, *who’s going to walk with Dad* in the mornings? I almost laughed. Out of all the things I should be thinking about, that was it.
Parang ang bigat iwan nung oras n’yo sa umaga.~It sounds like that time together would be hard to leave behind.
Oo. Simula nung nag-retire siya, doon lang kami nakakapag-usap na kaming dalawa. Minsan isang ikot lang kami sa village, minsan nakakaabot kami sa bakery.~It would. Since he retired it’s the only time we really get to talk, just the two of us. Sometimes we do one lap of the block. Sometimes we make it to the bakery.
Naalala ko yung picture ninyong dalawa na may tig-isang supot ng pandesal. Doon pala yun.~I remember that photo of you both holding bags of bread. So that’s where it was taken.
#Leaving it open
Oo. At ang nakakainis, pag sinabi ko sa kanya, alam ko na yung sagot. “Sige, anak, sayang naman.” Tapos maglalakad siya mag-isa.~Yeah. And the annoying thing is I already know what he’ll say when I tell him. “Go for it, don’t miss this chance.” Then he’ll walk by himself.
Ang hirap din pag alam mong susuportahan ka niya kahit mami-miss ka niya.~It’s hard when you know he’ll back you even though he’ll miss you.
Oo. Gusto ko lang yata may makaalam na malungkot din ako. Lahat kasi nung nakakaalam sa office, ang saya para sa akin. Ako rin naman. Magkasabay lang.~Yeah. I think I just wanted someone to know I’m sad too. Everyone at work who knows is so happy for me. I’m happy too. It’s both at once.
Salamat sa pagkwento. Masaya ako para sa ’yo, at gets ko kung bakit gusto mo munang umupo rito.~Thanks for telling me. I’m happy for you. And I get why you wanted to sit out here for a while.
Salamat din at hindi mo ako tinanong kung magkano yung offer. Tatlong tao na yung nagpa-compute sa akin ng rent at pamasahe.~Thanks for not asking me how much they offered. Three people have already had me working out rent and travel costs.
Wala akong dalang calculator. Saka atin lang ’to, gaya ng sabi mo. Gusto mo pagbalik natin sa loob, ako muna kumuha ng gamit mo?~I left my calculator at home. And this stays between us, like you asked. Would you like me to get your things from inside?
Teka, ang gaan pala nung sinabi ko na sa isang tao. Buong araw ko siyang bitbit. Kanina sa lunch, tatlong beses kong sinimulan, tapos puro tungkol sa pagkain yung lumalabas sa bibig ko.~Hang on, it feels good to have told somebody. I’ve been carrying it all day. Three times at lunch I tried to start and all that came out was something about the food.
Okay lang din kung hanggang doon lang muna yung gusto mong sabihin ngayon. Nandito lang ako bukas kung gusto mong ituloy. Ano nga pala dadalhin ko mula sa loob?~It’s fine to leave it there for today too. I’m around tomorrow if you’d like to talk more. What can I bring out for you?
Yung tumbler lang sana. Tapos dito na kita hintayin. Pwede ba sabay na tayo maglakad pauwi?~Just my water bottle, please. I’ll wait here. Would you mind walking home with me?
Oo naman. Dadaan ba tayo sa bakery?~Of course. Shall we go by the bakery?
Oo. Bili ako ng pang-almusal namin ni Papa bukas.~Yeah. I’ll get something for breakfast with Dad tomorrow.
>Quiet is an answer|They asked for company. Letting them choose when to speak made space for a joke and a few minutes of rest.
>Two feelings at once|They wanted someone to know they were sad about good news. There was no need to decide the move for them.
:duhigg|The request is for company. Meeting that need can mean sitting quietly and waiting for them to speak first.
:brooks|A joke about your own lost keys keeps things light without making their worry the punchline. The bakery comes back at the end.
`
  .trim()
  .split('@@')
  .slice(1)) {
  const [id, ...rows] = raw.trim().split('\n');
  const base = conversations.find((c) => c.id === id);
  const sections = [],
    ending = [],
    lessons = [],
    sources = [];
  for (const line of rows) {
    if (!line) continue;
    const body = line.slice(1);
    switch (line[0]) {
      case '#':
        sections.push({ title: body, lines: [] });
        break;
      case '!':
        ending.push(body.split('~'));
        break;
      case '>':
        lessons.push(body.split('|'));
        break;
      case ':':
        sources.push(body.split('|'));
        break;
      case '%':
        sections[sections.length - 1].lines.push({ pause: body });
        break;
      default:
        sections[sections.length - 1].lines.push(line.split('~'));
    }
  }
  editions.push({ base, sections, ending, lessons, sources });
}
