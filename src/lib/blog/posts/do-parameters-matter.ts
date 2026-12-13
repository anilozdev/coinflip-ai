import type { BlogPost } from '../types';

const post: BlogPost = {
	slug: 'do-parameters-matter',
	date: '2026-12-08',
	tags: ['essay', 'scaling', 'ai'],
	en: {
		title: 'Do parameters matter? What 1 to 27,044 parameters taught us',
		desc: 'From 1 to 27,044 parameters: what five tiny browser models honestly taught us about ceilings, bottlenecks, skills — and why count is only a budget.',
		body: [
			{ p: 'This site spans four orders of magnitude, from a one-parameter coin flipper to a 27,044-parameter cat tracker. Lining them up invites the familiar scaling question: does more capacity simply mean more intelligence? These five experiments suggest a sharper answer — parameter count is a budget, not a virtue. What decides success is the information available to the model, the match between task and architecture, and whether the measurement is honest enough to tell.' },
			{ h: 'When the ceiling is the task, not the model' },
			{ p: 'CoinFlip-1P has exactly one parameter and saturates its task at exactly 50% — not underfitting, but the information-theoretic ceiling, since a fair coin carries no information about its next outcome. DiceRoll-6P, with six parameters, makes the same point: the optimum is exactly uniform, because a fair die offers no predictive signal either. Extra neurons would buy only more elaborate ways to be wrong.' },
			{ list: [
				'CoinFlip-1P: 1 parameter, 50% accuracy — the ceiling, not a failure.',
				'DiceRoll-6P: 6 parameters, optimum is exactly uniform random play.',
				'In both cases the task offers no exploitable signal, so capacity has nothing to buy.'
			] },
			{ p: 'These are calibration points, not party tricks. If a benchmark is saturated by a one-weight sigmoid, it was measuring noise, not reasoning — and no parameter count fixes a task with no signal to learn.' },
			{ h: 'When capacity is not the bottleneck: Okey-257' },
			{ p: 'Okey-257 looks like a scaling problem — 257 parameters ranking discards in a combinatorial game — but an exact solver does the combinatorial search and the network only ranks discards. Against greedy bots the engine wins about 24% of games, versus a 25% baseline among four players: roughly greedy level. The bottleneck is not weight count but the 14-feature representation; a wider network would see the same sparse summary.' },
			{ h: 'When capacity does buy skill: Tavla-1.6K' },
			{ p: 'Backgammon is the counterexample that keeps this essay honest. Tavla-1.6K has only 1,601 parameters, yet it beats a heuristic opponent 75% of the time. Here capacity genuinely helped — but only because it was paired with self-play training data, a representation that exposes the relevant board structure, and an evaluation that kept the heuristic honest. The lesson is not that 1,601 parameters are magic. It is that parameters buy skill when there is signal to spend them on, and data good enough to teach them where the signal lives.' },
			{ h: 'When match matters more than size: Kedi-27K' },
			{ p: 'Kedi-27K, with 27,044 parameters, is the largest model here — and the clearest proof that size alone explains nothing. Inside its own scene and camera setup it reaches 100% in-distribution: it tracks visible motion reliably. Move it outside that scene, change the camera, or speed up the motion at turbo rates, and it collapses. That pattern is exactly what the architecture predicts. The task — tracking visible motion — matches the architecture — a belief transition over what the camera has shown — very well. The moment the match breaks, the parameters do not rescue it. A model ten times larger in the same mismatched setting would still be mismatched.' },
			{ list: [
				'Information available: no signal in coin or dice, however many weights you add.',
				'Task–architecture match: cat tracking works where belief transition fits visible motion.',
				'Honest measurement: held-out seeds never trained on, plus blank and mirror ablations.',
				'Representation limits: okey ranking stalls at greedy level on 14 features.'
			] },
			{ h: 'A budget, not a virtue' },
			{ p: 'Scaling laws are real for open-ended prediction, where more data and more parameters meet a task with effectively unlimited signal. Most toy benchmarks are not like that. They saturate for boring reasons — no signal, a mismatched architecture, a bottlenecked representation, or a scene memorized instead of a skill learned — and none of those reasons are cured by a bigger weight matrix. The discipline that actually transfers is measuring honestly: evaluate on seeds the model never trained on, run blank and mirror ablations that should hurt if the model truly uses the input, and report the ceiling alongside the score.' },
			{ quote: 'Parameter count is a budget, not a virtue. Spend it where there is signal — or the ceiling stays where it was.' },
			{ p: 'So do parameters matter? Yes — the way budgets matter. A model with too little capacity for a learnable task will underfit, as the tavla case shows. But once capacity stops being the constraint, the questions that matter are harder and more interesting: what information does the model actually receive, does its structure match the task, and would we notice if it were cheating? Five tiny models, from 1 to 27,044 parameters, all point to the same conclusion: count the parameters if you like, but judge the information, the match, and the measurement first.' }
		]
	},
	tr: {
		title: 'Parametre sayısı önemli mi? 1’den 27.044’e parametrelerin öğrettikleri',
		desc: '1’den 27.044 parametreye: beş küçük modelin bize tavanlar, darboğazlar ve beceri hakkında dürüstçe öğrettikleri — boyut neden yalnızca bir bütçedir?',
		body: [
			{ p: 'Bu site artık dört büyüklük sırasını kapsıyor: bir uçta tek parametreli yazı-tura modeli, öbür uçta 27.044 parametreli bir kedi takipçisi. Bunları yan yana dizip tanıdık ölçek sormak cazip geliyor — daha fazla kapasite ne kadar basit bir şekilde daha fazla zekâ mı demek? Bu beş küçük deneyin dürüst cevabı daha ilginç: parametre sayısı bir erdem değil, bir bütçedir. Başarıyı belirleyen şey modelin erişebildiği bilgidir, görevin yapısıyla mimarinin uyumudur ve ölçümün farkı söyleyebilecek kadar dürüst olup olmamasıdır.' },
			{ h: 'Tavan görevdeyse, modelde değil' },
			{ p: 'CoinFlip-1P tam olarak bir parametreye sahiptir ve görevini tam olarak %50’de doyurur. Bu eksik öğrenme değildir. Adil bir para bir sonraki sonucu hakkında hiç bilgi taşımaz; dolayısıyla %50 bilgi kuramsal tavandır ve mümkün olan en küçük modelle kusursuzca ulaşılır. Altı parametreli DiceRoll-6P aynı hikâyeyi anlatır: en iyi politika tam olarak tekdüzedir, çünkü adil bir zar da tahmin bakımından saf gürültüdür. Bu modellerden herhangi birine sinir hücresi eklemek beceri kazandırmaz; yanılmanın daha ayrıntılı yollarını kazandırır.' },
			{ list: [
				'CoinFlip-1P: 1 parametre, %50 doğruluk — bir başarısızlık değil, tavanın kendisi.',
				'DiceRoll-6P: 6 parametre, optimum tam olarak tekdüze rastgele oyundur.',
				'Her iki durumda da görev sömürülebilir bir sinyal sunmaz; kapasitenin satın alacağı bir şey yoktur.'
			] },
			{ p: 'Bunlar parti numaraları değildir. Bunlar kalibrasyon noktalarıdır. Ölçümünüz tek ağırlıklı bir sigmoidle doyuyorsa ölçüm zekâyı değil gürültüyü ölçüyor demektir — ve ne kadar kahramanca olursa olsun hiçbir parametre sayısı, öğrenilecek sinyal içermeyen bir görevi düzeltemez.' },
			{ h: 'Kapasite darboğaz değilse: Okey-257' },
			{ p: 'Okey-257 ilk bakışta bir ölçek sorunu gibi görünür: birleşimsel bir taş oyununda atılanları sıralamaya çalışan 257 parametre. Uygulamada ağır iş başka yerde yapılır. Birleşimsel aramayı tam bir çözücü üstlenir ve ağ yalnızca aday atılanları sıralar. Açgözlü botlara karşı birleşik motor, dört oyuncu arasında %25’lik bir kazanma tabanına karşılık oyunların yaklaşık %24’ünü kazanır. Bu kabaca açgözlü düzeyidir. Darboğaz ağırlık sayısı değildir; ağın görmesine izin verilen 14 öznitelikli temsildir. Daha geniş bir ağ, zengin birleşimsel duruma dair aynı seyrek özeti görmeye devam ederdi.' },
			{ h: 'Kapasite beceri satın aldığında: Tavla-1.6K' },
			{ p: 'Tavla, bu yazıyı dürüst tutan karşı örnektir. Tavla-1.6K yalnızca 1.601 parametreye sahiptir, yine de sezgisel bir rakibi zamanın %75’inde yener. Burada kapasite gerçekten yardımcı olmuştur — ama yalnızca kendi kendine oyun verisiyle, ilgili tahta yapısını açığa çıkaran bir temsille ve sezgisel rakibi dürüst tutan bir değerlendirmeyle eşleştirildiğinde. Ders, 1.601 parametrenin sihirli olduğu değildir. Ders, parametrelerin harcanacak sinyal olduğunda ve sinyali onlara öğretecek kadar iyi veri bulunduğunda beceri satın aldığıdır.' },
			{ h: 'Uyum boyuttan önemliyse: Kedi-27K' },
			{ p: 'Buradaki en büyük model 27.044 parametreli Kedi-27K’dır — ve boyutun tek başına hiçbir şeyi açıklamadığının en açık kanıtıdır. Kendi sahnesi ve kamera kurulumu içinde dağılım içi %100’e ulaşır: görünür hareketi güvenilir biçimde takip eder. Onu o sahnenin dışına çıkarın, kamerayı değiştirin ya da hareketi turbo hızlarda hızlandırın; çöker. Bu desen mimarinin öngürdüğü şeyin tam karşılığıdır. Görev — görünür hareketi takip etmek — mimariyle — kameranın gösterdiği şeye dair bir inanç geçişiyle — çok iyi uyuşur. Uyum bozulduğu anda parametreler onu kurtarmaz. Aynı uyumsuz ortamda on kat büyük bir model hâlâ uyumsuz olurdu.' },
			{ list: [
				'Erişilebilir bilgi: yazı-tura ve zarda sinyal yoktur, kaç ağırlık eklerseniz ekleyin.',
				'Görev–mimari uyumu: kedi takibi, inanç geçişinin görünür hareketle uyuştuğu yerde çalışır.',
				'Dürüst ölçüm: üzerinde hiç eğitilmemiş tutulan tohumlar ve boş/ayna ablasyonları.',
				'Temsil sınırları: okey sıralaması 14 öznitelikte açgözlü düzeyde takılır.'
			] },
			{ h: 'Bir erdem değil, bir bütçe' },
			{ p: 'Ölçek yasaları açık uçlu tahmin için gerçektir; orada daha fazla veri ve daha fazla parametre, fiilen sınırsız sinyali olan bir görevle buluşur. Çoğu oyuncak ölçüm böyle değildir. Sinyal olmamasından, uyumsuz bir mimariden, darboğazlı bir temsilden ya da öğrenilmiş bir beceri yerine ezberlenmiş bir sahneden — hepsi sıkıcı nedenlerle doyarlar — ve bu nedenlerin hiçbiri daha büyük bir ağırlık matrisiyle düzelmez. Aslında aktarılan disiplin dürüst ölçmektir: modelin hiç eğitilmediği tohumlarda değerlendirin, model girdiyi gerçekten kullanıyorsa zarar vermesi gereken boş ve ayna ablasyonları koşun, tavanı puanla birlikte bildirin.' },
			{ quote: 'Parametre sayısı bir erdem değil, bir bütçedir. Onu sinyalin olduğu yere harcayın — yoksa tavan olduğu yerde kalır.' },
			{ p: 'Peki parametre sayısı önemli mi? Evet — bütçelerin önemli olduğu gibi. Öğrenilebilir bir görev için kapasitesi çok az bir model eksik öğrenir; tavla örneği bunu gösterir. Ama kapasite kısıt olmaktan çıktığında önemli sorular daha zor ve daha ilginçtir: model aslında hangi bilgiyi alır, yapısı görevle uyuşuyor mu ve hile yapsa fark eder miydik? 1’den 27.044’e, beş küçük modelin tamamı aynı sonuca işaret eder: isterseniz parametreleri sayın, ama önce bilgiyi, uyumu ve ölçümü yargılayın.' }
		]
	}
};

export default post;
