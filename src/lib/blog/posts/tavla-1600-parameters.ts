import type { BlogPost } from '../types';

const post: BlogPost = {
	slug: 'tavla-1600-parameters',
	date: '2026-11-10',
	tags: ['ai', 'backgammon', 'reinforcement-learning'],
	game: 'tavla',
	en: {
		title: '1,601 parameters learned backgammon by playing itself 382k times',
		desc: 'Tavla-1.6K has 1,601 parameters and learned backgammon from 381,954 self-play games. How TD learning works, and where it still loses 25% of the time.',
		body: [
			{ p: 'The coin and dice models on this site are honesty checks: tasks where the correct answer is to learn nothing beyond the base rate. Tavla-1.6K is the opposite test. Backgammon is a real game with real pattern in it, and the question is how little machinery you need to play it well. The answer is surprisingly small: a TD-Gammon-style network with 1,601 parameters, a 6.6 KB ONNX file, trained entirely by playing itself. This post explains how it was built, trained, and where it still loses.' },
			{ h: 'Tesauro’s architecture, at pocket size' },
			{ p: 'The network follows Tesauro’s original TD-Gammon design. The board is encoded as 198 inputs, a compact numerical description of the position, and those inputs feed eight sigmoid hidden units. A single sigmoid output unit then reads the hidden layer and reports one number: the estimated probability that the player to move eventually wins the game. That is the whole network — 198 inputs, 8 hidden units, 1 output, and 1,601 learned parameters in between. The exported ONNX file is 6.6 KB. There is no search tree inside the model, no database of openings, and no memory beyond those parameters.' },
			{ h: 'Trained by playing itself 381,954 times' },
			{ p: 'Training used temporal-difference learning, TD(λ=0.7), in pure numpy (train/td.py). The idea is simple: the network predicts a win probability for a position, then, as the game unfolds, that prediction is nudged toward what later positions and the final result suggest it should have been. Over thousands of games those small corrections compound into a judgement of position quality. Eight configurations ran in parallel on CPU for 95 minutes, and the shipped model, the winner of that process, played 381,954 self-play games along the way. No human games, no grandmaster moves — just the network, a dice cup, and its own mistakes.' },
			{ h: 'Rules are code; only the judgement is learned' },
			{ list: [
				'Legal move generation is exact rules code, written by hand and not learned at all.',
				'The network scores every legal play in a single ONNX session.run call and the game takes the best-scoring move.',
				'If ONNX Runtime Web is unavailable, a TypeScript fallback runs the identical weights with the identical math.'
			] },
			{ p: 'That division of labour is the honest way to read the model. Everything about what is allowed — which moves are legal, how a turn proceeds — is code a person wrote and can inspect. The network contributes only evaluation: given a position, how good does it look for the player to move? Learning is confined to the part of backgammon that is hard to write by hand, while everything checkable stays checkable.' },
			{ h: 'Held-out results, without cherry-picking' },
			{ p: 'A self-play score is easy to inflate, so the shipped model was evaluated on held-out games: 5,000 games per opponent, played with seeds that were never used during model selection. That discipline matters, because a model chosen for looking good on its own test seeds would tell us nothing about new games.' },
			{ list: [
				'Against a random player: 99.7% wins over 5,000 held-out games.',
				'Against a pip-count heuristic bot: 75.3% wins over 5,000 held-out games.',
				'The same heuristic still wins about 25% of the time — simply because counting pips is a decent, if crude, way to judge a race.'
			] },
			{ p: 'So why can 1,601 parameters do this at all? Partly because the network’s job is narrower than “play backgammon”. Legality, turn order and scoring are ordinary code; the network only compresses a position into a win probability. Board evaluation is comparatively low-dimensional: most of what matters fits in a small set of features, and eight hidden units can combine them into a useful judgement. Small stops looking mysterious once you separate the rules, which are free, from the evaluation, which is all that is learned.' },
			{ quote: 'The rules are code. Only the judgement is learned — and even that judgement loses a quarter of its games.' },
			{ p: 'Tavla-1.6K is strong, not perfect, and the gap is the honest part of the result. A pip-counting heuristic still beats it in roughly one game in four — not a hidden flaw, but the published number, measured on games the model had never seen. A 1,601-parameter network winning 99.7% against random play and three quarters against a sensible heuristic has learned something real. It has also shown exactly where 1,601 parameters run out.' }
		]
	},
	tr: {
		title: '1.601 parametre, 382 bin kez kendi kendine oynayarak tavlayı öğrendi',
		desc: 'Tavla-1.6K yalnızca 1.601 parametreyle, 381.954 kez kendi kendine oynayarak tavlayı öğrendi. TD öğrenmesi nasıl çalışıyor, hâlâ nerede kaybediyor?',
		body: [
			{ p: 'Bu sitedeki para ve zar modelleri birer dürüstlük kontrolü: doğru cevabın temel oranın ötesinde hiçbir şey öğrenmemek olduğu görevler. Tavla-1.6K tam tersi türden bir test. Tavla, içinde gerçek desen olan gerçek bir oyun ve soru şu: onu iyi oynamak için gerçekten ne kadar az makineye ihtiyacınız var? Cevap şaşırtıcı derecede küçük çıkıyor: tamamen kendi kendine oynayarak eğitilen, 1.601 parametreli ve 6,6 KB’lık ONNX dosyasına sahip bir TD-Gammon tarzı ağ. Bu yazıda nasıl inşa edildiğini, nasıl eğitildiğini ve — en az onlar kadar önemli olarak — hâlâ nerede kaybettiğini açıklayacağız.' },
			{ h: 'Tesauro’nun mimarisi, cep boyutunda' },
			{ p: 'Ağ, Tesauro’nun özgün TD-Gammon tasarımını izliyor. Tahta, konumu sayısal olarak özetleyen 198 girdiyle kodlanıyor ve bu girdiler sekiz sigmoid gizli birimi besliyor. Tek sigmoid çıkış birimi de gizli katmanı okuyup tek bir sayı bildiriyor: sırası gelen oyuncunun oyunu sonunda kazanma olasılığının tahmini. Bütün ağ bu kadar — 198 girdi, 8 gizli birim, 1 çıkış ve aralarında 1.601 öğrenilmiş parametre. Dışa aktarılan ONNX dosyası 6,6 KB. Modelin içinde arama ağacı yok, açılış veritabanı yok ve parametrelerin ötesinde bir bellek de yok.' },
			{ h: '381.954 kez kendi kendine oynayarak eğitildi' },
			{ p: 'Eğitim, saf numpy ile, train/td.py betiğinde, zamansal fark öğrenmesi TD(λ=0,7) kullanılarak yapıldı. Fikir basitçe şöyle söylenebilir: ağ bir konum için kazanma olasılığı tahmin eder, oyun ilerledikçe de bu tahmin, sonraki konumların ve en sonunda oyunun sonucunun öne sürdüğüne doğru itilir. Binlerce oyunda bu küçük düzeltmeler birikerek konum kalitesi yargısına dönüşür. Sekiz eğitim yapılandırması CPU’da paralel olarak 95 dakika koştu ve gönderilen model bu sürecin kazananı: yol boyunca 381.954 kendi kendine oynanmış oyun. İnsan oyunları yok, usta hamleleri yok, elle yazılmış strateji ipuçları yok — yalnızca ağ, bir zar kabı ve kendi hataları var.' },
			{ h: 'Kurallar kod, yargı öğrenilmiş' },
			{ list: [
				'Yasal hamle üretimi, elle yazılmış ve hiç öğrenilmeyen, birebir kural kodudur.',
				'Ağ, tüm yasal oynayışları tek bir ONNX session.run çağrısında puanlar ve oyun en iyi puanlı hamleyi seçer.',
				'ONNX Runtime Web kullanılamıyorsa bir TypeScript yedeği, aynı ağırlıklarla aynı matematiği koşar.'
			] },
			{ p: 'Bu iş bölümü, modeli okumanın dürüst yolu. Neye izin verildiğine dair her şey — belli bir zarda hangi hamlelerin yasal olduğu, turun nasıl ilerlediği — bir insanın yazıp inceleyebileceği kod. Ağın katkıda bulunduğu tek şey değerlendirme: bir konum verildiğinde, sırası gelen oyuncu için nasıl görünüyor? Öğrenme, tavlanın elle yazılması zor kısmına tam olarak hapsedilmişken, kontrol edilebilir her şey kontrol edilebilir kalıyor.' },
			{ h: 'Seçilmiş değil, tutulan test sonuçları' },
			{ p: 'Kendi kendine oyunda skor şişirmek kolaydır; bu yüzden gönderilen model, tutulan (held-out) oyunlarda değerlendirildi: rakip başına 5.000 oyun ve model seçiminde hiç kullanılmamış tohumlarla (seed) oynandı. Bu disiplin önemli, çünkü kendi test tohumlarında iyi görünmek için seçilmiş bir model, yeni oyunlar hakkında bize hiçbir şey söylemezdi.' },
			{ list: [
				'Rastgele oyuncuya karşı: 5.000 tutulan oyunda %99,7 galibiyet.',
				'Pip sayan sezgisel bir bota karşı: 5.000 tutulan oyunda %75,3 galibiyet.',
				'Aynı sezgisel bot zamanın yaklaşık %25’ini hâlâ kazanıyor — çünkü pip saymak, yarışı yargılamanın kaba da olsa makul bir yolu.'
			] },
			{ p: 'Peki 1.601 parametre bunu nasıl yapabiliyor? Kısmen çünkü ağa verilen iş “tavla oyna”dan daha dar. Hamle yasallığı, sıra ve puanlama sıradan kodla hallediliyor; ağın yalnızca bir konumu kazanma olasılığına sıkıştırması gerekiyor. Tahta değerlendirmesi karşılaştırmalı olarak düşük boyutlu: bir konum hakkında önemli olan çoğu şey küçük bir özenge kümesiyle yakalanabilir ve sekiz gizli birim bunları kullanışlı bir yargıda birleştirmeye yetiyor. Kurallar (bedava) ile öğrenilen tek şey olan değerlendirme ayrılınca, küçüklük gizemli olmaktan çıkıyor.' },
			{ quote: 'Kurallar kod. Yalnızca yargı öğrenilmiş — ve o yargı bile oyunlarının dörtte birini kaybediyor.' },
			{ p: 'Tavla-1.6K güçlü ama kusursuz değil ve aradaki fark sonucun dürüst kısmı. Tavlanın izin verdiği en basit stratejilerden biri olan pip sayan bir sezgisel bot, onu hâlâ kabaca her dört oyunun birinde yeniyor. Bu, demodaki gizli bir kusur değil; modelin hiç görmediği oyunlarda ölçülmüş, yayımlanmış sayı. Rastgele oyuna karşı %99,7, makul bir sezgisel bota karşı dörtte üç kazanan 1.601 parametreli bir ağ gerçek bir şey öğrendi. Aynı zamanda 1.601 parametrenin nerede bittiğini de tam olarak gösterdi.' }
		]
	}
};

export default post;
