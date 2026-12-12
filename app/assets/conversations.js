'use strict';
// v1.8 expanded conversations. @id starts a scenario, # a branch, Y: is you, T: is them.
const convoText=`
@bump
# May time magkwento
Y: Uy, hi! Dito ka rin pala.
T: Uy! Oo, nagkape lang bago umuwi.
Y: Ah, okay ba dito? First time ko.
T: Yung iced flat white, okay. Wag lang yung pastries, medyo tuyo.
Y: Haha noted. Sige yun nga orderin ko.
T: Ikaw, bakit napadpad ka dito?
Y: May inasikaso lang ako sa bangko sa tapat. Ang haba ng pila.
T: Ay, kaya pala. Tapos na?
Y: Tapos na, buti na lang. Ikaw, nasa Ortigas ka pa ba?
T: Lumipat na, dito na lang ako sa may Greenhills.
Y: Ah kaya pala nagkasabay tayo. Mas malapit na sa bahay mo?
T: Oo, twenty minutes na lang. Di na ako nata-traffic sa EDSA.
Y: Swerte. Ako EDSA pa rin araw-araw haha.
T: Kapit lang! Sige, una na ako, may susundo sa akin.
Y: Sige, good seeing you! Kape ulit next time dito.
T: Game. Ingat!
# Pareho kayong nagmamadali
Y: Uy, tagal na!
T: Uy! Kumusta? May hinahabol lang akong [ride].
Y: Okay lang ako! Go lang, wag ka na huminto.
T: Sorry ha, nakabook na kasi.
Y: Ako rin actually, late na sa meeting haha.
T: Haha pareho tayo. Dito ka na ba nagwo-work?
Y: Oo, sa kabilang building lang.
T: Ay, dito na pala tayo nagkakasalubong ngayon.
Y: Oo nga. Kape tayo minsan pag hindi tayo tumatakbo.
T: Game! Message kita later.
Y: Sige, ingat!
T: Ingat din, bye!

@neighbor
# Bagong lipat
Y: Hi! Bagong lipat ako sa 5th. Saan pala tinatapon yung boxes?
T: Ay, may room sa basement, tabi ng elevator.
Y: Ay doon pala. Dalawang beses ko nang naikot yung floor namin haha.
T: Ako rin noon. May sign na maliit lang, natatakpan pa ng halaman.
Y: Kaya pala di ko nakita. Matagal ka na dito?
T: Mga two years na. 7th floor ako.
Y: Okay ba dito? Tahimik ba usually?
T: Oo naman. Maingay lang pag may nagre-renovate.
Y: Gets. Kami, puro boxes pa rin hanggang ngayon.
T: Haha normal yan. One month bago ako natapos mag-unpack.
Y: Buti di lang ako. Ako si [name] pala.
T: Si [name]. Pag may tanong ka sa admin, sabihan mo lang ako.
Y: Thank you, laking tulong. Sige, akyat ko muna tong mga box.
T: Sige, see you around!
# Laging nagkakasabay
Y: Hi! Lagi yata tayo nagkakasabay sa elevator.
T: Oo nga, pareho siguro tayo ng uwi.
Y: Mukha nga. Mga 6 din out mo?
T: Oo, pag walang OT.
Y: Same. Buti na lang mabilis yung elevator ngayon.
T: Haha oo, minsan ang tagal pag rush hour.
Y: Totoo. Kanina nag-hagdan na lang ako pababa.
T: Hala, ilang floor yun?
Y: Lima lang, kaya pa haha.
T: Ito na floor ko. Ingat ha.
Y: Ay, ako si [name] pala. Hi ulit next time.
T: Si [name]. Sige, bye!

@party
# May space sa group
Y: Hi! Friend ako ni [host]. Kayo, saan kayo nagkakilala?
T: College kami magkaklase. Ikaw?
Y: Ah, ako sa gym ko siya nakilala. Lagi rin ba siyang late noon?
T: Oo, may sarili siyang time zone.
Y: Kaya pala sabi niyang 7 kahit 8 pala yung dinner.
T: Haha classic. Maupo ka dito, may space.
Y: Sige, thank you. Ano pala pinag-uusapan n’yo?
T: Yung reunion sana namin next month. Walang gustong mag-organize.
Y: Haha ganyan talaga pag group chat.
T: Totoo. Ikaw, matagal ka na sa gym?
Y: Mga one year. Doon lang ako nagkaroon ng consistent na routine.
T: Ay buti ka pa. Ako puro plano lang.
Y: Haha si [host] lang din naman nag-push sa akin.
T: Ganyan siya. Uy ayan na pala siya, finally.
Y: Haha late sa sarili niyang party. Kuha muna ako ng drinks, balik ako.
T: Sige, ireserve namin seat mo.
# May private silang usapan
Y: Hi, pwede makiupo?
T: Ah sorry, may tinatapos lang kaming usapan.
Y: Ay oo, go lang. Sorry sa abala.
T: Hindi, okay lang. Medyo personal lang kasi.
Y: Gets, walang problema. Hanapin ko muna si [host].
T: Nasa kitchen yata siya, nag-iinit ng pasta.
Y: Ay salamat. Baka kailangan niya ng tulong.
T: Malamang haha. Friend ka niya sa work?
Y: Sa gym. Ako si [name] pala.
T: Hi! Balikan ka namin later ha.
Y: Sige, enjoy muna kayo.
T: Thanks! Kita tayo mamaya.

@name
# Nakalimutan mo after na-introduce
Y: Sorry, anong name mo ulit?
T: Mia. Okay lang, ang dami namin.
Y: Thanks, Mia. Bagong salta ako rito, apat agad kayo na-meet ko.
T: Haha okay lang! Ako rin minsan, nakakalimutan ko pa rin yung iba.
Y: Buti naman di lang ako. Matagal ka na dito?
T: Mga two years na. Sa design team ako.
Y: Ay, yung nasa dulo ng floor? Ang ganda ng setup n’yo doon.
T: Oo, kami yung maraming halaman. Ikaw, saang team?
Y: Sa finance. Puro spreadsheet muna ako this week.
T: Haha good luck. Dito ka usually nakaupo?
Y: Dito daw muna ako habang wala pang permanent.
T: Ah okay. Pag lunch, sa pantry kami pag may slot. Sama ka mamaya.
Y: Sige, salamat! Hanap tayo ng seats.
T: Game, tawagin kita mga 12.
# Pamilyar pero di mo maalala saan
Y: Sorry, saan nga tayo nagkita? Familiar mukha mo.
T: Sa birthday ni Ana! Katabi kami ng table n’yo.
Y: Ay oo, yung outdoor. Timing umulan pagka-serve ng cake.
T: Yun nga! Nagtakbuhan lahat sa loob haha.
Y: Basang-basa pa yung kandila. Ako si [name] ulit, sorry ha.
T: Okay lang! Ako si Mia pala. Ang dami namang tao noon.
Y: Hi Mia. Ano pala ginagawa mo dito?
T: Bibili lang ng regalo. Birthday ng pamangkin ko.
Y: Ay nice. Ilang taon na?
T: Seven. Puro dinosaur lang gusto.
Y: Haha madali na lang yan, ang dami dito sa taas.
T: Oo nga, papunta na nga ako. Sige ha.
Y: Sige, nice seeing you. Pakisabi hi kay Ana.
T: Sure! Bye!

@sports
# First time sa queue
Y: Hi, first time ko rito. Kanino ako magpapalista?
T: Kay ate sa may table. Doubles lahat.
Y: Okay. Mixed levels ba o hiwalay?
T: Halo ngayon. Konti lang kami eh.
Y: Ay mas okay. Medyo kinakalawang pa kasi ako.
T: Haha okay lang yan. Nagwa-warm up pa lang din kami.
Y: Matagal ka na naglalaro dito?
T: Mga isang taon na. Dati sa office league ako.
Y: Ay talaga? Kaya pala smooth yung smash mo kanina.
T: Haha swerte lang yun. Ikaw, balak mo maging regular?
Y: Gusto ko sana. Usually Tuesday ka rin dito?
T: Pag di busy. Mostly Tuesday at Friday.
Y: Sige, palista muna ako kay ate.
T: Sige, baka magkapartner pa tayo.
Y: Ay sana. Good game mamaya!
T: Good game!
# Puno yung table
Y: Uy anong nilalaro n’yo? May slot after?
T: Codenames. Puno na next game, sorry.
Y: Okay lang. Pwede manood ng isang round?
T: Oo naman. Upo ka dito.
Y: Salamat. Nakita ko lang kayo tawa nang tawa.
T: Haha si [name] kasi, laging mali yung clue.
Y: Haha sige, aralin ko muna bago ako sumali.
T: Madali lang. Mga 30 minutes lang isang game.
Y: Okay, hintayin ko na lang.
T: Ikaw muna next kung may umalis.
Y: Ay game. Dito lang ako sa gilid.
T: Sige, tawagin ka namin.

@line
# May napansin ka
Y: Ito ba yung pila para mag-order?
T: Oo, yung kabila pickup lang.
Y: Ay salamat. Muntik na akong kumuha ng order ng iba.
T: Haha. First time mo?
Y: Oo. May go-to ka dito?
T: Spanish latte. Sabihin mo half sweet kung ayaw mo matamis.
Y: Ay swak. Hindi ako mahilig sa sobrang tamis.
T: Same. Pag full sweet, parang dessert na.
Y: Haha sige, half sweet na lang. Lagi ka dito?
T: Pag office days. Malapit lang kasi.
Y: Ayan, ikaw na pala.
T: Ay oo. Enjoy sa latte mo!
Y: Thanks sa tip!
# Not in the mood
Y: Ito po yung dulo ng pila?
T: Opo.
Y: Salamat po. Akala ko po yung kabila.
T: Hindi po, pickup po yun.
Y: Ah okay po, gets.
T: Mm.
Y: Ang init po ngayon, no?
T: Oo nga po.
Y: Sige po, hintay lang ako dito.
T: Next na po kayo.
Y: Ah oo, thank you po.
T: Sige po.

@quiet
# One-word answers
Y: Madalas ka dito?
T: Minsan.
Y: Ako ngayon lang ulit. Bilis ng queue today.
T: Oo.
Y: Buti na lang, last time isang oras ako naghintay.
T: Ah.
Y: May hinihintay ka bang partner?
T: Wala, solo lang.
Y: Ah okay. Sige, warm up muna ako.
T: Sige.
Y: Enjoy sa game!
T: Thanks.
# May ibang iniisip pala
Y: Okay ka lang? Parang inaabangan mo may dumating.
T: Oo, hinahanap ko yung kapatid ko.
Y: Ah, first time niya dito?
T: Oo. Sabi ko sa harap lang kami magkikita.
Y: Ah okay, baka nasa registration. Kita ko may tao doon.
T: Ay baka nga. Di kasi siya sumasagot sa text.
Y: Mahina kasi signal sa loob. Ako rin kanina, walang bars.
T: Ay kaya pala. Sige, check ko.
Y: Sige, puntahan mo na. Dito lang ako sa may bench.
T: Thanks ha. Sorry, medyo distracted ako.
Y: Okay lang yun. See you later!
T: Sige, later!

@kid
# Kakalaro lang
Y: Hi! Ako yung parent ni [child]. Kumusta laro?
T: Nanalo kami!
Y: Ay nice, congrats! Ilan yung score?
T: Five to three po!
Y: Wow. Sino naka-goal?
T: Ako po yung dalawa!
Y: Galing! Sabi ni [child] magaling ka daw tumakbo.
T: Opo, pero mas mabilis po si [child].
Y: Haha sasabihin ko sa kanya yan.
T: Next game na nila. Pupunta na ako.
Y: Sige, enjoy kayo! Inom ka tubig ha.
T: Opo! Bye po!
# May nagyayang maglaro
Y: Hi! Ako yung parent ni [child].
T: Hi po! Pwede po siya pumunta sa amin?
Y: Ay, ang bait mo naman. Anong gagawin n’yo?
T: Maglalaro po kami ng blocks. May bago po ako.
Y: Wow, mukhang masaya yan.
T: Opo! Today na po sana.
Y: Tanungin natin yung parent mo muna. Andito ba siya?
T: Nasa may gate po.
Y: Okay, puntahan natin siya.
T: Sige po!
Y: Pag-uusapan namin kung kailan pwede, ha.
T: Sana po today!
Y: Haha tingnan natin. Thanks sa pag-invite!

@parent
# May shared detail
Y: Hi! Ako yung parent ni [child]. Same class sila?
T: Oo, magkasama sila lagi sa recess.
Y: Ay kaya pala naririnig ko pangalan niya sa bahay. Sila ba yung naglalaro ng tag?
T: Oo, laging pawis pag sundo ko.
Y: Haha same. Lagi na akong may dalang extra shirt.
T: Ako rin! Towel pa minsan.
Y: Galing pa kayo sa malayo pag sundo?
T: Mga 10 minutes lang. Kayo?
Y: Sa kabila lang ng park. Saturday minsan nandoon kami.
T: Ay, gusto rin niya doon, lalo na sa swing.
Y: Sama kayo kung free. Mas masaya pag may kalaro siya.
T: Pwede! Text mo ako Friday?
Y: Game, ako na magte-text. Ano number mo?
T: Ito, i-type ko na lang sa phone mo.
Y: Thanks! Sige, see you Saturday sana.
T: Sige, ingat kayo!
# Quick hello lang
Y: Hi! Tapos na ba yung program ng class nila?
T: Hindi pa, pila pa sila. Naghahanap lang ako ng upuan.
Y: Ah, may space sa may pinto kanina.
T: Ay thanks, tingnan ko.
Y: Ako rin, kakarating lang. Na-traffic sa labas.
T: Grabe nga. Pang-ilan kaya sila?
Y: Pang-apat daw sila sa program.
T: Ay okay, may oras pa pala.
Y: Oo. Sige, punta ka na bago maubos yung upuan.
T: Oo nga. Salamat ha!
Y: Sige, nice meeting you!
T: Ikaw rin!

@relative
# May common na kilala
Y: Hi, partner ako ni [name]. Saang side ka ng family?
T: Pinsan niya ako, mother side.
Y: Ay ikaw pala yung kasama nila sa Baguio. Umabot kayo sa night market?
T: Oo, sobrang lamig. Nag-short ako, wrong move.
Y: Haha ako rin, lagi akong kulang sa jacket pag Baguio.
T: Si [name] pa nagpahiram sa akin ng hoodie.
Y: Ay, typical. Lagi siyang may extra sa bag.
T: Oo, mula bata ganyan na yan haha.
Y: Talaga? Ano pa siya noong bata?
T: Siya yung laging nag-aayos ng tsinelas ng lahat sa labas.
Y: Haha di na ako nagtaka. Ganyan pa rin siya sa bahay.
T: Balik kami Baguio January. Baka gusto n’yo sumama.
Y: Ay gusto ko yan. Sabihin ko sa kanya.
T: Sige, sabihan mo ako. Kain muna tayo?
Y: Tara. Nice meeting you!
T: Ikaw rin!
# Di mo matandaan kung nagmeet na
Y: Hi! Parang nagkita na tayo sa birthday ni [name], no?
T: Oo, saglit lang yata.
Y: Ah oo nga. Ako si [name] ulit.
T: Ah oo. Hi.
Y: Dito ka usually pag Sunday lunch?
T: Minsan, pag free lang.
Y: Same. Medyo busy rin kasi weekends ko.
T: Oo, ganun din.
Y: Ang dami palang handa ngayon.
T: Oo, si Lola nagluto ng kare-kare.
Y: Ay talaga? Yun uunahin ko.
T: Bilisan mo, mabilis maubos.
Y: Haha sige, kukuha lang ako ng food. Enjoy!
T: Sige, enjoy.

@elder
# Nasa handaan
Y: Hi po, Tita. Natry n’yo na po yung soup?
T: Oo, si [name] gumawa niyan.
Y: Ah, akala ko inorder. Masarap po?
T: Oo, recipe pa ng Lola n’yo yan.
Y: Ay kaya pala. Matagal na po pala yung recipe?
T: Oo, mula pa noong bata kami. Pag may okasyon, lagi yan.
Y: Ang sarap naman po ng ganung tradition.
T: Ikaw, marunong ka magluto?
Y: Konti lang po. Adobo at sinangag lang po sure ako.
T: Haha okay na yan. Turuan ka ni [name] niyan.
Y: Sige po, tatanungin ko siya mamaya.
T: Kuha ka na habang mainit.
Y: Sige po. Kunin ko rin po kayo?
T: May bowl na ako, salamat.
Y: Okay po, balik lang ako sa table. Kwentuhan po ulit mamaya.
T: Sige, anak.
# May sensitive na tanong
Y: Kumusta po, Tito?
T: Okay naman. Ikaw, magkano na sahod mo?
Y: Okay naman po. Di ko lang kinekwento yung amount.
T: Ah secret pala.
Y: Haha, private po muna. Pero okay naman po trabaho, masaya naman.
T: Mabuti. Basta wag kang magpapagod masyado.
Y: Opo, sinusubukan ko po. Kayo po, tuloy pa rin yung pagtatanim n’yo?
T: Oo, ang dami nang bunga ng kalamansi.
Y: Wow. Naalala ko po yung binigay n’yo last Christmas.
T: Dadalhan ulit kita pag marami na.
Y: Salamat po! May kape na po kayo?
T: Wala pa nga eh.
Y: Ikuha ko po kayo. Black po ba?
T: Oo, konting asukal lang.
Y: Sige po, balik ako agad.

@nosy
# Dinner with relatives
T: O, magkano na kinikita mo ngayon?
Y: Ay, private muna yun, Tita. Kumusta kayo?
T: Kahit range lang?
Y: Di ko talaga shineshare yun po. Pero okay naman po, kaya naman.
T: Okay okay, tanong lang.
Y: Gets po. Kayo, natuloy yung trip n’yo?
T: Oo, last weekend lang. Sa Iloilo.
Y: Ay, san kayo kumain doon?
T: Sa may Molo, yung pancit molo. Ang sarap.
Y: Ay gusto ko yan. Mainit po ba doon?
T: Sobra! Pero sulit, ang ganda ng mga simbahan.
Y: Pakita n’yo po pictures mamaya.
T: Sige, ang dami sa phone ko.
Y: Sige po, kuha lang ako ng dessert. Balikan ko po kayo.
T: Sige, kuhanan mo rin ako ng leche flan.
Y: Opo, dalawa na po.
# With an acquaintance
T: Uy, bakit kayo naghiwalay?
Y: Di ko pa gustong ikwento. Thanks for asking though.
T: Ay sorry. Di ko alam na fresh pa.
Y: Okay lang. Alam kong concerned ka lang.
T: Oo naman. Basta andito lang kami kung kailangan mo.
Y: Salamat, appreciate ko yan. Ibang topic muna?
T: Sure. Kape?
Y: Game. Kumusta pala yung bagong work mo?
T: Okay naman, nag-a-adjust pa. Ang layo lang.
Y: Saan ka na ngayon?
T: Sa BGC. Dalawang sakay pa ako.
Y: Hala, ang hassle. Nagpo-podcast ka na lang siguro sa byahe.
T: Haha oo, yun na lang libangan ko.
Y: Send mo sa akin yung mga gusto mo. Order na tayo?
T: Tara.

@coworker
# First lunch
Y: Hi, ako si [name]. Saan kayo naglu-lunch usually?
T: Hi! Sa baba lang. Sama ka.
Y: Game. Anong okay orderin doon?
T: Yung sisig, kaso madaling maubos.
Y: Ay sige agahan ko pala. What time kayo baba?
T: Mga 11:45. Ikaw, saang team ka pala?
Y: Sa operations. Kahapon lang ako nag-start.
T: Ay welcome! Kumusta first days?
Y: Okay naman. Ang dami lang bagong pangalan haha.
T: Normal yan. Pag may tanong ka sa system, sabihan mo lang ako.
Y: Thanks, laking tulong. Ikaw, matagal ka na dito?
T: Three years na. Kami pa lang nina [name] dati.
Y: Wow, kayo pala yung OG.
T: Haha parang ganun. Sige, tawagin ka namin mga 11:45.
Y: Thanks! Dito lang ako.
# May trabaho pa sila
Y: Hi, bago lang ako. May reco ka bang lunch spot?
T: Hi! Sa kanto meron, yung carinderia na may green na sign.
Y: Ay okay. Ano masarap doon?
T: Yung kare-kare. Sorry, may call lang ako in two minutes.
Y: Ay no worries, go lang.
T: Pasensya, sunod-sunod meetings ko today.
Y: Okay lang, gets. Check ko na lang mamaya.
T: Sige, lunch tayo next time.
Y: Game, pag maluwag na sched mo.
T: Thursday mukhang free ako. Remind mo ako?
Y: Sige, message kita Thursday morning.
T: Perfect. Thanks ha!

@employee
# Quick check-in
Y: Hi! Kumusta yung shift so far?
T: Okay naman, delay lang yung stock.
Y: Ah, anong items yung delayed?
T: Yung canned goods at yung bottled water.
Y: Okay. Alam na ba ng supplier o ako mag-follow up?
T: Nakausap namin kanina, after lunch daw.
Y: Okay. May mauubos ba bago dumating?
T: Yung water baka, konti na lang sa shelf.
Y: Sige, ilabas na natin lahat ng nasa bodega para may display.
T: Copy, ipapaayos ko kay [name].
Y: Kung wala pa yung delivery by 2, message mo ako para ako mangulit.
T: Sige, update kita by 2.
Y: Salamat. Okay lang ba kayo otherwise? Kulang ba sa tao?
T: Okay naman, kumpleto kami today.
Y: Good. Sige, nasa office lang ako.
T: Copy. Thanks!
# Casual invite without pressure
Y: Baba kami for lunch. Sama ka kung free.
T: May dala akong baon, sir/ma’am.
Y: Okay, no worries. Ano baon mo today?
T: Adobo po, luto ng nanay ko.
Y: Ay, mas panalo pa yan sa kakainin namin haha.
T: Haha baka po. Sa pantry na lang ako kakain.
Y: Sige. Enjoy ka lang sa break mo ha, wag ka na mag-email.
T: Opo, try ko haha.
Y: Seryoso, break is break.
T: Thanks po. Next time na lang ako sasama.
Y: Sure, kahit kailan. Pag wala kang baon.
T: Haha sige po. Enjoy kayo!

@partnersoffice
# May easy common topic
Y: Hi! Partner ako ni [name]. Magka-team kayo?
T: Oo, magkatabi kami sa office.
Y: Ah kaya pala familiar ka. Kayo ba yung mahilig mag-coffee sa baba?
T: Haha oo, dalawa pa minsan. Naikwento pala ni [name]?
Y: Oo, lagi daw kayong sabay bumababa pag 3pm.
T: Haha guilty. Yun lang pahinga namin eh.
Y: Relate. Ako nga, sumasakit ulo ko pag walang kape.
T: Try mo yung coffee cart dito sa lobby. Okay yung latte nila.
Y: Ay sige, balikan ko. Iced ba or hot?
T: Iced. Tapos less sweet, mas okay.
Y: Noted. Sasabihin ko kay [name] ikaw nag-reco haha.
T: Haha sige, sisihin niyo ako pag pangit.
Y: Sige, balik na ako kay [name]. Nice meeting you!
T: Nice meeting you din. Enjoy the party!
# No need to stretch it
Y: Hi, [name] pala. Kumusta yung event?
T: Good! May hinahanap lang akong teammate.
Y: Ah sige, go lang. Ako rin, hinahanap ko yung partner ko.
T: Haha baka magkasama sila.
Y: Possible. Kasama ko pala si [name], same team kayo ata.
T: Ay talaga? Nice! Siya pala yung partner mo.
Y: Oo. Sige, di na kita aabalahin.
T: Haha sige, kwentuhan tayo mamaya pag nahanap na natin sila.
Y: Game. Good luck sa paghahanap!
T: Haha ikaw din. See you around!

@prof
# After class
Y: Hi po, Prof. May quick question po ako about sa deadline.
T: Sure, ano yun?
Y: Friday po yung draft. Okay lang po ba kahit outline lang yung last section?
T: Oo, basta may sources na yung outline.
Y: Mga ilang sources po kaya, para sure?
T: At least tatlo. Peer-reviewed sana yung isa.
Y: Okay po. May dalawa na po ako, hanap pa po ako ng isa.
T: Check mo yung library database. Madami dun.
Y: Sige po. So full draft po hanggang section 3, tapos outline na lang sa last?
T: Yes, ganun. Tapos full version na sa final.
Y: Got it po. Submit ko po Friday. Thank you po sa time!
T: Okay, see you next week.
# They’re leaving
Y: Prof, may 5 mins po kayo?
T: Sorry, may next class na ako ngayon.
Y: Ay okay po, di ko na po kayo aabalahin.
T: Tungkol saan ba?
Y: Isang question lang po about sa draft, yung last section.
T: Ah. I-message mo na lang, mas madali ko masagot.
Y: Sige po. Ise-send ko po mamayang hapon.
T: Okay. Sasagutin ko bago mag-Thursday.
Y: Salamat po, Prof. Ingat po papunta sa next class!
T: Sige, thanks.

@public
# Passing intro
Y: Good evening po. Nice to meet you.
T: Good evening. Taga-rito ba kayo?
Y: Yes po, sa may [area] lang. Mukhang full house ngayon.
T: Oo, ang daming dumating. Di namin inexpect.
Y: Kami nga po muntik di makaupo haha.
T: Haha buti umabot kayo. Matagal na kayo sa [area]?
Y: Mga limang taon na po. Tahimik naman, gusto namin dun.
T: Ay maganda. Sana tuloy-tuloy ganyan.
Y: Sana nga po. Sige po, di ko na kayo aabalahin, madami pa pong bumabati.
T: Haha okay lang. Salamat sa pagpunta.
Y: Enjoy the evening po.
T: Enjoy din kayo.
# Short lang talaga
Y: Hi po, nice to meet you.
T: Nice meeting you. Sorry, may next po akong pupuntahan.
Y: No worries po. Ang busy po pala ng gabi niyo.
T: Oo eh, dalawang event pa.
Y: Grabe po. Sige po, di ko na kayo pipigilan.
T: Salamat sa pag-intindi. Taga-saan kayo?
Y: Sa may [area] lang po.
T: Ah, malapit lang. Sige, salamat ulit.
Y: Ingat po sa biyahe. Enjoy po.
T: Thank you. Enjoy kayo.

@disagree
# Curious kayo pareho
T: Ako si [candidate]. Ikaw?
Y: Iba yung pick ko. Yung [issue] yung tinitingnan ko eh.
T: Ah, sa akin yung track record talaga.
Y: Saan ka pinaka sold sa track record niya?
T: Yung sa [public issue]. Ramdam ko talaga yung pagbabago sa amin.
Y: Ah, sa inyo mismo? Anong nagbago?
T: Mas mabilis na yung processing, dati pila talaga.
Y: Ah okay, gets ko bakit important sa’yo yun. Iba lang talaga weight sakin.
T: Fair naman. Bakit yung [issue] sa’yo?
Y: Ramdam ko kasi sa trabaho. Pero mahaba yun haha.
T: Haha oo, baka abutin tayo ng closing.
Y: Okay lang naman magkaiba tayo. Basta boboto tayo pareho.
T: Fair. Order na tayo?
Y: Game, ano kukunin mo?
T: Yung usual. Ikaw?
Y: Same. Nagutom ako sa debate haha.
# Nagiging personal na
T: Pano mo nagawang iboto yun?
Y: Iba lang talaga yung bigat ng mga issue sa atin.
T: Hindi eh, mali ka talaga.
Y: Gets ko na malakas yung feeling mo dito.
T: Kasi obvious naman eh. Paano mo di nakikita?
Y: Nakikita ko naman. Iba lang talaga yung conclusion ko.
T: Parang di ka nag-iisip.
Y: Uy, medyo personal na yan. Di na natin kailangan pag-awayan ito.
T: Ayaw mo na pag-usapan?
Y: Oo, ibang topic muna. Okay lang naman magkaiba tayo.
T: Sige na nga. Sorry, nadala lang.
Y: Okay lang. Mainit talaga yung topic ngayon.
T: Oo. Kumusta na nga pala yung bagong work mo?
Y: Okay naman! Kakatapos lang ng training namin.

@movie
# Di lang pareho ng gusto
T: Ang haba nung Avengers. Na-bore ako.
Y: Haha fair. Yung last fight lang talaga habol ko dun.
T: Kalahati ata tulog ako.
Y: Sayang, yun pa yung mahal na sine mo haha.
T: Haha oo, IMAX pa naman.
Y: Aray. Sorry na, ako may kasalanan.
T: Okay lang, at least malamig sa loob.
Y: Haha may silver lining. Ano mas trip mo lately?
T: Yung mga comedy na diretso lang. Walang three hours.
Y: Ay may nakita akong ganun, mga 90 minutes lang.
T: Ayan, yan ang level ko.
Y: Ikaw na mamili next time, para fair.
T: Sige, ako na. Pero ikaw sa popcorn.
Y: Deal. Basta di ka matutulog haha.
# Sabi niyang pangit talaga
T: Pangit nung ni-recommend mo haha.
Y: Di mo trip? Okay lang, enjoy ako dun.
T: Sorry ha, pero di talaga.
Y: Haha no worries. Ano yung pinaka di mo nagustuhan?
T: Puro suntukan. Di talaga ako superhero person.
Y: Ah kaya pala. Anong genre sa’yo?
T: Mystery. Yung di mo mahulaan ending.
Y: Ay gusto ko rin yun minsan. Nahuhulaan mo ba usually?
T: Haha halos lahat. Kaya naghahanap ako ng mahirap.
Y: Challenge accepted. Ibang reco next time, mystery na.
T: Sige, pero pag nahulaan ko, ikaw manlilibre.
Y: Haha deal. Pag di mo nahulaan, ikaw.

@gossip
# Ayaw magpasa ng rumor
T: Nepo baby talaga siya, no?
Y: Di ko alam yung buong kwento eh.
T: Sabi nila may nagpasok daw sa kanya.
Y: Possible may advantage yung connections, pero di natin alam pano siya na-hire.
T: Sabagay, narinig ko lang din sa pantry.
Y: Oo, dami talagang kwento sa pantry haha.
T: Haha totoo. Pero okay naman siya katrabaho.
Y: Ayun, yun naman mas importante. Kasama mo ba siya sa project?
T: Oo, siya sa data. Mabilis nga siya eh.
Y: Nice, buti may katulong ka. Paano ba usually yung hiring sa inyo?
T: May exam tapos dalawang interview.
Y: Ah, mahaba rin pala. So dumaan din siya dun.
T: Oo nga no. Sige, di ko na ikakalat.
Y: Haha sige. Kape tayo mamaya?
# Nadulas ka na
Y: Nepo baby daw siya, sabi ni [name].
T: Uy, sure ka ba?
Y: Hindi nga eh. Sorry, di ko dapat inulit.
T: Baka may makarinig pa. Nandyan lang siya sa kabila.
Y: Oo, my bad. Wag na natin i-share.
T: Sige. Di rin naman natin alam kung totoo.
Y: Tama ka. Di fair sa kanya yun.
T: Okay lang, nangyayari naman.
Y: Salamat sa pag-call out. Next time iisipin ko muna.
T: Haha sige. Tara, kain na tayo?
Y: Tara. Ako na sa kape, peace offering.
T: Haha deal.

@offended
# Aaminin mo agad
T: Medyo na-off ako dun.
Y: Sorry, ang pangit ng pagkakasabi ko.
T: Akala mo siguro joke lang pero di okay sakin.
Y: Gets. Di ko dapat ginawang joke. Di ko na uulitin.
T: Salamat. Personal kasi sa akin yung topic na yun.
Y: Naiintindihan ko. Di mo kailangan i-explain.
T: Okay. Kailangan ko lang ng konting time.
Y: Sige. May kailangan ka ba sa akin ngayon?
T: Wala naman. Pahinga muna ako.
Y: Sige, bibigyan kita ng space. Nandito lang ako pag ready ka.
T: Okay. Thanks.
# Follow-up after
Y: Hi, sorry sa sinabi ko kanina. Di okay yung joke.
T: Thanks. Medyo sensitive lang talaga yung topic.
Y: Gets. Di mo kailangan i-explain. Sorry ulit.
T: Okay, salamat sa pag-acknowledge.
Y: Iingatan ko na next time, lalo na sa harap ng iba.
T: Appreciate ko yun. Nagulat lang talaga ako kanina.
Y: Valid yun. Ako ang mali dun.
T: Okay na tayo. Medyo pagod lang ako ngayon.
Y: Sige, di na kita aabalahin. Pahinga ka.
T: Thanks. Kita tayo bukas.
Y: Kita tayo. No need magreply pa, ingat.

@negative
# Pag may bandwidth ka konti
T: Lahat na lang talaga palpak.
Y: Bad day nga. Anong pinaka nakakainis?
T: Yung cancel nang cancel ng client. Ako sumasalo.
Y: Ang hassle nun. Ilang beses na this week?
T: Apat! Tapos ako pa pinapagalitan.
Y: Grabe. Makikinig ako saglit, pero after nito pahinga muna ako ha.
T: Sige. Ito lang naman talaga yung issue.
Y: Okay, go.
T: Nakakapagod lang na ako lagi nag-a-adjust. Parang walang nakakakita.
Y: Gets. Mabigat yun, lalo pag ikaw lagi sumasalo.
T: Oo. Thanks. Gumaan konti.
Y: Good. Sabihan mo ako kung gusto mo ng ideas bukas.
T: Sige. Ngayon, gutom lang ako.
Y: Haha same. Kain muna tayo?
# Pag pagod ka na
T: May rant na naman ako, wait lang.
Y: Huy, wala akong energy sa mahabang rant tonight. Bukas na lang kung gusto mo.
T: Ah, sorry. Di ko napansin late na.
Y: Okay lang. Gusto ko pa rin marinig, pag gising na utak ko haha.
T: Haha sige. Mabigat ba araw mo?
Y: Medyo. Puro meeting, ubos na ako.
T: Ay, pahinga ka na nga.
Y: Lunch bukas? Dun mo ikwento.
T: Sige, lunch. Salamat ha.
Y: Okay lang. Ingat ka. Text mo ako tomorrow.
T: Sige, good night.

@push
# Nangungulit sa invite
T: Sige na, one hour lang naman.
Y: Salamat sa invite, pero hindi talaga ako pwede today.
T: Bakit? Ayusin mo na lang sched mo.
Y: Hindi talaga. Pass muna ako.
T: Sayang, kumpleto pa naman tayo.
Y: Gets, sayang nga. Pero hindi ko talaga kaya today.
T: Kahit dumaan ka lang saglit?
Y: Hindi pa rin. Pero enjoy kayo, ha.
T: Next week na lang?
Y: Pwede. Message mo ako pag may date na.
T: Sige. Baka Saturday.
Y: Ayos, check ko sched ko pag sinend mo. Today hindi talaga.
T: Okay, gets.
Y: Salamat sa pag-intindi. Kwento mo ako bukas!
# Nangungulit sa offer
T: Sure ka? Last na to.
Y: Salamat, pero pass ako.
T: May discount pa ako para sa’yo.
Y: Thanks, pero pass pa rin ako.
T: Anong kailangan ko baguhin para pumayag ka?
Y: Wala, decided na ako. Hindi lang talaga siya para sa akin ngayon.
T: Kahit try lang ng isang buwan?
Y: Hindi na. Salamat sa effort mo though.
T: Okay. Kung magbago isip mo, andito lang ako.
Y: Sige, ako na lang magme-message kung sakali.
T: Sige, ingat.
Y: Thanks anyway. Ingat din.

@overshare
# Headline muna
T: Okay ka lang?
Y: Pagod lang lately. Inaayos ko pa yung ibang stuff.
T: Ah okay. Nandito lang ako kung may kailangan.
Y: Thanks. Malayong kwento eh, saka na lang.
T: Sige, no pressure.
Y: Ikaw, natuloy outing mo?
T: Oo, umulan pero okay naman.
Y: Haha at least natuloy. Saan kayo napunta?
T: Sa Tagaytay. Ang lamig, ang sarap.
Y: Ay nice. Nag-bulalo kayo?
T: Syempre! Dalawang bowl pa ako.
Y: Haha deserve. Gusto ko rin bumalik dun.
T: Sama ka next time. Para makapahinga ka rin.
Y: Sige, game ako dun. Salamat ha.
T: Anytime. Pahinga ka mamaya.
# Nakapag-share ka ng private
Y: Teka, nabanggit ko yung private na part kanina. Paki-between us lang sana.
T: Oo naman, di ko ikkwento.
Y: Salamat. Di rin sa’kin yung ibang details, nadulas lang ako.
T: Okay, gets. Di na natin pag-usapan.
Y: Thanks. Medyo nahiya ako after.
T: Wag ka mahiya. Nangyayari naman sa lahat.
Y: Haha sana nga. Next time headline lang muna.
T: Haha okay lang. Safe yan sa akin.
Y: Appreciate ko yun. Kumusta yung lakad mo mamaya?
T: Dinner lang with college friends.
Y: Ay saya. Saan kayo?
T: Sa bagong ramen place sa may mall.
Y: Uy, kwento mo kung okay yung ramen.
T: Sige! I-update kita.

@badnews
# Gusto mo lang may makinig
Y: May 10 mins ka ba mamaya? Medyo bigat lang ng araw ko.
T: Free ako mamayang gabi. Tawag?
Y: Yes. Makikinig ka lang muna, okay na.
T: Sige. Mga 8?
Y: Game. Salamat.
T: Uy, andito na ako. Ano nangyari?
Y: Yung meeting kanina. Medyo sumabog sabay-sabay. Kwento ko mula sa start, saglit lang.
T: Okay. Go.
Y: Tatlong problema dumating sa isang meeting. Ako pa pinag-present.
T: Ay grabe. Tapos?
Y: Nablanko ako saglit. Nakakahiya.
T: Normal yun pag biglaan. Okay ka na ngayon?
Y: Mas okay na. Salamat sa pakikinig, kailangan ko lang talaga ilabas.
T: Anytime. Tulog ka nang maaga ha.
Y: Sige. Kape tayo this weekend, libre ko.
T: Haha sige, kita tayo Saturday.
# Busy sila tonight
Y: May time ka ba tonight? May personal lang sana akong ikukwento.
T: Sorry, may deadline pa ako. Bukas pwede.
Y: No worries. Mga after lunch?
T: Yes, 1:30. Okay ka lang ba?
Y: Okay naman, di emergency. Gusto ko lang ng kausap.
T: Sige. Sorry ha, sabay-sabay lang talaga ngayon.
Y: Gets, focus ka muna sa deadline mo.
T: Thanks. Bukas, buong atensyon ko sa’yo.
Y: Haha sige. Call or kape?
T: Kape, sa baba ng office.
Y: Okay, thanks. I-message kita bago mag-1:30.
T: Sige. Kaya mo yan ngayong gabi.

@askhelp
# One clear favor
Y: Pwede mo ba akong samahan sa [place] Friday? Okay lang kung busy.
T: Di ako free Friday. Saturday pwede.
Y: Saturday works. Mga 10?
T: Sige. Ano pala gagawin natin dun?
Y: May aasikasuhin lang akong papers. Kinakabahan ako mag-isa sa pila haha.
T: Haha gets. Mabilis lang yan pag maaga.
Y: Kaya nga 10. Libre kita ng lunch after.
T: Ay, game ako dun. Saan tayo magkita?
Y: Sa entrance. I-send ko yung pin Friday night.
T: Okay. Dala ka ng ballpen, laging walang ballpen sa ganyan.
Y: Haha noted. Salamat ha, malaking tulong.
T: Wala yun. Kita tayo Saturday.
# Di nila kaya
Y: May 5 mins ka ba to check yung form ko today?
T: Sorry, puno ako ngayon.
Y: Okay lang. May iba naman akong puwedeng tanungin.
T: Kailan ba deadline mo?
Y: Next week pa. Wala namang rush.
T: Ah. Kung di pa tapos by Monday, pwede ako nun.
Y: Sige, salamat. Sabihan kita kung kailangan pa.
T: Sorry talaga ngayon.
Y: No worries. Good luck sa deadline mo.
T: Thanks. Good luck din sa form!

@pitch
# Small test lang
Y: Yung inuulit na encoding, baka puwedeng isang form na lang. Try sa isang order?
T: Baka dagdag trabaho lang.
Y: Fair. Ayoko rin dagdagan workload mo. Ako muna gagawa ng setup.
T: Anong gagawin ko?
Y: Same as usual, pero sa isang form. If sablay, balik agad sa dati.
T: Gaano katagal yung setup?
Y: Mga isang oras siguro. Gagawin ko bukas ng umaga.
T: Paano kung may mali sa entries?
Y: Ako mag-cross-check sa lumang sheet bago i-submit.
T: Okay, isang order muna.
Y: Sige. Pagkatapos, tanungin kita kung mas mabilis o hindi.
T: Sige, pero pag mas mabagal, balik tayo sa dati.
Y: Deal. Ako na sa first draft, send ko bukas before lunch.
T: Okay, aabangan ko.
# Not a good time
Y: May idea ako para less double entry. Pwede kitang pakitaan?
T: Not this week. Dami naming hinahabol.
Y: Gets. Wala namang rush.
T: Ano ba yun, in short?
Y: Isang form na lang imbes na dalawang sheet. Pero mahaba explanation haha.
T: Interesting. Pero wala talaga akong oras ngayon.
Y: Okay lang. I-send ko yung one-pager, no need basahin ngayon. Okay?
T: Sure, next week ko tingnan.
Y: Sige. Message kita Monday para sa quick call kung gusto mo.
T: Pwede. Pero baka Tuesday na.
Y: Tuesday works. Salamat! Kung di swak sa flow n’yo, okay lang.
T: Sige, thanks sa pag-intindi.

@vent
# They want comfort
T: Ang bigat nung nangyari. Nasermonan ako sa harap ng lahat.
Y: Hassle nun. Gusto mo lang maglabas o gusto mo ng suggestion?
T: Rant lang muna.
Y: Sige, go. Ano nangyari after?
T: Umalis muna ako. Di ko na kaya.
Y: Gets. Buti nakalabas ka saglit.
T: Nag-CR lang ako, tapos umiyak konti.
Y: Valid yun. Nakakagulat talaga pag sa harap pa ng iba.
T: Oo, yun yung pinaka masakit. Parang ang liit ko.
Y: Hindi ka maliit. Isang bad moment lang yun.
T: Thanks, kailangan ko lang talaga may makinig.
Y: Anytime. Nakauwi ka na ba?
T: Pauwi pa lang, nasa jeep.
Y: Sige, ingat. Text mo ako pag nakauwi ka kung gusto mo.
T: Sige. Salamat ulit.
# They ask for advice
T: Nasermonan ako sa work. Ano gagawin ko?
Y: Gusto mo pag-usapan yung next step?
T: Oo, di ko alam kung kakausapin ko pa.
Y: Ano gusto mong mangyari after nu’n? Baka dun tayo magsimula.
T: Gusto ko lang di na sa harap ng iba.
Y: Gets. Pwede sabihin yun mismo.
T: Paano? Baka magalit lalo.
Y: Simple lang. "Okay po ako sa feedback, pero sana private na lang."
T: Hmm, kaya ko yun siguro.
Y: Pwede rin pag kalmado na kayo pareho, hindi ngayon agad.
T: Oo, bukas na lang siguro.
Y: Good idea. Gusto mo i-practice natin mamaya?
T: Sige, pero kain muna. Gutom na ako sa stress.
Y: Haha tara. Text mo ako pag tapos ka na.
T: Sige, thanks talaga.

@follow
# May link kang pinangako
Y: Hi, si [name] from the dinner. Ito pala yung café na sinasabi ko: [link].
T: Uy salamat! Naalala mo pa haha. Anong okay orderin doon?
Y: Yung iced latte. Di matamis unless dagdagan mo syrup.
T: Ay perfect, ayoko ng sobrang tamis. Malapit ba sa [area]?
Y: Mga 10 minutes walk lang. Medyo tago, katabi ng bakery.
T: Nice. Hilig mo talaga sa kape no? Napansin ko kagabi haha.
Y: Haha guilty. Weekend hobby ko maghanap ng bagong café.
T: Uy same kami ng partner ko. Try namin Sunday.
Y: Sabihin mo kung okay sa inyo. Baka makasalubong ko pa kayo!
T: Haha sana. May iba ka pang recommend sa area?
Y: Meron pa isa, pero i-send ko pag natry niyo na ito. Isa-isa muna haha.
T: Haha sige, deal. Message kita pag natuloy kami.
Y: Game. Nice meeting you ulit kagabi!
T: Same! Ingat ka.
# Quick thanks lang
Y: Hi! Ako yung nakatabi mo kanina sa talk. Thanks sa tip sa parking.
T: Uy oo, no prob! Nakahanap ka agad?
Y: Oo, sa basement nga. Di na ako umikot ng 20 minutes haha.
T: Haha diba. Natutunan ko yan the hard way.
Y: Buti na lang nagtanong ako. Nag-enjoy ka ba sa talk?
T: Oo, lalo na yung Q&A part. Ikaw?
Y: Same. Yung last speaker yung pinaka-gets ko.
T: Agree. Babalik ka sa next session?
Y: Baka, kung di ako busy sa work. See you around kung sakali!
T: Sige, see you. Ingat!
Y: Ingat din!

@reconnect
# May naalala ka sa kanya
Y: Uy, nakita ko yung dating café natin. Naalala kita tuloy. Kumusta?
T: Uy! Nandun pa rin pala yun? Okay naman, ikaw?
Y: Okay naman din. Oo, nandun pa, pero mas mahal na ata lahat haha.
T: Haha syempre. Yung cheesecake ba nandun pa?
Y: Nandun pa! Pero mas maliit na yung slice, promise.
T: Hala, traydor haha. Grabe, ilang taon na rin no?
Y: Oo nga. Sa [area] ka pa rin ba?
T: Lumipat na ako sa south, pero nandyan ako Thursdays for work.
Y: Uy, ako rin minsan nandyan pag Thursday. Malapit lang yung office ko ngayon.
T: Talaga? Small world.
Y: Kape next Thursday kung free ka? Para ma-check natin yung cheesecake.
T: Haha game. Mga 4?
Y: Sige, 4. Sa old café na nga!
T: Sige! Excited ako. See you Thursday.
Y: See you! Ingat.
# Warm pero busy
Y: Uy, tagal na! Kumusta?
T: Uy! Okay naman, sobrang busy lang this month.
Y: Ay gets. Sana di ka masyadong napapagod.
T: Medyo lang haha. May malaking project kasi. Ikaw, kumusta?
Y: Okay naman. Naalala lang kita nung nakita ko yung [thing].
T: Haha oo, classic yun! Natatawa pa rin ako dun.
Y: Haha same. Sige, di na kita aabalahin. No pressure mag-reply.
T: Salamat ha. Chat tayo pag lumuwag, promise.
Y: Sure. Good luck sa project!
T: Thanks! Ingat ka muna.
Y: Ingat din.

@call
# May natural na pause
T: Yun, tapos nag-usap kami ulit kinabukasan.
Y: Ah buti naman nagkaayos kayo.
T: Oo, medyo okay na ngayon. Pero grabe yung tension nung una.
Y: Gets, mahirap talaga yun. Sorry, singit lang ha, kailangan ko nang mag-go.
T: Ay okay, sorry, ang haba na pala.
Y: Hindi, okay lang! Nag-enjoy nga ako sa kwento.
T: Haha baka naantala kita sa gagawin mo.
Y: May lulutuin lang ako for dinner. Pero buti tumawag ka.
T: Sige, balitaan na lang kita pag may update.
Y: Oo, text mo na lang yung ending haha.
T: Haha sige. Ingat!
Y: Ingat din. Bye!
T: Bye!
# Walang pause
T: Wait, may isa pa akong kwento. Yung kapatid ko kasi—
Y: Sorry, cut na muna ako ha. Kailangan ko na talagang ibaba.
T: Sandali, last na lang ito. Mabilis lang.
Y: Gusto ko marinig, promise. Pero may meeting ako in five minutes.
T: Ay ganun ba. Sayang, ang ganda pa naman nito.
Y: Haha i-save mo para next call. Para may aabangan ako.
T: Sige na nga. Tawag ulit ako sa weekend?
Y: Sige, Saturday hapon okay sa akin.
T: Okay, Saturday. Good luck sa meeting.
Y: Thanks! Sige, bye na!
T: Okay, bye.

@followup
# May deadline ka
Y: Hi, follow up lang sa quote. Need ko sana malaman by 3 kung tuloy.
T: Sorry, di pa ready. Mga 5 siguro.
Y: Gets, salamat sa update. Kailangan ko kasi i-present sa boss ko by 3.
T: Ah ganun ba. Di pa kasi tapos yung breakdown per item.
Y: Kaya bang send muna yung total by 3? Pwede later yung breakdown.
T: Total kaya. Basta estimate pa lang ha, baka gumalaw nang konti.
Y: Okay lang, sasabihin ko na estimate pa. Mga gaano kalaki yung pwedeng galaw?
T: Siguro mga 5% lang, depende sa delivery fee.
Y: Sige, noted. So total by 3, tapos full breakdown by 5?
T: Yes. Chat ko sayo in an hour yung total.
Y: Perfect. Salamat sa pag-adjust!
T: Sure. Sorry sa delay.
Y: No worries. Hintayin ko.
# No firm deadline
Y: Hi, check ko lang if nakita mo yung message ko sa schedule.
T: Nakita ko, sorry di agad nakareply. Di pa ako sure.
Y: Okay lang. Alin sa dalawa yung mas possible, Tuesday or Wednesday?
T: Mas possible Wednesday, pero hinihintay ko pa yung sched ng team.
Y: Gets. Hold ko muna yung Wednesday sa calendar ko.
T: Thanks. Pwede bukas ko i-confirm?
Y: Sure, bukas okay. Message mo lang ako pag sure na.
T: Sige, promise bago mag-lunch.
Y: Okay, salamat!
T: Thanks din sa pasensya.
Y: No worries. Ingat!

@pass
# Ayaw mo lang talaga
T: Interested ka pa? Pwede ko bawasan.
Y: Thanks sa offer! Pass muna ako.
T: Sure ka? Pwede ko pa ibaba.
Y: Salamat, pero pass pa rin. Di ko na talaga kailangan ngayon.
T: Ay sayang. Baka may kakilala kang interested?
Y: Wala pa akong maisip, pero sabihan kita kung meron.
T: Sige, salamat. Nag-post din ako sa ibang group.
Y: Good idea yan. Mukhang maayos naman yung item, mabebenta yan.
T: Sana nga haha. Kailangan ko na kasi ng space.
Y: Haha gets, nag-declutter din ako last month. Sana mabenta mo agad.
T: Thanks. Okay, no prob.
Y: Thanks ulit. Good luck!
# Price lang ang issue
T: Kaya ₱3,000. Interested?
Y: Salamat! Hanggang ₱2,500 lang ako eh. Pass muna if firm.
T: Firm pa for now. Bagong post pa lang kasi.
Y: Gets, fair naman. Yun lang talaga budget ko.
T: Kung di mabenta this week, baka ibaba ko.
Y: Sige, pwede mo ako i-message kung bumaba to ₱2,500.
T: Okay, i-note ko.
Y: Pero no pressure ha. Kung may kumuha, okay lang.
T: Sige, sabihan na lang kita.
Y: Salamat po! Good luck sa pagbenta.
T: Okay, thank you.

@plan
# Magsasabi ka agad
Y: Sorry, di ako aabot tonight. Na-extend yung work. Free ka Saturday at 3?
T: Ay okay lang. Saturday pwede. Same place?
Y: Same place. I-reserve ko na kung okay sa’yo.
T: Go. Salamat sa heads-up, buti maaga mo sinabi.
Y: Syempre, ayokong maghintay ka. Sorry ulit ha.
T: Okay lang talaga. Isama na rin natin si [name]?
Y: Sige, mas masaya. Ikaw na mag-invite?
T: Sige, ako na. Sabihan kita kung sasama.
Y: Okay. Ako sa reservation, ikaw kay [name].
T: Deal haha.
Y: Thanks sa pag-adjust. See you Saturday, 3.
T: See you!
# Di ka sure kelan free
Y: Sorry late notice, di talaga ako makakapunta tonight.
T: Ay sayang. Okay ka lang?
Y: Okay lang ako, may biglang lakad lang sa bahay.
T: Ah gets. Next week?
Y: Di ko pa sure sched ko. Ako na mag-update sa Friday.
T: Okay, no pressure.
Y: Sorry talaga. Alam kong matagal na natin plinano.
T: Okay lang, nangyayari talaga yan.
Y: Salamat sa pag-intindi. Sa Friday, magme-message ako, promise.
T: Sige, aabangan ko.
Y: Thanks. Enjoy kayo mamaya! Pa-hi sa iba.
T: Sige, sasabihin ko. Ingat!

@sell
# Interested, may next step
T: Available pa?
Y: Yes, ₱[price]. Pickup sa [area] or puwede ipa-Lalamove.
T: Pickup na lang. May issue ba yung item?
Y: May maliit na gasgas sa likod, nasa last pic. Gumagana naman, puwede i-test.
T: Nakita ko yung pic. Okay lang yun. Kasama ba lahat ng nasa photos?
Y: Yes, complete, pati yung box.
T: Nice. Pwede Saturday?
Y: Yes. [Public spot], mga 3?
T: Game. Cash or GCash?
Y: Either okay. Pero pag GCash, hintayin natin pumasok bago ko iabot ha.
T: Sige, gets. Cash na lang siguro para mabilis.
Y: Okay. Confirm natin ulit sa Friday night.
T: Game. Message kita pag paalis na ako.
Y: Sige, thanks! See you Saturday.
# Medyo alanganin yung hold
T: Available pa? Pa-reserve hanggang next week?
Y: Available pa, pero di ako makakahold nang ganun katagal. May iba din kasing nagtatanong.
T: Ah ganun. Kahit hanggang Wednesday lang?
Y: Sorry, first come first served talaga ako. Message mo ako pag sure ka na.
T: Gets. Hinihintay ko pa kasi sahod haha.
Y: Haha gets yan. Kung may kumuha bago nun, sasabihan kita.
T: Sige, Friday ko malalaman.
Y: Okay, check natin Friday kung nandito pa.
T: Pag nandyan pa, kukunin ko agad.
Y: Sige, salamat sa pag-intindi.
T: Thanks!

@haggle
# Humihingi ka ng presyo muna
Y: Sir, ask ko lang po, negotiable pa ba?
T: Depende po. Magkano offer n’yo?
Y: Nahihiya po akong mag-offer, sir. Ano po kaya yung kaya n’yong price?
T: Kaya ko ₱2,800. Halos bago pa kasi yan.
Y: Ganda nga po sa pics. Kaya po ba ₱2,500? Pickup ko today kung okay po.
T: Firm na po yung ₱2,800. Marami na rin pong nag-inquire.
Y: Gets po. Yung ₱2,500 lang po talaga yung budget ko ngayon.
T: Sayang. Di ko na po talaga maibababa.
Y: Okay lang po, gets ko. Sorry sa tawad haha.
T: Haha okay lang, normal yan.
Y: Pass muna po ako. Good luck po sa pagbenta, salamat!
T: No problem po. Salamat din.
# Kukunin mo sa posted price
Y: Hi po, kaya ba ng ₱2,500?
T: Sorry, ₱2,800 na po talaga. Halos di pa nagamit yan.
Y: Ah okay po. Pwede po i-test sa pickup?
T: Yes po, test n’yo muna bago bayaran.
Y: Sige po, kunin ko na at ₱2,800. Sorry sa tawad haha.
T: Okay lang po. Pickup o rider?
Y: Pickup po. Pwede mga 5?
T: Yes. Sa [public spot] po tayo?
Y: Sige po. Cash po dala ko.
T: Okay po, pakiready na lang exact amount kung kaya.
Y: Noted po. Text ko po kayo pag nandun na ako.
T: Yes, see you.

@firm
# Firm talaga
T: ₱1,500, kunin ko na today.
Y: Thanks po. Firm na ako sa ₱2,200.
T: Ang layo naman. May nakita akong ganyan na ₱1,700.
Y: Gets po. Complete kasi ito at may resibo pa.
T: Last offer ko ₱1,800. Pickup naman.
Y: Di ko kaya po. ₱2,200 pa rin.
T: Kahit ₱2,000?
Y: Sorry po, firm talaga sa ₱2,200. Okay lang kung pass kayo.
T: Okay, pass muna.
Y: No worries po. Salamat sa interest!
T: Sige. Message ako kung magbago isip ko.
Y: Sige po. Kung available pa, sa inyo.
# May room para counter
T: Kaya ba ₱1,800?
Y: Di ko kaya ₱1,800. Pwede ₱2,000 if pickup today.
T: Hmm, ₱1,900 na lang?
Y: ₱2,000 na po talaga yung lowest ko. Basta today.
T: Sige, ₱2,000. Pickup mga 6?
Y: Okay. Meet sa [public spot] ha.
T: Pwede bang GCash?
Y: Pwede. Iaabot ko pag pumasok na sa app ko.
T: Sige, fair.
Y: Test mo rin muna bago ka magbayad.
T: Okay. Copy, chat kita pag otw.
Y: Sige, see you at 6!

@pickup
# Meet in public
Y: Confirm ko lang, [day] at [time] sa [public spot], ₱[price]. Tama?
T: Yes. Pwede i-test muna?
Y: Oo, dala ko yung [accessory]. May saksakan malapit sa food court, dun tayo.
T: Nice, okay yun. Cash dala ko.
Y: Sige. Pakiready na lang ng exact kung kaya, wala akong panukli.
T: Okay, noted.
Y: Message mo lang ako pag paalis ka na.
T: Sige. Pag late ako, text din kita.
Y: Thanks. Anong suot mo para makita kita agad?
T: Naka-black cap ako. Ikaw?
Y: Blue shirt, tapos hawak ko yung box.
T: Sige, see you.
Y: See you there!
# May screenshot pero wala pang actual transfer
T: Nagsend na ako screenshot, nandyan na rider.
Y: Sige, check ko muna kung pumasok bago ko iabot.
T: May screenshot na nga eh.
Y: Gets, salamat. Pero sa app ko talaga ako tumitingin, wala pa dito.
T: Baka delayed lang. Naghihintay na yung rider.
Y: Sorry sa abala. Sinend mo ba sa number na nasa listing?
T: Oo, yun nga.
Y: Okay. Wala pa talaga sa app ko as of now.
T: Okay, paki-check ulit in a few mins.
Y: Sige. Hold muna yung item. Sasabihan ko rider na sandali lang.
T: Sige, sorry sa abala.
Y: Okay lang. Ite-text kita agad pag pumasok, tapos iabot ko na.
T: Okay, thanks.

@buyer
# May maliit na flaw
Y: Hi po, available pa? Complete pa ba yung [item]?
T: Yes, complete. May isang gasgas lang sa likod.
Y: Pwede makita actual pic ng gasgas?
T: Sure, send ko ngayon.
T: [Sends pic.] Ito po.
Y: Thanks. Okay lang pala, maliit lang. Gumagana naman lahat?
T: Oo, ginamit ko pa kahapon.
Y: Nice. Pwede i-test sa meetup?
T: Oo, [public spot] tayo Saturday.
Y: Sige po. Mga anong oras kayo free?
T: Hapon, mga after lunch.
Y: Okay po, confirm natin yung exact oras sa Friday.
T: Sige, message na lang ako.
Y: Thanks po!
# Di pala swak
Y: Hi, may actual pic nung [part]?
T: Ito. May crack pala sa isang side.
Y: Ah, salamat sa pagsabi. Malaki ba yung crack?
T: Mga isang inch. Di naman apektado yung gamit.
Y: Gets. Need ko kasi yung walang crack, pang-regalo sana.
T: Ah, okay. Baka ibaba ko yung price kung gusto mo pa rin.
Y: Salamat sa offer, pero pass muna talaga.
T: No worries.
Y: Thanks sa pag-send ng pic, honest ka. Sana mabenta mo agad.
T: Salamat. Good luck sa paghahanap!

@travel
# May paborito silang place
Y: Hi, is there a good lunch spot around here? Nothing fancy.
T: Try the bakery across the street.
Y: Oh nice. What would you order there?
T: The egg sandwiches. They’re usually gone by two.
Y: Wow, by two? They must be good.
T: Best in the neighborhood. I go every Saturday.
Y: Ha, I trust you then. I’m from the Philippines, we love a good bakery too.
T: Oh, the Philippines! My cousin went to Cebu last year.
Y: Nice! Cebu’s great. Did they like it?
T: Loved it. Still talks about the mangoes.
Y: Haha, that’s accurate. Okay, I’ll go now before they run out. Thanks!
T: Enjoy. Get the coffee too.
Y: Will do. Have a nice day!
T: You too.
# May language barrier
Y: Hi, sorry, this station?
T: Sorry, no English.
Y: No problem. [Shows map and points to the stop.] Here?
T: [Looks closely.] Ah. Yes. Next, left.
Y: Next street, left? [Points.]
T: Yes, yes. Five minutes.
Y: Five minutes. Okay, left. Thank you!
T: [Smiles and nods.] Okay, okay.
Y: [Bows slightly.] Thank you so much. Bye!
T: You're welcome. Bye bye.

@visitor
# Nagkapareho kayo ng plano
Y: Hey, are you on the same tour?
T: Yeah. We got here yesterday.
Y: Same. Find anything good to eat yet?
T: There’s a noodle place by the station.
Y: Oh, that’s close to our hotel. What did you get?
T: The beef noodles. Huge bowl. I couldn’t finish it.
Y: Ha, challenge accepted. I’m [name], by the way.
T: Nice to meet you. Where are you from?
Y: Manila. You?
T: Melbourne. First time in Asia for me, actually.
Y: Oh nice. Excited for the old town tomorrow?
T: Very. I heard the market there is great.
Y: Same. We can compare noodle notes on the bus.
T: Haha deal.
Y: Perfect. That’s dinner sorted. See you on the bus!
# Quiet sila
Y: First time here too?
T: No, second time.
Y: Oh nice. Anything you’d recommend?
T: The old town. It’s nice.
Y: I’m looking forward to that one too.
T: Mm. [Goes back to their phone.]
Y: [Doesn’t push.] Cool. Enjoy the tour.
T: Thanks, you too.
Y: I’m going to grab water. See you in a bit.
T: See you.

@grab
# Madaling kausap pero quiet
Y: Good morning po. Si [name] po yung booking.
T: Good morning. [Drop-off] po?
Y: Opo. Dito na lang sa entrance kung madali.
T: Sige po.
Y: Okay lang po ba lakasan nang konti yung aircon?
T: Sige po, eto.
Y: Salamat po.
T: [Quiet drive.] Malapit na po tayo.
Y: Okay po. Sa entrance na lang po, para di na kayo umikot.
T: Sige po, dito na lang.
Y: [Sa pagbaba.] Salamat po! Ingat.
T: Salamat din po. Ingat.
# Driver starts chatting
Y: Hi po! Salamat sa pag-antay.
T: Okay lang. Traffic po ngayon sa route natin.
Y: Ah kaya pala ang bagal sa map. Kayo na po bahala sa route.
T: Medyo may construction kasi sa kabila.
Y: Aray, kahit gabi po ba ganyan?
T: Mas okay nga pag gabi. Maluwag na doon.
Y: Ah gets. Salamat po sa tip. Matagal na po kayo nagda-drive?
T: Mga limang taon na. Dati jeep, tapos lumipat ako sa Grab.
Y: Wow, kabisado n’yo na talaga yung mga shortcut.
T: Haha medyo. Pero minsan naliligaw pa rin pag bagong kalsada.
Y: Haha ako nga po, naliligaw kahit may Waze.
T: Haha normal yan. Ay, dito na po ba?
Y: Opo, sa tapat na lang po. Salamat sa kwento!
T: [Sa pagbaba.] Dito na po. Ingat po.
Y: Salamat po, ingat din kayo!

@thanks
# Specific ang pasasalamat
Y: Salamat kanina. Laking tulong nung tinuro mo san yung form.
T: No worries. Na-submit mo na?
Y: Oo, umabot ako. Akala ko need ko pa pumasok ulit bukas.
T: Ay buti! Ang hirap talaga hanapin nung window na yun.
Y: Sobra. Dalawang beses ako umikot sa second floor bago kita nakita.
T: Haha, ganyan din ako nung una. Walang signage eh.
Y: Dapat may nakasulat na "dito po yung form" haha.
T: Totoo. Nag-suggest na nga kami dati, wala pa rin.
Y: Buti na lang andun ka. Naka-uwi pa ako nang maaga.
T: Ayos. Basta pag may tanong ka ulit, sabihan mo lang ako.
Y: Sige, salamat talaga. Kape tayo minsan pag maluwag, libre ko.
T: Uy, game ako diyan haha.
Y: Sige, balik na ako sa desk. Thanks ulit!
T: Sige, ingat!
# No need magtagal
Y: Thanks sa pag-check. Naayos ko dahil dun.
T: Ay okay buti. Ano pala yung mali?
Y: Yung date lang sa header, mali pala format.
T: Ah yun, karaniwan yan. Ako rin dati.
Y: Muntik ko na ipasa ng ganun haha.
T: Buti nahuli. Anytime.
Y: Di na kita aabalahin, mukhang busy ka.
T: Oo eh, may meeting pa ako in five.
Y: Sige, appreciate it talaga. Good luck sa meeting.
T: Thanks. Ingat din.
Y: See you.

@checkin
# Naaalala mo yung interview niya
Y: O, natuloy interview mo kahapon?
T: Oo! Medyo sablay yung last question pero okay overall.
Y: Ay nice, at least tapos na. Ano yung last question?
T: Yung "where do you see yourself in five years." Nablangko ako saglit.
Y: Haha classic yan. Pero nakasagot ka naman?
T: Oo, medyo paikot-ikot lang. Yung iba naman smooth.
Y: Ako nga dati, sa ganyang tanong, napa-"good question po" ako.
T: Hahaha pang-buy time.
Y: Oo, pero gumana naman. Kailan daw result?
T: Friday pa raw. Medyo kinakabahan ako.
Y: Gets. Normal lang yan. Message mo ako Friday if you feel like it.
T: Sige. Salamat naalala mo haha.
Y: Oo naman. Yung kape natin tuloy pa rin kahit ano result ha.
T: Haha game. Ako na taya pag pasado.
Y: Deal. Sige, good luck ulit. Kwento mo sakin Friday.
T: Sige, salamat ha!
# May pinagdadaanan, no pressure
Y: Hi, naalala kita today. Kumusta? No need magreply agad ha.
T: Salamat. Medyo mabigat pa rin. Di ko alam anong sasabihin.
Y: Okay lang, di mo kailangan sabihin lahat.
T: Salamat. Pagod lang talaga ako lately.
Y: Gets. Kumakain ka naman ba nang maayos?
T: Medyo. Puro delivery lang haha.
Y: Okay na rin yun, basta kumakain.
T: Oo. Hirap lang lumabas ng bahay.
Y: Gusto mong mag-walk tayo this weekend? Pwede walang kwento.
T: Pwede Sunday. Gusto ko lang makalabas.
Y: Sunday it is. Mga umaga, bago uminit?
T: Sige, mga 7.
Y: Sunduin ba kita o meet na lang?
T: Meet na lang. Thanks.
Y: Sige, text kita Saturday para sa lugar. Pahinga ka muna.
T: Salamat talaga. See you Sunday.

@newfriend
# Nag-click kayo sa hobby
Y: Ay ikaw rin pala naglalaro dito. Tuesday ka usually?
T: Oo, after work. Ikaw?
Y: Tuesday din, minsan Thursday pag kaya.
T: Ah kaya pala parang pamilyar ka.
Y: Haha baka. Gaano ka na katagal naglalaro?
T: Mga isang taon pa lang. Napilit lang ng officemate.
Y: Ako rin, napilit lang. Ngayon ako na nangungulit sa iba.
T: Haha ganyan talaga. Nakakaadik.
Y: Next Tuesday ulit ako. Gusto mo sabay warm up?
T: Game. Mga 7 ako nandito.
Y: Sige 7 rin ako. I-message kita pag nandito na.
T: Okay. Good game kanina!
Y: Ikaw din. Next week bawi tayo sa last point haha.
T: Haha sige, ready ako. Ingat pauwi!
Y: Ingat din. Kita tayo Tuesday.
# Interested pero wala pang sched
Y: Ang saya nung game. Laro ulit tayo next week?
T: Gusto ko sana pero di pa sure sched ko.
Y: Ay, busy season ba sa work?
T: Oo, may deadline kami next week. Baka OT.
Y: Gets, ganyan din kami pag end of month.
T: Kaya nga. Pero gusto ko talaga bumalik.
Y: All good. Maglalaro ako Thursday kung sakali, mga 7.
T: Sige, message kita kung free.
Y: Game, no pressure. Kahit sa susunod na linggo pa.
T: Sige. Salamat sa game kanina ha.
Y: Salamat din. Good luck sa deadline!
T: Thanks, ingat!

@catchup
# Concrete na invitation
Y: Tagal na nating puro “kita tayo.” Kape Saturday?
T: Haha totoo. Ilang beses na natin sinabi yan.
Y: Kaya nga, kaya ngayon may araw na talaga.
T: Sige, Saturday free naman ako. Anong oras?
Y: Mga 3 sa [place]? Malapit siya sa’yo.
T: Okay 3. Pwede ako kahit hanggang 6.
Y: Ayos. Kwento mo sakin yung bagong work mo ha.
T: Ay marami haha. Ibang-iba sa dati.
Y: Kaya nga excited ako marinig. Ilang buwan ka na dun?
T: Mag-tatatlong buwan na. Ikaw, kumusta yung project mo?
Y: Malapit na matapos, finally. Ikwento ko rin Saturday.
T: Sige sige. Ako na magre-reserve ng table.
Y: Uy salamat. I-text kita Saturday morning para confirm.
T: Sige. Kita tayo!
Y: Deal. See you!
# Di nagtugma yung oras
Y: Free ka this weekend? Tagal na nating di nagkita.
T: Ay sayang, out of town ako. Kasal ng pinsan ko.
Y: Uy nice, saan?
T: Sa Batangas. Babalik ako Sunday night.
Y: Enjoy! Next weekend kaya?
T: Next Saturday pwede ako.
Y: Uy pwede, 4?
T: Sige, saan?
Y: Sa dati nating café? Di ko sure kung same menu pa haha.
T: Haha sana andun pa yung ensaymada nila.
Y: Sana. Pag wala, hanap tayo ng iba sa malapit.
T: Game, alamin natin.
Y: Sige, ingat sa byahe. Text kita sa Friday para confirm.
T: Sige, salamat! Kita tayo next Saturday.

@sharelight
# May tinatanong tungkol sa achievement
T: Uy, nakapag-launch ka na pala?
Y: Oo, finally. Yung first version daming mali haha.
T: Haha normal yan. Ano pinakamahirap?
Y: Yung pag-explain kung para saan talaga. Nung pina-try namin, dun ko lang nakita yung mali.
T: Ah, so binago niyo after?
Y: Oo, inayos namin yung first screen. Mas klaro na ngayon.
T: Nice. Ganyan din dapat ginawa namin.
Y: Bakit, ano project niyo?
T: May internal tool kami, stuck pa sa requirements.
Y: Ah ano yung hirap doon, iba-iba ng gusto?
T: Oo, sobrang dami ng opinions. Paikot-ikot kami.
Y: Gets. Baka makatulong kung may pina-try kayo kahit maliit lang.
T: Uy, pwede nga yun. I-suggest ko next meeting.
Y: Kwento mo sakin minsan kung anong nangyari, baka may matutunan din ako.
T: Sige! Congrats ulit sa launch.
Y: Salamat! Good luck sa inyo.
# They share good news first
T: Nakuha ko yung promotion!
Y: Uy congrats! Tagal mo rin hinintay yan.
T: Oo, mga dalawang taon. Akala ko di na darating.
Y: Deserve mo talaga. Anong pinaka-excited ka?
T: Yung bagong team. Familiar na ako sa kanila.
Y: Ay solid, di ka na magsisimula from zero.
T: Oo, kaya hindi ako masyadong kabado.
Y: Ako nga, pag bagong team, isang linggo akong tahimik haha.
T: Haha ako rin dati. Buti na lang kilala ko na sila.
Y: Celebrate ba kayo tonight?
T: Dinner lang, kasama family.
Y: Nice. Enjoy! Kwento mo sakin pag naka-settle ka na.
T: Sige! Salamat ha.
Y: Congrats ulit!

@drop
# They laugh it off
Y: Lupit nung drop mo. Akala ko clear.
T: Tsamba lang.
Y: Pangatlong tsamba mo na ’yon ah.
T: Haha. Minsan lang yan sumasakto.
Y: Sumasakto lagi pag ako kalaban haha.
T: Haha baka nababasa ko lang galaw mo.
Y: Ay, halata ba? Lagi akong nasa likod.
T: Medyo. Pero mabilis ka bumawi.
Y: Salamat. Kailangan ko pa matutunan bumasa ng drop.
T: Practice lang yan. Sige, next game?
Y: Game. Ikaw na mag-serve.
T: Sige, tara.
# They offer a tip
Y: Yung drop mo kanina, late ko nakita.
T: Same swing lang dapat, kaya mahirap basahin.
Y: Kaya pala. Lagi akong umaatras agad.
T: Oo, napansin ko. Try mong mag-stay sa gitna muna.
Y: Hintayin ko muna yung shuttle bago gumalaw?
T: Oo, konting tantya lang. Wag agad tumalikod.
Y: Gets. Mahirap pala kontrolin yung reflex.
T: Haha oo, ganyan din ako dati.
Y: Try ko next warm-up.
T: Sige, sabay tayo mag-drill mamaya.
Y: Sige, paturo mamaya. Salamat!
T: Walang anuman. Laro na tayo.

@car
# They just bought it
Y: Ganda ng kulay nito. Iba sa araw.
T: Salamat! Kakakuha ko lang.
Y: Uy congrats. Ito talaga una mong gusto?
T: Oo, hinintay ko pa. Tatlong buwan sa waitlist.
Y: Ang tagal! Pero sulit naman tignan.
T: Oo, gusto ko talaga yung kulay na ’to.
Y: Buti naghintay ka. Bagay sa kotse.
T: Haha salamat. Ikaw, may sasakyan ka?
Y: Wala pa. Commute muna, Grab pag umuulan.
T: Okay lang yan, iwas traffic stress.
Y: Haha true. Sige, di na kita aabalahin.
T: Sige, salamat ulit!
Y: Enjoy sa bagong kotse. Ingat!
# It’s a wrap
Y: Ganda ng green. Stock ba ’yan?
T: Wrap, actually.
Y: Ay, akala ko factory. Ang linis nung gawa.
T: Salamat, bagong kabit lang.
Y: Matagal ba gawin yung ganyan?
T: Mga dalawang araw. Medyo busisi sa gilid.
Y: Kita nga, walang bula kahit sa pinto.
T: Oo, buti magaling yung shop.
Y: Nice. Mukhang alaga talaga.
T: Haha sinusubukan. Sige, una na ako.
Y: Sige, ingat sa uwi.
T: Salamat, ingat din.

@watch
# They like watches too
Y: Uy, ganda ng watch. Ang linis nung dial.
T: Salamat. Ito lagi kong gamit.
Y: Mas gusto mo rin pala yung simple?
T: Oo, nababasa agad. Ayoko ng maraming kalat.
Y: Gets. Ang daming dial na maganda pero kailangan ko pa titigan.
T: Haha oo, yung iba parang dashboard na.
Y: Ako, simple rin yung akin. Luma na nga lang.
T: Okay yun, may character na.
Y: Haha sana nga. Matagal mo na ba yan?
T: Mga limang taon. Napalitan na yung strap.
Y: Ganda pa rin. Ang tibay.
T: Oo, sulit. Sige, tuloy na ako.
Y: Sige, nice chatting. Ingat!
# It was a gift
Y: Uy, ganda nung relo mo.
T: Thanks. Regalo sa akin.
Y: Ay, bagay sa ’yo.
T: Salamat. Pang-araw-araw ko na nga.
Y: Nice. At least nagagamit talaga.
T: Oo, sayang kung nasa drawer lang.
Y: Totoo. Ako may regalo dati, natakot ako gamitin.
T: Haha baka masira?
Y: Oo, kaya nasa kahon pa rin hanggang ngayon.
T: Gamitin mo na yan!
Y: Haha sige, susubukan ko. Ingat!
T: Ingat din.

@scent
# They share the name
Y: Uy, bango ng pabango mo. Ano ’yan?
T: Salamat! [Name], konti lang spray ko.
Y: Sakto. Fresh siya, di matapang.
T: Oo, pang-araw-araw ko. Ayoko ng masakit sa ilong.
Y: Same. Lalo na sa elevator, nakakahiya pag sobra.
T: Haha totoo. Lalo na pag siksikan.
Y: Saan mo nabili?
T: Sa mall, may mas maliit silang bote.
Y: Ay buti, para ma-try muna.
T: Oo, mas mura rin.
Y: Nice, check ko minsan. Salamat sa tip!
T: Walang anuman!
# Quick passing compliment
Y: Ang bango ng perfume mo, by the way.
T: Ay, thank you!
Y: Sige, balik tayo dun sa menu. Na-try mo na yung chicken?
T: Oo, okay yun. Medyo maanghang lang.
Y: Ayos lang sa akin yung anghang.
T: Sige, solid yun. Yung rice nila unli pa.
Y: Ay sulit. Yun na lang order ko.
T: Same, para sabay na.
Y: Sige, yun na. Tawagin ko na yung waiter.
T: Sige, thanks!

@newlook
# Old friend
Y: Uy, parang di ka tumatanda ah. Ako, mali lang upo sumasakit likod.
T: Hahaha pareho tayo. Tuhod naman sa akin.
Y: Grabe, ilang taon na nga ba?
T: Mga pito? Simula nung graduation.
Y: Ang bilis. Good seeing you. Dito ka na ba ulit madalas?
T: Minsan pag weekends. Andito pa parents ko eh.
Y: Ah kaya. Ako dito na talaga, di umalis haha.
T: Haha may mga nagbago ba dito?
Y: Yung bakery sa kanto, sarado na.
T: Ay sayang! Yun pa naman tambayan natin.
Y: Oo nga. Pero may bagong café, okay din.
T: Uy sige, try natin minsan.
Y: Coffee tayo minsan pag nagkasabay. Message mo lang ako pag uuwi ka.
T: Sige, sabihan kita! Good seeing you rin.
Y: Ingat!
# Not that close
Y: Uy, you look great! Tagal nating di nagkita.
T: Thank you! Parang reunion pa last time.
Y: Oo nga. Dito ka na pala nagwo-work?
T: Nearby lang. Mga isang taon na.
Y: Ay nice. Malapit lang din ako dito.
T: Talaga? Baka magkita pa tayo ulit.
Y: Oo nga, maliit lang mundo haha.
T: Haha. Sige, may hinahabol akong meeting eh.
Y: Ay sige, di na kita aabalahin.
T: Sorry ha, nice seeing you.
Y: Good seeing you ulit. Ingat!
T: Ingat!

@fit
# You know them
Y: Lakas mo na ah. Consistent ka pa rin sa gym?
T: Salamat! Tatlong beses na lang a week.
Y: Ayos pa rin. Ako mas okay pag fixed days, kundi di natutuloy.
T: Same. Monday palaging fixed ko.
Y: Makes sense. Bago pa maubos energy sa week.
T: Oo, pag Friday kasi wala na akong gana haha.
Y: Haha relate. Ako tuwing Friday, sa bahay lang.
T: Ikaw, nagwo-workout ka pa?
Y: Walking muna ngayon. Pabalik pa lang ulit.
T: Okay yan, simula na yun.
Y: Sana nga. Baka sabay tayo minsan pag Monday.
T: Uy sige, sabihan mo lang ako.
Y: Sige, message kita. Ingat!
T: Ingat din!
# At the gym
Y: Solid nung last set mo.
T: Thanks, muntik na yung huli.
Y: Nakita ko, pinilit mo pa talaga.
T: Haha, last na ’yon. Ayoko na maglagay.
Y: Gets, mas okay nang safe.
T: Oo, ayoko ma-injure ulit.
Y: Ay, na-injure ka na dati?
T: Balikat, last year. Kaya dahan-dahan na ngayon.
Y: Smart move. Sige, ituloy mo na.
T: Salamat. Ikaw rin, good workout.
Y: Nice. Ingat sa uwi.
T: Ingat!

@outfit
# They want to talk style
Y: Ganda nung jacket mo. Ang ganda nung fit.
T: Ay salamat! Vintage, nakita ko lang sa ukay.
Y: Seryoso? Akala ko ikaw pa nagpa-fit.
T: Hindi, tsamba lang. Sakto agad sa akin.
Y: Swerte. Sa ’kin laging mahaba sleeves.
T: Haha pa-alter mo lang, mura lang yun.
Y: Talaga? Akala ko mahal magpa-alter.
T: Hindi, mga isang daan lang sa sleeves.
Y: Ay, try ko nga. May jacket akong di ko masuot dahil dun.
T: Go! Sayang naman kung nakatago lang.
Y: Saan ka ba madalas mag-ukay?
T: Sa may palengke, tuwing Sabado. Maraming bagong bagsak.
Y: Uy, sige, sisilipin ko minsan. Salamat sa tip!
T: Walang anuman. Good luck sa paghanap!
# They say thanks and move on
Y: Bagay sa ’yo yung kulay ng polo.
T: Thanks! Bago lang ’to.
Y: Ganda, fresh tignan.
T: Haha salamat. Ikaw din, ayos outfit mo.
Y: Salamat. Kaka-plantsa ko lang kanina haha.
T: Haha effort.
Y: Uy, nandito na pala yung host.
T: Oo, lapit tayo.
Y: Sige, tara na.
T: Tara. Bati muna tayo.

@magnetic
# Follow the story
Y: Tawang-tawa ako dun sa kwento mo. Natuloy kayo?
T: Oo pero nahuli yung driver.
Y: Siya rin yung may hawak ng tickets?
T: Oo, kaya walang mauna!
Y: Kaya pala walang nakaalis. Ang gulo haha.
T: Nag-picture na lang kami sa labas habang naghihintay.
Y: Haha at least may souvenir. Gaano katagal kayo naghintay?
T: Isang oras! Naka-shorts pa kami, ang lamig.
Y: Grabe. Sa amin naman dati, naiwan yung wallet sa jeep.
T: Ay hala! Nabalik ba?
Y: Oo, buti mabait yung driver. Tinext pa ako.
T: Uy swerte mo dun.
Y: Sobra. Sige, balik muna ako sa pagkain bago maubos.
T: Haha sige! Kwento ulit mamaya.
# Give credit without buttering them up
Y: Ang galing mo mag-intro kanina. Di na awkward lumapit sa group.
T: Ay, buti naman. Di ko rin sila lahat kilala.
Y: Di halata. Saan mo nakilala yung host?
T: Sa badminton.
Y: Ah nice, doon din kami unang nagkasabay.
T: Talaga? Anong araw ka naglalaro?
Y: Tuesday usually, after work.
T: Ay Thursday ako. Kaya di tayo nagkikita.
Y: Haha baka minsan magkasabay din.
T: Oo, sabihan mo ako pag lilipat ka ng araw.
Y: Sige. Kuha muna ako ng drinks, gusto mo?
T: Ayos lang ako, salamat. Kita tayo mamaya.
Y: Sige, mamaya ulit.

@receivegift
# They remembered
Y: Uy, naalala mo ’yon? Ito mismo yung hinahanap ko. Salamat!
T: Nakita ko lang nung Saturday.
Y: Buti naalala mo. Ako nga nakalimutan ko nang hanapin ulit.
T: Haha naalala ko kasi nagrereklamo ka sa grip mo.
Y: Haha oo, ang dulas na nung luma.
T: Kaya nga. Sakto may sale dun sa sports store.
Y: Grabe, ang thoughtful. Di ko inexpect.
T: Wala yun, maliit na bagay.
Y: Malaking tulong ’to sa akin. Seryoso.
T: Haha, gamitin mo pag laro.
Y: Oo, dadalhin ko next week. Ikaw una kong kalaban.
T: Haha sige, para makita ko kung gumana.
Y: Deal. Salamat ulit ha.
T: Walang anuman. Kita tayo next week!
# Surprise pasalubong
Y: Ay, may para sa ’kin pa? Thank you! Saan galing ’to?
T: Dun sa bakery sa amin.
Y: Ang sweet mo naman. Umuwi ka pala ng probinsya?
T: Oo, saglit lang nung weekend.
Y: Kumusta naman sa inyo?
T: Okay naman, nagpahinga lang. Kumain nang kumain haha.
Y: Haha deserve. Mukhang di ’to aabot sa bahay.
T: Haha. Try mo yung cheese one, yun ang pinaka-sikat.
Y: Sige, unahin ko yun. Share ko rin sa bahay.
T: Ayos. Sabihin mo kung nagustuhan mo.
Y: Oo, sasabihan kita bukas. Salamat ulit ha!
T: Walang anuman. Enjoy!

@givegift
# Just because
Y: Uy, sa ’yo ’to. Ito yung kape na sabi mong gusto mo, di ba?
T: Oo! Ba’t may regalo?
Y: Wala, napadaan lang. Naalala kita.
T: Grabe, naalala mo pa yun? Nabanggit ko lang yun nung isang linggo.
Y: Oo, yung matapang daw na galing Sagada.
T: Haha, yan nga! Buti di ako nag-order kahapon.
Y: O, sakto pala. Muntik na akong maunahan.
T: Thank you talaga. Ano mas okay dito, french press o drip?
Y: Sabi ng tindera, mas okay daw sa french press.
T: Ay, meron ako nun. Bukas ng umaga, ito agad iinumin ko.
Y: Kwento mo sa akin kung pasado ha.
T: Sige, ikaw unang makakaalam.
Y: Sige, balik na ako sa desk. Enjoy!
T: Thank you ulit, [name]!
# They didn’t bring one
Y: May nakita ako na bagay sa desk mo. Sa ’yo ’to.
T: Hala, wala akong dala para sa ’yo.
Y: Hoy, hindi exchange gift. Buksan mo na.
T: Ay cute! Maliit na cactus?
Y: Oo, yung hindi mo kailangan diligan araw-araw haha.
T: Buti naman, alam mo namang pinapatay ko lahat ng halaman.
Y: Kaya nga ito pinili ko. Isang beses lang a week daw.
T: Kaya ko yun siguro. Tabi ko sa monitor.
Y: Sakto, dun ko rin na-picture.
T: Thank you talaga. Nakakahiya pa rin pero thank you.
Y: Wala yun. Napangiti lang ako nung nakita ko.
T: Bawi ako next time ha.
Y: Di na kailangan. Basta buhayin mo lang siya haha.
T: Promise. Sige, salamat ulit!

@pasabuy
# One thing you can actually get
Y: Pupunta akong Japan. Dadaan akong pharmacy, may isang kailangan ka bang ipabili? Send mo pic at budget.
T: Uy, talaga? Yung eyedrops sana, up to ¥1,000.
Y: Yung blue na box ba na lagi mong gamit?
T: Oo yun! Send ko pic para sure.
Y: Sige, check ko kung makita ko. Wag ka muna magbayad.
T: Okay, wag ka nang lumayo kung wala.
Y: Oo, pag nadaanan lang. Isa lang ha, maliit lang maleta ko.
T: Haha gets, isa lang talaga. Kailan balik mo?
Y: Next Sunday. Abot ko sa ’yo Monday sa office.
T: Ayos. Bayaran kita pag nakuha mo na. GCash okay?
Y: GCash na lang, base tayo sa resibo.
T: Sige. Salamat talaga, ingat sa byahe!
Y: Thanks! Message kita pag nasa pharmacy na ako.
# A small favor lands better
Y: Dadaan ako sa shop mamaya. Pwede kong kunin yung reserved order mo kung ready na.
T: Ay oo, salamat! Cue mo lang order name.
Y: Send mo yung reference. If may pila na mahaba, next time na ha.
T: Oo okay lang. Send ko na ngayon.
Y: Got it. Bayad na ba yan o babayaran pa?
T: Bayad na, kukunin na lang talaga.
Y: Okay. Mga six ako dadaan, after work.
T: Sakto, sabi nila ready na after four.
Y: Sige. Iwan ko na lang sa guard ng condo n’yo pag-uwi ko?
T: Oo, sabihan ko si kuya guard.
Y: Sige, update kita pag nandun na.
T: Thank you talaga, laking tulong!

@hangout
# Group game night
Y: Guys, game night Friday? Seven sa amin. G kahit tatlo lang tayo.
T: G ako! Pero eight pa ako aalis sa office.
Y: Habol ka. Pag talo ako, wala akong masisisi kung wala ka.
T: Haha sige, dala ako chips.
Y: Ayos. Ano gusto n’yo laruin, Codenames o Exploding Kittens?
T: Codenames! Gusto ko ng revenge sa last time.
Y: Haha, yung natalo tayo dahil sa isang word?
T: Oo, hanggang ngayon masakit pa.
Y: Sige, Codenames muna. Ako na bahala sa pizza.
T: Nice. Sino pa sasama?
Y: Sabi ni [name] baka, confirm daw bukas.
T: Okay. Send mo ulit address, nawala ko yung pin.
Y: Sige, i-pin ko ulit dito sa GC.
T: Ayos, kita Friday!
Y: Kita! Wag kalimutan chips.
# One-on-one
Y: Uy, tagal na. Coffee Saturday mga three? Nandun din ako sa area.
T: Uy! Sayang, may lakad ako Saturday.
Y: Sige, okay lang. Gusto ko pa naman marinig yung kwento mo sa new work.
T: Haha, andami kong kwento dun. Second week ko pa lang.
Y: Kumusta naman so far? Hirap pa mag-adjust?
T: Okay naman, pero ang layo ng byahe.
Y: Ay, gets. Ako rin dati, dalawang sakay pa.
T: Ganun nga. Pero next Sunday kaya? Free ako buong hapon.
Y: Pwede. Same place, yung dati nating tambayan?
T: Oo, dun. Mga three ulit?
Y: Sige, three. Ako na mag-reserve ng table.
T: Ayos. Excited na ako mag-kwento.
Y: Ako rin, makikinig ako. Kita tayo next Sunday!
T: Kita! Ingat.

@barista
# Ask about the drink
Y: Yung sea salt latte, lasang kape pa ba o dessert na?
T: Medyo matamis po. Pero ramdam pa rin yung kape.
Y: Ah, sakto. Pwede pa-half sweet?
T: Pwede po. Hot or iced?
Y: Iced. Ang init sa labas eh.
T: Totoo po, kanina pa puro iced order namin.
Y: Haha, di pala ako nag-iisa.
T: Name po for the cup?
Y: [name] po.
T: Okay po, mga five minutes lang po.
Y: Sige, salamat!
T: Thank you po!
# You’re a regular
Y: Tinry ko yung reco mo last time. Okay nga iced.
T: Ay, talaga po? Yun din order ko.
Y: Same ulit today. Pero nakapag-decide na ako bago makarating sa counter this time.
T: Haha, regular na po.
Y: Haha, unti-unti. Next time try ko naman yung isa mong reco.
T: Yung hazelnut po, masarap din pag hot.
Y: Sige, yun next week. Ikaw sisisihin ko pag di ko nagustuhan.
T: Haha, sige po, risk ko na.
Y: Ayan, may pila na sa likod. Bayad na ako.
T: Okay po, ready in a bit.
Y: Salamat! Kita ulit.
T: Thank you po, ingat!

@guard
# A quick question
Y: Good evening, kuya. Humupa na ba ulan sa labas?
T: Mahina na po. Ambon na lang.
Y: Ayos. Kanina ang lakas, sabi sa GC baha daw sa kanto.
T: Medyo po, pero humupa na rin. Sa gilid po kayo dumaan.
Y: Sige, salamat sa tip. May dala naman akong payong.
T: Buti po. Kanina may mga nabasa talaga.
Y: Kawawa naman. Kayo po, hanggang anong oras duty?
T: Hanggang alas-diyes po.
Y: Ay, mahaba pa. Sige po, makakatawid na rin ako. Salamat.
T: Ingat po.
Y: Ingat din po, kuya.
# A familiar face
Y: Morning po. Dito pa rin po yung drop-off today?
T: Morning po. Sa next gate po muna, may delivery.
Y: Ay, okay. Buti sinabi n’yo.
T: Malaking truck po kasi, haharang.
Y: Gets. Hanggang kailan po yan?
T: Mga lunch po, tapos balik na dito.
Y: Okay, so mamayang hapon dito na ulit?
T: Opo, dito na po pwede by then.
Y: Noted. Lipat na ako. Thanks, kuya!
T: Sige po, ingat.
Y: Ingat din po!

@waiter
# Ask what they’d order
Y: Kung isa lang, sisig o chicken?
T: Sisig po, yun din order ko.
Y: Sariling order mo pala. Sige, sold.
T: Good choice po. Gusto n’yo po ba may itlog sa ibabaw?
Y: Oo, lagyan na. Maanghang ba?
T: Konti lang po. Pwede ko pong ipa-less spicy.
Y: Regular na lang. Kaya ko naman, siguro.
T: Haha, may tubig naman po.
Y: Haha, sige. Plus isang rice at iced tea.
T: Okay po. Sisig with egg, rice, iced tea.
Y: Yes, yun lang. Salamat!
T: Mga fifteen minutes po.
Y: Sige po, thank you.
# Acknowledge the tip after
Y: Tama ka sa sisig. Naubos agad.
T: Ay, buti nagustuhan n’yo.
Y: Oo, sakto yung anghang. Isang baso lang ng tubig, buhay pa ako.
T: Haha, mabuti po.
Y: Lagi ba ganun ka-crispy o swerte lang ako today?
T: Lagi po, iba talaga magluto si chef.
Y: Pakisabi kay chef, pasado.
T: Sige po, matutuwa yun.
Y: Yun ulit next time. Bill na lang po.
T: Sige po, saglit lang.
Y: Thank you sa reco ha.
T: Walang anuman po. Balik po kayo!

@massage
# Keep it light
Y: Ate, sakto yung pressure dito sa balikat.
T: Dito po pinakamasikip.
Y: Oo nga, dito ako unang sumusuko sa badminton.
T: Haha, ilang beses po kayo naglalaro?
Y: Twice a week. Pero mukhang balikat ko na ang talo.
T: Haha, dito muna tayo. Baka sa smash po yan.
Y: Yun nga siguro. Okay lang ba na ganyan katigas?
T: Normal po, lalambot din. Inhale lang po.
Y: Okay... ah, ayan, ramdam ko na.
T: Mag-stretch po kayo bago maglaro next time.
Y: Sige po, try ko. Lagi ko kasing nilalaktawan.
T: Kaya po sumisikip. Lipat na po tayo sa likod.
Y: Sige po, salamat.
# You want quiet
Y: Okay yung pressure. Pipikit lang ako ha.
T: Sige po. Sabihin n’yo lang kung masakit.
Y: Oo, salamat.
T: Okay po.
Y: Ate, medyo lighter dito sa leeg, please.
T: Ganito po?
Y: Yan, sakto. Thanks.
T: Lipat na po tayo sa likod. Dapa po kayo.
Y: Sige po.
T: Tapos na po. Dahan-dahan lang po sa pagbangon.
Y: Salamat, ate. Ang gaan ng pakiramdam.
T: Walang anuman po. Inom po kayo ng tubig.
Y: Sige po, thank you ulit.

@cleaner
# Be mindful of the floor
Y: Good morning po. Pwede dito dumaan o basa pa?
T: Basa pa po. Sa kabila muna po.
Y: Sige, ikot na lang ako. Salamat.
T: Pasensya na po, kakamop lang.
Y: Okay lang po. Mas okay na yun kaysa madulas ako.
T: Haha, totoo po. Kahapon may nadulas dito.
Y: Ay, buti na lang nagtanong ako.
T: Mga ten minutes po, tuyo na yan.
Y: Sige po, pagbalik ko dito na ako dadaan.
T: Okay po.
Y: Salamat po, ingat!
T: Kayo rin po.
# A familiar face
Y: Morning po! May kailangan bang ilipat dito?
T: Morning! Yung bag lang po sa tabi, lilinisin ko ilalim.
Y: Sige, kunin ko. Thanks sa heads-up.
T: Salamat din po.
Y: Maaga po kayo ngayon ah.
T: Oo po, may event daw mamaya sa floor.
Y: Ay, kaya pala. Busy na naman kayo.
T: Medyo po. Pero okay lang, sanay na.
Y: Sige po, di na ako makakaabala. Sa pantry muna ako.
T: Okay po, mabilis lang ’to.
Y: Salamat po. Ingat sa pagbuhat ha.
T: Salamat po!

@crew
# Meal choice
Y: Kung kayo pipili, chicken o beef?
T: Chicken po, okay yung sauce.
Y: Sige, chicken. Salamat sa tip.
T: Here you go po. Drinks po?
Y: Water na lang po, tsaka coffee mamaya kung pwede.
T: Sure po, balikan ko kayo after ng meal.
Y: Okay, salamat. Ano po yung sauce, teriyaki?
T: Parang adobo po na may konting tamis.
Y: Ay, panalo. Pinoy talaga.
T: Haha, enjoy po!
Y: Thank you.
# When leaving
Y: Thanks ulit sa pagtulong sa bag kanina.
T: No problem po. Ang bigat nga po nun.
Y: Haha, puro pasalubong. Sorry na.
T: Haha okay lang po, ganun talaga pauwi.
Y: Kayo po, last flight n’yo na today?
T: Isa pa po, babalik pa kami.
Y: Ay, mahaba pa pala. Galing.
T: Sanay na po. Welcome home po.
Y: Salamat. May pila na sa likod, ingat sa next flight!
T: Ingat din po. Bye po.
Y: Bye!

@broker
# First screening
Y: May actual tenant na interested o tinitingnan pa lang natin demand?
T: May nagtanong, wala pang viewing.
Y: Okay. Anong klaseng tenant, family o pang-office?
T: Young couple, next month daw lilipat.
Y: Gets. Magkano yung range ng comparable na talagang na-lease, hindi lang listing?
T: Sa building na yan, mga 25 to 28 thousand.
Y: Pakisend yung actual na na-lease, may date sana.
T: Sige, send ko yung dalawang example.
Y: Salamat. Ano pala commission mo, isang buwan?
T: Oo, one month, pag na-sign na yung lease.
Y: Okay, malinaw. Pag nakita ko yung comps, tsaka tayo mag-set ng viewing.
T: Sige. Bukas ng umaga ko i-send.
Y: Ayos. Balikan kita by Friday kung tuloy.
T: Okay, noted. Thanks!
Y: Thanks din.
# They pressure you to decide
Y: Salamat sa heads-up. Di ako magco-confirm today. Pa-send yung terms in writing.
T: Sir, baka makuha ng iba. Dalawa na nagtanong ngayong linggo.
Y: Gets, okay lang kung mauna sila. Babasahin ko muna.
T: Pwede naman kayo mag-reserve muna, refundable daw.
Y: Refundable nang buo o may kaltas?
T: Hmm, check ko pa sa owner.
Y: Sige, isama mo na rin yun sa written terms.
T: Pero mabilis talaga ’tong unit.
Y: Naiintindihan ko. Hindi pa rin ako magdedecide nang hindi nababasa.
T: Okay sir. Send ko mamayang gabi.
Y: Salamat. Pagkabasa ko, sasagot ako by Wednesday.
T: Sige, Wednesday. Sabihan ko kayo kung may ibang mag-reserve.
Y: Okay, fair. Thanks.
T: Thanks din po.

@quote
# They need a detail
Y: Sir, follow-up sa quote. Kaya ba before Thursday noon?
T: Kulang pa yung sukat ng isang wall.
Y: Alin dun, yung sa kitchen o sa sala?
T: Sa kitchen po, yung may bintana.
Y: Okay. Ipapasukat ko mamaya, send ko this afternoon.
T: Sige po. Isama n’yo na rin yung sukat ng bintana.
Y: Noted, width at height. Kaya na Thursday pag nakuha mo?
T: Yes, before noon.
Y: Kasama na ba sa quote yung labor at delivery?
T: Opo, itemized po.
Y: Perfect. So sukat galing sa akin today, quote galing sa ’yo Thursday before noon.
T: Tama po.
Y: Okay, thanks. Message kita pag na-send ko na.
T: Salamat po, sir.
# They can’t commit
Y: Need ko ng quote by Friday para makapag-compare. Kaya ba?
T: Next week na po earliest. Puno kami this week.
Y: Gets. Anong araw next week, sigurado?
T: Mga Tuesday po siguro, pero di ko pa ma-promise.
Y: Okay. Salamat sa straight answer.
T: Pasensya na po talaga.
Y: Okay lang. Kaso Friday talaga yung deadline ko.
T: Naiintindihan ko po.
Y: Kukuha muna ako ng ibang option. Balikan kita if open pa.
T: Sige po. Kung may lumuwag, sabihan ko kayo agad.
Y: Salamat. Kung kaya mo before Friday, message mo lang ako.
T: Sige po, noted.
Y: Thanks, ingat.

@batchmate
# Tama yung hula
Y: Uy, you look familiar. Same batch ba tayo sa [school]?
T: Oo! Section B ako.
Y: Ay kaya pala. Ako si [name], Section A.
T: Oo, naalala ko! Ikaw yung laging may dalang ukulele, di ba?
Y: Haha, nakakahiya, naalala mo pa yun.
T: Syempre! Anong ganap sa ’yo?
Y: Same line of work pa rin, sa IT. Ikaw?
T: Nurse na ako ngayon, sa ospital malapit dito.
Y: Uy, galing. Night shift ka ba?
T: Oo, kaya mukha akong zombie ngayon.
Y: Haha, hindi naman. Ako, nag-uukulele pa rin, pero sa bahay na lang.
T: Haha, buti naman. May GC pa ba kayo ng Section A?
Y: Meron, pero tahimik. Add kita, may reunion daw next year.
T: Sige! Ay, andyan na sundo ko.
Y: Sige, ingat! Kita tayo sa reunion.
T: Kita! Nice seeing you, [name].
# Mali pala
Y: You look familiar. Nagkasabay ba tayo sa [school]?
T: Hindi yata, ibang school ako.
Y: Ay, sorry. Kamukha mo pala kakilala ko. Ako si [name], by the way.
T: Haha okay lang. Hi, ako si [name].
Y: Nice meeting you. Pasensya na sa biglang tanong.
T: Wala yun, madalas din akong mapagkamalan.
Y: Talaga? Sino daw kamukha mo?
T: Pinsan daw ng kung sino. Ewan ko ba.
Y: Haha, baka may kambal ka sa kung saan.
T: Siguro! Ikaw, taga-dito ka rin?
Y: Oo, dito ako nagwo-work malapit. Ikaw?
T: Bumisita lang sa kapatid ko.
Y: Ah, nice. Sige, di na kita aabalahin. Enjoy sa visit!
T: Thanks! Nice meeting you rin.

@kamusta
# Batchmate asks
Y: Okay naman! Same work pa rin. Ikaw, ano na pinagkakaabalahan mo?
T: Nag-open na kami ng maliit na shop.
Y: Uy, natuloy pala yun. Sa same area?
T: Oo, malapit lang sa dati.
Y: Ano tinda n’yo ngayon, baked goods pa rin?
T: Oo, plus coffee na. Yung ube cheese pandesal ang bestseller.
Y: Grabe, gusto ko yan. Ako nga, nag-aaral mag-bake, puro sunog pa.
T: Haha, ganyan din ako nung una. Ano binebake mo?
Y: Banana bread. Medyo okay na yung pangatlong try.
T: Ayan, progress! Dalhin mo minsan, tikman ko.
Y: Haha, nakakakaba yan, pro ka na eh.
T: Hindi ah. Uy, kailangan ko na bumalik, may delivery.
Y: Sige sige. Daan ako sa shop pag nasa area.
T: Sige! Libre kita ng pandesal.
Y: Deal. Ingat!
# You don’t want to unpack it
Y: Medyo magulo lately pero kinakaya. Ikaw, kumusta?
T: Busy rin. Work ba yun?
Y: Mostly. Saka ko na kwento pag maayos na.
T: Gets, no pressure.
Y: Thanks. Ikaw, ano pinagkakabusyhan mo?
T: Nagre-renovate kami ng kusina. Puro alikabok bahay.
Y: Ay, hirap niyan. Matagal pa ba?
T: Mga two weeks pa daw. Sana totoo.
Y: Haha, sana nga. Pag tapos, bagong kusina na.
T: Oo, yun na lang iniisip ko.
Y: Sige, mauna na ako. Medyo pagod na rin.
T: Sige, pahinga ka. Coffee tayo sometime.
Y: G, message mo ako.
T: Sige, ingat ka ha.

@businesscheck
# Follow up on the shop
Y: Uy, natuloy ba yung branch na kinukwento mo dati?
T: Hindi pa, medyo alangan yung rent.
Y: Ah, nagbago ba yung rate o same offer pa rin?
T: Tumaas. Naghanap na lang kami sa iba.
Y: Makes sense. May nakita na kayong ibang lugar?
T: May isa sa may palengke, mas mura pero maliit.
Y: Ay, baka okay din, maraming dumadaan dun.
T: Yun din iniisip ko. Pero kailangan ng parking.
Y: Totoo. Yung kakilala ko nga, lumipat dahil walang parking.
T: Ayan, yan ang kinakatakot ko. Titingnan ko pa.
Y: Sige, good luck sa pagpili. Di na kita aabalahin.
T: Salamat sa pag-alala ha.
Y: Syempre. Balitaan mo ako kapag may nahanap.
T: Sige, ikaw unang sasabihan ko.
# You don’t want puro work
Y: Pag di ka nasa shop, ano ginagawa mo lately?
T: Haha, bihira yun. Pero nakakalaro ulit ng tennis.
Y: Ay nice. Once a week lang o napadalas?
T: Saturday lang, enough na.
Y: Oo nga. Basta may isang fixed day.
T: Oo, yun lang talaga pahinga ko. Ikaw, may ganun ka?
Y: Swimming tuwing Sunday morning. Pero minsan tinatamad.
T: Haha, normal yan. Basta bumalik ka lang.
Y: Saan ka naglalaro, sa village n’yo?
T: Oo, may court sa clubhouse. Pwede guests.
Y: Uy, matagal na akong di nakakahawak ng raketa.
T: Sama ka minsan! Easy lang kami.
Y: Sige, pag may libreng Saturday ako, sabihan kita.
T: G! Ay, sige, balik na ako sa shop.
Y: Sige, ingat. Enjoy sa tennis!

@whatdo
# They keep it light
Y: Auto parts. Family business namin. Ikaw?
T: Marketing ako, mostly retail.
Y: Ah retail din pala. Anong part, campaigns?
T: Oo, store promos. Yung mga sale sa mall, ganun.
Y: Ah, so kayo pala may gawa nung mga "50% off" na banner. Haha.
T: Haha guilty. Pati yung mga raffle.
Y: Nice. Kami naman puro piyesa at bodega, walang raffle.
T: Haha, mas tahimik siguro sa inyo.
Y: Medyo. Pero pag may naghahanap ng piyesa na urgent, gulo rin.
T: Gets. Same pag may sale na biglang hinabol.
Y: Baka kaya familiar ka sa area. Dito ba kayo madalas mag-promo?
T: Oo, sa mall diyan sa kanto. Andun ako weekends.
Y: Ay, sige. Pag napadaan ako, kakaway ako sa booth.
T: Haha sige, bibigyan kita ng flyer.
Y: Sige, kuha lang ako ng drinks. Nice meeting you, [name].
T: Nice meeting you rin! Kita tayo mamaya.
# They ask for more
Y: Distribution ng auto parts.
T: Anong klaseng parts?
Y: Mostly replacement. Yung usual hinahanap pag may kailangang ayusin agad.
T: Like brake pads, ganun?
Y: Oo, brake pads, filters, belts. Yung mabilis maubos.
T: So shops yung clients?
Y: Mostly, oo. Mga talyer sa Metro. Minsan fleet din ng delivery.
T: Ah interesting. Matagal na kayo diyan?
Y: Yung tatay ko nagsimula, mga twenty years na. Ako sa sales ngayon.
T: Wow, family business talaga.
Y: Oo, haha. Ikaw, anong line mo?
T: Logistics. Kaya pala na-curious ako sa fleet.
Y: Ay, baka may overlap pa tayo. Ano bang hawak mo sa logistics?
T: Routing ng trucks. Puro schedule at traffic.
Y: Haha mabigat yan sa EDSA. Sige, di na kita aabalahin, pero kwento mo ulit next time.
T: Sure! Usap tayo ulit.

@story
# Tell the short version
Y: Na-late ako sa badminton kasi nasa maling court ako. Naka-warm up pa ako doon.
T: Haha paano mo na-realize?
Y: Walang sumasagot sa GC ko pero katabi ko pala yung ibang group.
T: Haha, buti di ka nakalaro muna.
Y: Muntik na. Inabutan na ako ng raketa nung isa.
T: Hala, tapos?
Y: Sabi ko, "Teka, sino kayo?" Haha. Tapos lipat na ako.
T: Haha classic. Nangyari rin sa ’kin yan sa gym, maling class pala.
Y: Uy, anong class?
T: Zumba. Akala ko yoga. Ten minutes bago ko na-gets.
Y: Haha at least nakapag-cardio ka. Ikaw, anong court lagi n’yo?
T: Sa may Kapitolyo, tuwing Sunday.
Y: Ay malapit lang. Sige, babalik na ako sa tamang court ko. Haha.
T: Haha ingat, baka maligaw ka ulit. Kita tayo!
# They’re mid-story
Y: Nangyari rin sa ’kin yan. Pero teka, anong ginawa mo after?
T: Tinawagan ko yung guard.
Y: Ay, oo nga. Sumagot agad?
T: Mga third ring. Akala niya prank call ako.
Y: Haha. Tapos, nakapasok ka ba?
T: Oo, mali lang pala gate. Sa likod pala yung entrance ng members.
Y: Ay, yung sa may parking? Dun din ako naligaw dati.
T: Oo, yun! Walang sign kasi.
Y: Sana lagyan na nila. So naabutan mo pa yung event?
T: Oo, nagsisimula pa lang yung speaker.
Y: Nice, buti naabutan mo. Next time sabay na tayo pumasok, para dalawa tayong ligaw.
T: Haha deal.
Y: Sige, kuha muna ako ng kape. Kwento mo ulit mamaya yung event.
T: Sige, mamaya!

@strangerjoke
# They laugh
Y: Dito ba registration? Nakadalawang ikot na ako, baka warm-up pala ’to.
T: Haha oo, dito. Ako rin kanina.
Y: Buti na lang. Akala ko kasali na ako sa fun run.
T: Haha libre na yung cardio.
Y: First time mo rin?
T: Oo, sumama lang sa friend. Pero nasa loob na siya.
Y: Okay, may kasama na ako maligaw.
T: Haha sige. Ikaw, may kasama ka?
Y: Wala, solo. Nakita ko lang sa page nila.
T: Ah nice. Mukhang madami ring first timer.
Y: Buti naman. Uy, tayo na pala sa pila.
T: Ay oo. Sige, enjoy!
Y: Ikaw rin. Kita na lang sa loob.
# They just answer
Y: Ito ba pila? Baka nasa food line na naman ako.
T: Oo, ito po.
Y: Ah perfect. Salamat!
T: No problem.
Y: Mabilis ba usually?
T: Medyo. Mga ten minutes siguro.
Y: Okay, kaya naman.
T: Mm.
Y: Sige, dito na ako sa likod.
T: Sige po.

@callback
# Shared badminton joke
Y: Maaga ako ngayon. Please note it sa attendance.
T: Hala, may himala.
Y: Isang beses lang ’to. Wag kang masanay.
T: Haha, pa-picture nga, proof.
Y: Ilan na tayo?
T: Apat na. Late pa si [name], as usual.
Y: Ayan, may papalit na sa title ko.
T: Haha finally. Kumusta pala yung bagong raketa mo?
Y: Okay naman. Mas magaan, pero ako pa rin yung problema.
T: Haha, hindi raketa ang may sala.
Y: Exactly. Ikaw, nag-practice ka sa smash mo?
T: Konti. Makikita mo mamaya.
Y: Okay, kabado na ako. Warm-up?
T: Game. Tara.
# They’re not in a joking mood
Y: Pangatlong last game na natin ’to ah.
T: Actually kailangan ko nang umuwi.
Y: Ah go, gets. Okay ka lang?
T: Oo, pagod lang. Maaga pa ako bukas.
Y: Sige, pahinga ka. Ako na magbalik ng shuttle.
T: Thanks. Sorry, bitin.
Y: Wala yun. Good game!
T: Good game. Sige, next week.
Y: Next week. Ingat sa biyahe.
T: Salamat, ingat din.

@late
# They tell you what’s hard
Y: May five minutes ka? Three times this week dumating ka past eight, kaya walang tao sa opening. Ano nangyayari?
T: Nagbago yung unang sakay ko.
Y: Ah, anong nagbago?
T: Tinanggal yung jeep na dating dumadaan sa amin. Naglalakad pa ako papuntang terminal.
Y: Gets, mahirap yan. Gaano katagal yung dagdag?
T: Mga 20 minutes, depende sa pila.
Y: Okay. Kailangan pa rin may opening coverage tayo by eight. Anong oras realistic?
T: Kaya ko umalis 20 minutes earlier starting tomorrow.
Y: Sige. Kung may araw na talagang delayed, text mo ako before shift, para may sasalo.
T: Okay, sige. Sorry din, di ko agad sinabi.
Y: Salamat at sinabi mo ngayon. Check natin sa Friday kung gumana yung bagong oras.
T: Sige, Friday.
Y: Salamat. Balik na tayo sa floor.
# They dismiss it
Y: Kailangan ready na tayo by eight. Twice nung nakaraang linggo, naiwan sa iba yung opening.
T: Ten minutes lang naman yun.
Y: Gets na maikli. Pero sa ten minutes na yun, si [name] lang mag-isa sa counter at may pila na.
T: Eh wala namang nagreklamo.
Y: Wala pa. Pero hindi fair sa kanya, at kailangan talaga covered ang opening.
T: Okay. Traffic lang talaga minsan.
Y: Naiintindihan ko. Starting tomorrow, anong plan mo para covered?
T: Aagahan ko. Magte-text ako if delayed.
Y: Okay. Text mo ako at least 30 minutes bago mag-eight kung delayed, para makahanap ako ng papalit.
T: Sige.
Y: Check natin after a week, sa Monday. Kung okay na, tapos na usapan.
T: Sige, Monday.
Y: Salamat sa pakikinig.

@motivate
# A process is unclear
Y: Napansin ko hindi pa tapos yung inventory. Aling part yung nakaka-stuck?
T: Di ko sure saan ilalagay pag walang code.
Y: Ah, yung mga bagong dating? Ilan sila?
T: Mga tatlong klase. Nakatabi lang sa gilid.
Y: Okay, mabuti at tinabi mo. Tingnan natin ngayon.
T: Sige. Hinanap ko sa list pero wala talaga.
Y: Kasi di pa na-encode. May temporary code tayo para diyan, yung "NEW" plus date.
T: Ah, di ko alam yun.
Y: Kulang yun sa training ko, sorry. Gawin natin yung first item together.
T: Okay, para may sample.
Y: After nun, kaya mo bang tapusin shelf A by three?
T: Oo, kaya yan.
Y: Sige. Pag may ibang item na walang code, tawagin mo lang ako.
T: Sige, salamat.
# Too many priorities
Y: Dalawa yung naiwan kahapon. May ibang urgent ba akong binigay?
T: Napunta ako sa loading buong umaga.
Y: Ah, sino nag-assign?
T: Si [name], kulang daw sila ng tao.
Y: Gets, di mo kasalanan yun. Kakausapin ko siya para di magsabay.
T: Thanks. Di ko kasi alam alin uunahin.
Y: Ngayon, unahin mo yung reports today. Iba muna sa loading.
T: Okay. Paano pag hinanap ulit ako?
Y: Sabihin mo sa ’kin sila pumunta. Ako bahala.
T: Sige.
Y: Anong realistic na oras para sa reports?
T: Two, siguro.
Y: Good. Check in tayo ng two.
T: Sige, two.

@conflictstaff
# May tampo tungkol sa schedule
Y: Parang may issue after nagbago yung schedule. Anong part yung di namin napag-usapan?
T: Nalaman ko sa iba. May lakad na ako nun.
Y: Ah, sa GC mo lang nalaman?
T: Oo. Nakakahiya, ako lang pala di alam.
Y: Tama ka, dapat sinabi ko sa ’yo diretso. Sorry doon.
T: Okay lang. Na-frustrate lang ako.
Y: Gets. Anong araw yung lakad mo?
T: Saturday. Matagal ko nang naka-plan.
Y: Check natin kung may swap. Pwede ka bang mag-cover ibang araw?
T: Pwede next day ako mag-cover.
Y: Sige, Sunday. Tanungin ko yung naka-Sunday kung okay sa kanya, then confirm ko sa ’yo bukas.
T: Okay, salamat.
Y: Next time, kakausapin muna kita bago ko i-post sa GC.
T: Appreciate ko yun.
# They’re snapping at coworkers
Y: Kanina tinaasan mo ng boses si [name] sa counter. Ano nangyari?
T: Paulit-ulit mali yung handoff.
Y: Anong mali, specifically?
T: Walang notes kung sinong customer naghihintay. Ako sumasalo ng reklamo.
Y: Gets, nakaka-stress yan. Aayusin natin yung handoff.
T: Sana nga. Pangatlong beses na this week.
Y: Pero di okay yung sigawan, lalo na sa harap ng customer.
T: Oo, alam ko. Nadala lang.
Y: Next time, sabihin mo sa ’kin kung di maayos. Usap tayo, without shouting.
T: Sige. Gusto ko lang malinaw sino sasalo.
Y: Fair. Bago next shift, gawa tayo ng simpleng handoff checklist, kasama si [name].
T: Okay. Kakausapin ko rin siya, mag-sorry ako.
Y: Salamat. Bukas, 7:45, usap tayo tatlo.
T: Sige, andun ako.

@contractor
# They agree to revisit
Y: Sir, sumasabit yung pinto at may gap sa ilalim. Ito yung photos. Kailan n’yo puwedeng balikan?
T: Ah, patingin. Sa kwarto ba ’to?
Y: Opo, yung master bedroom. Kailangan pang itulak para sumara.
T: Baka bumigat sa hinge o kulang sa planing.
Y: Yung gap naman, halos isang daliri. Pumapasok yung lamok.
T: Sige, aayusin namin. Pwede Thursday.
Y: Thursday okay. Mga anong oras, at sino pupunta?
T: Ten, ako na mismo.
Y: Okay po. Kasama na ba sa original na bayad ’to?
T: Oo, sagot namin, part ng warranty.
Y: Salamat po. Sabay natin i-check bago kayo umalis.
T: Sige, walang problema.
Y: Text ko kayo Wednesday para confirm.
T: Sige po, kita tayo Thursday.
# They say it’s normal
Y: Pwede nating tingnan sabay? Sumasabit siya every time, hindi lang sa itsura.
T: Normal lang konti habang bago.
Y: Gets na may adjustment pag bago. Gaano katagal usually bago mag-settle?
T: Mga isang buwan, minsan.
Y: Two months na po since na-install. Tsaka hindi siya nagsasara nang maayos, kailangan pang itulak.
T: Baka sa humidity lang.
Y: Pwede. Pero ito yung photos ng gap, pareho pa rin since week one.
T: Hmm. Di ko pa kasi nakikita personally.
Y: Kaya nga po, tingnan natin sabay. Pwede ba Thursday, para ma-test at mag-agree sa gagawin?
T: Sige, tignan namin.
Y: Salamat. Kung kailangan ng re-hang o planing, sagot po ba ng warranty?
T: Kung installation issue, oo.
Y: Okay. Pa-confirm Thursday by text, with oras.
T: Sige, text ko kayo bukas.

@customer
# Stock was the pain point
Y: Last time na kinailangan n’yo ng piyesa, saan kayo naipit?
T: Walang stock, two weeks bago dumating.
Y: Anong piyesa yun?
T: Clutch kit ng isang delivery truck.
Y: Gaano katagal natengga yung unit?
T: Halos buong two weeks. Isang truck na di kumikita.
Y: Ouch. Paano n’yo na-handle yung deliveries habang wala?
T: Nagrenta kami ng isa. Dagdag gastos pa.
Y: Gets. Gaano kadalas mangyari yung ganun?
T: Mga dalawa, tatlong beses sa isang taon.
Y: So availability muna, bago brand. Tama?
T: Oo, basta swak at mabilis.
Y: Noted. Di muna ako mag-o-offer ngayon. Pwede ko bang i-send yung list ng usually naka-stock namin para sa trucks n’yo?
T: Sige, send mo.
Y: Thursday ko i-send. Salamat sa oras.
T: Sige, salamat din.
# Price is the concern
Y: Paano kayo pumipili ng supplier ngayon?
T: Price muna, tapos warranty.
Y: Makes sense. May nangyari ba dati sa mura kaya importante yung warranty?
T: Oo, walang sumagot nung nasira.
Y: Ano yung nasira?
T: Alternator. Three weeks pa lang, patay na.
Y: Tapos di na sila ma-contact?
T: Seen lang sa messages. Bumili na lang kami ulit sa iba.
Y: Sayang. So gusto n’yo yung warranty na may sumasagot talaga.
T: Oo. Okay lang konting mahal kung may kausap.
Y: Gets. Kung gusto n’yo, ipakita ko lang paano hinahandle yung returns namin. Walang pitch.
T: Sige, yun muna.
Y: One page lang. I-email ko bukas, tapos tawag ako next week kung may tanong.
T: Okay, salamat.

@loan
# You want to keep it simple
Y: Di ako makakapagpautang, sorry.
T: Kahit kalahati lang?
Y: Hindi rin. Ayokong mangako sa amount na di ko kayang ilabas.
T: Ah, kahit next week pa?
Y: Hindi pa rin. Mas okay na diretso ako sa ’yo.
T: Hmm. Okay, gets.
Y: Salamat sa pag-intindi.
T: Wala yun. Hahanap na lang ako ng iba.
Y: Sige. Sana maayos mo agad.
T: Salamat. Sige.
# It’s someone close
Y: Alam kong urgent sa ’yo, pero hindi ako makakapagpautang.
T: Wala na ba talagang way?
Y: Wala sa loan. Pero gusto kitang tulungan sa ibang paraan.
T: Gaya ng ano?
Y: Kung okay lang sa ’yo, ano yung kailangan bayaran? Para alam natin saan magsisimula.
T: Yung tuition ni bunso, due sa Friday.
Y: Ah. Nagtanong ka na ba sa school kung may installment?
T: Hindi pa. Nahihiya ako.
Y: Gets. Pwede kitang samahan tumawag, or tulungan kita i-draft yung message.
T: Talaga? Sige, mas okay yun.
Y: Oo. Pero yung pera, hindi talaga kaya. Ayokong umasa ka doon.
T: Okay, naiintindihan ko. Salamat.
Y: Tawag tayo mamaya, mga eight, ayusin natin yung message.
T: Sige, eight. Salamat talaga.

@favors
# Limit the favor
Y: Kaya kong i-send yung contact. Hindi ko kayang ako pa mag-follow up at mag-asikaso.
T: Ikaw na, mas kilala ka niya.
Y: Gets bakit mas madali kung ako. Pero contact lang talaga kaya ko.
T: Kahit i-message mo lang siya na tatawag ako?
Y: Hindi na. Pwede mong sabihin na ako nag-refer sa ’yo, okay lang yun.
T: Hmm, okay. Ano sasabihin ko?
Y: Diretso lang: sino ka, ano kailangan mo, kailan mo kailangan.
T: Sige. Baka di niya ako pansinin.
Y: Responsive yun, lalo pag malinaw yung tanong.
T: Okay. Send mo na lang.
Y: Sure. Send ko mamayang lunch.
T: Sige, thanks.
Y: Good luck sa project.
# You want to stop entirely
Y: Di na ako available para gawin ’to every week.
T: Sandali lang naman, ginagawa mo na dati.
Y: Oo, natulungan kita dati. Ngayon hindi na kaya.
T: Bakit, may nagbago ba?
Y: Mas marami na akong hawak sa weekends. Wala na talagang oras.
T: Eh paano na yung pag-deliver ng mga order?
Y: Kailangan mo na ng ibang arrangement. Baka Lalamove, or may kakilala kang pwede bayaran.
T: Mahal yung Lalamove eh.
Y: Gets. Pwede mong pagsabayin yung orders, isang biyahe lang a week.
T: Hmm, pwede nga yun.
Y: May rider din na ginagamit yung pinsan ko. Send ko sa ’yo yung number.
T: Okay, hahanap na lang ako.
Y: Salamat sa pag-intindi.
T: Sige. Salamat din sa mga dati.

@newtable
# They want in
Y: First time? May slot next round kung gusto mo.
T: Di ko pa alam yung rules.
Y: Okay lang, sample turn lang muna. Pwede rin manood ng isang round.
T: Mahirap ba?
Y: Hindi naman. Trading tapos build lang. Gets mo na by turn three.
T: Haha sige, try ko.
Y: G, upo ka dito para kita mo board.
T: Thanks. Sumama lang ako, first time ko sa ganito.
Y: Nice! Sino nag-invite sa ’yo?
T: Si [name], officemate ko. Late daw siya.
Y: Ah, sakto, may time ka mag-practice bago siya dumating.
T: Haha sana mas magaling na ako sa kanya.
Y: Okay, simula na. Tanong ka lang anytime, walang judgment.
T: Sige, salamat!
# They’d rather watch
Y: May seat dito if gusto mo sumali.
T: Manonood muna ako.
Y: Sige, walang exam after.
T: Haha, thanks.
Y: Kung gusto mo, upo ka dito sa tabi, kita mo cards ko.
T: Sige, okay lang ba?
Y: Oo naman. Wag mo lang sabihin sa kanila kung ano hawak ko.
T: Haha promise.
Y: Pag may tanong ka, bulong lang.
T: Sige.
Y: Tapos na round. Sabihan mo kami if gusto mo sa next.
T: Baka next week na. Pero enjoy ako manood.
Y: Sige, walang pressure. Andito kami every Friday.
T: Noted, salamat!

@oldbalance
# They say they paid
Y: Hi, checking invoice [number]. Wala pang matched payment sa record namin. May reference po ba kayo?
T: Nag-transfer kami last Tuesday.
Y: Thanks po. Saang account po pinadala?
T: Yung BDO na nasa invoice.
Y: Okay. Minsan may delay sa matching pag walang invoice number sa notes.
T: Ay, baka di nalagay ng finance namin.
Y: Possible po. Pa-send nung reference or screenshot ng transfer para ma-match ko.
T: Sige, forward ko ngayong hapon.
Y: Salamat. Pag na-match, magse-send ako ng official receipt.
T: Okay. Pag wala pa rin?
Y: Sabay po natin i-check sa bank. Update ko kayo by tomorrow.
T: Sige, thanks.
Y: Salamat po, ingat.
# They need time
Y: Hi, checking invoice [number] due last week. Anong date po namin puwedeng i-expect yung update?
T: Friday pa kami makakapag-confirm.
Y: Okay po. May issue ba sa invoice, or approval lang?
T: Approval lang. Wala pa yung boss namin this week.
Y: Gets po. Sa Friday, kayo po ba yung kokontakin ko?
T: Oo, ako. Ako mag-update.
Y: Sige. Friday check tayo, no need mag-resend ng invoice kung meron pa kayo.
T: Meron pa. Thanks.
Y: Kung may kailangang document para sa approval, sabihin n’yo lang.
T: Okay, sasabihan kita.
Y: Salamat po. Friday afternoon ako mag-follow up.
T: Sige, noted.
`;
(()=>{let id=null,run=null;const out={};
for(const raw of convoText.split('\n')){const line=raw.trim();if(!line)continue;
 if(line[0]==='@'){id=line.slice(1).trim();out[id]=[];run=null;}
 else if(line[0]==='#'&&id){run=[line.slice(1).trim(),[]];out[id].push(run);}
 else{const m=/^([YT]):\s*(.*)$/.exec(line);if(m&&run)run[1].push([m[1]==='Y'?'You':'Them',m[2]]);}}
for(const [k,v] of Object.entries(out))if(v.length&&v.every(r=>r[1].length))window.dialogues[k]=v;
})();
