import type { BlogPost } from '../types';

const post: BlogPost = {
	slug: 'okey-257-parameters',
	date: '2026-11-17',
	tags: ['ai', 'okey', 'games'],
	game: 'okey',
	en: {
		title: 'Okey-257: a 257-parameter net, an exact solver, and an honest 93.4%',
		desc: 'Okey-257 plays Turkish okey with an exact solver and a 257-parameter net: 93.4% vs random bots in held-out games, honestly only level with greedy play.',
		body: [
			{ p: 'Okey-257 plays Turkish okey — 106 tiles, four players — from seat 0 against three bots. On its own, that sentence does not explain why the learned part of the system is only 257 parameters, or why the honest headline has to include two very different numbers. Against three random bots, the model wins 93.4% of held-out games. Against three greedy bots, it wins 24.0%. Both numbers came from the same held-out evaluation, and printing only the first one would turn a useful result into an advertisement.' },
			{ h: 'Let exact code do the exact work' },
			{ p: 'The system divides the labour deliberately. A set-partition solver, written as pure code rather than learned, is wildcard-aware and generates and scores the legal discards for a 14-tile hand. It is fast enough that search is not the bottleneck: roughly 0.02 ms per hand. Before we trusted it, we verified it against brute force on 3,000 hands and found 0 mismatches. That check matters because a ranking model can only be as honest as the options it is shown. If the solver invented illegal discards, missed legal ones, or scored the underlying sets incorrectly, a tiny network downstream would faithfully learn to rank a broken menu.' },
			{ h: 'Then learn only the ranking' },
			{ p: 'The learned network receives 14 hand features, passes them through 16 hidden units with tanh activations, and produces one sigmoid output: 14 features to 16 hidden units, then to a single score, for 257 parameters in total. Exported to ONNX, the whole learned model is 1.4 KB. It does not search the tile space, enumerate set partitions, or rediscover the rules of okey from examples. The solver presents the legal possibilities; the network’s job is narrower and, for a tiny model, more realistic — rank those discards using patterns associated with eventually winning from the positions the solver describes.' },
			{ p: 'Training was supervised and deliberately unglamorous. We generated roughly 46,000 games played by greedy bots, giving us 1,467,046 positions. For each position, the label was simple: did the seat eventually win? The network was trained in pure numpy on those position–outcome pairs, taking about 20 minutes across 7 CPU processes. That label is worth stating plainly because it is not a human expert move and not a perfect-play oracle. It is an outcome recorded after the fact. The model therefore learns which kinds of positions, among the discards the exact solver can produce, tended to end in a win in those greedy-bot games.' },
			{ h: 'The 93.4% headline, with its necessary footnote' },
			{ list: [
				'Held-out evaluation: 4,000 games per opponent type, with the model in seat 0.',
				'Against 3 random bots: 93.4% wins, against a 25% random baseline.',
				'Against 3 greedy bots: 24.0% wins.',
				'A greedy baseline in seat 0 itself scores 25.0%, so the honest comparison is roughly level with greedy, not above it.'
			] },
			{ p: 'That footnote changes the claim. Beating random bots at 93.4% is a meaningful sanity check: the ranking is clearly extracting real signal from the hand features, because random play would sit near the 25% baseline in a four-player seat. But it is not evidence that the network has surpassed a sensible greedy strategy. At 24.0% against greedy bots, compared with the greedy baseline’s own 25.0% in seat 0, Okey-257 is roughly at greedy level. We would rather publish that sentence than let the larger number imply a victory the same evaluation does not support.' },
			{ h: 'The approach that did not work' },
			{ p: 'Pure TD self-play was also tried, and it was weak — around 15%. We are not dressing that result up as a mysterious near-miss. It simply did not produce the ranking quality that the supervised run did. The contrast is the lesson: when the exact solver has already reduced a hand to legal, scored discards, the remaining problem is a supervised ranking problem with an outcome label. Asking a tiny TD learner to discover both the structure of good discards and the value of positions from self-play alone turns a small, well-posed job into a much harder one.' },
			{ quote: 'The exact solver does the hard part; 257 parameters only need to rank discards.' },
			{ p: 'That division of labour is the point of Okey-257. Exact combinatorial search belongs in code that can be verified against brute force. Statistical judgement — which discard tends to lead to a win from this kind of hand — can be learned by a network small enough to export as a 1.4 KB ONNX file. The result is not a tiny model that magically solved Turkish okey by itself. It is a transparent system whose strongest headline, 93.4% against random bots, survives only alongside its honest companion result: 24.0% against greedy bots, roughly at greedy level rather than above it.' }
		]
	},
	tr: {
		title: 'Okey-257: 257 parametreli ağ, tam çözücü ve dürüst bir %93,4',
		desc: 'Okey-257, tam bir çözücü ve 257 parametreli ağla Türk okeyi oynuyor: rastgele botlara karşı %93,4; dürüstçe yalnızca açgözlü düzeyinde kalıyor.',
		body: [
			{ p: 'Okey-257, Türk okeyini —106 taş, dört oyuncu— koltuk 0’dan üç bota karşı oynuyor. Bu cümlenin tek başına, öğrenilen kısmın neden yalnızca 257 parametre olduğunu ya da dürüst başlığın neden iki çok farklı sayıyı bir arada içermesi gerektiğini açıkladığını söylemek yetmez. Üç rastgele bota karşı model, ayrılmış test oyunlarının %93,4’ünü kazanıyor. Üç açgözlü bota karşı ise %24,0’ını kazanıyor. İki sayı da aynı değerlendirmeden geldi; yalnızca birincisini basmak, faydalı bir sonucu reklama çevirmek olurdu.' },
			{ h: 'Kesin işi kesin kod yapsın' },
			{ p: 'Sistem iş bölümünü bilinçli olarak net kuruyor. Öğrenilmeyen, saf kod olarak yazılmış bir küme parçalama çözücüsü, joker taşların farkında olarak 14 taşlık bir el için yasal atılacak taşları üretiyor ve puanlıyor. Arama darboğaz olmadığı için yeterince hızlı: el başına yaklaşık 0,02 ms. Güvenmeden önce çözücüyü 3.000 elde kaba kuvvetle karşılaştırdık ve 0 uyumsuzluk bulduk. Bu kontrol önemli, çünkü sıralama yapan bir model ancak gösterilen seçenekler kadar dürüst olabilir. Çözücü yasal olmayan atışlar uydursaydı, yasal olanları kaçırsaydı ya da alttaki kümeleri yanlış puanlasaydı, alt akımdaki küçük ağ bozuk bir menüyü sadakatle sıralamayı öğrenirdi.' },
			{ h: 'Sonra yalnızca sıralamayı öğrenmek' },
			{ p: 'Öğrenilen ağ 14 el özelliği alıyor, tanh etkinleştirmeli 16 gizli birimden geçiriyor ve tek bir sigmoid çıktısı üretiyor: 14 özellikten 16 gizli birime, oradan tek bir puana; toplam 257 parametre. ONNX olarak dışa aktarıldığında öğrenilen modelin tamamı 1,4 KB. Taş uzayında arama yapmıyor, küme parçalamalarını saymıyor, okey kurallarını örneklerden yeniden keşfetmeye çalışmıyor. Çözücü yasal olasılıkları sunuyor; ağın işi daha dar ve küçük bir model için daha gerçekçi: çözücünün tanımladığı konumlar arasından, sonunda kazanmayla ilişkilendirilen desenleri kullanarak bu atışları sıralamak.' },
			{ p: 'Eğitim denetimli ve bilinçli olarak gösterişsizdi. Yaklaşık 46.000 açgözlü bot oyunu ürettik; bu bize 1.467.046 konum verdi. Her konum için etiket basitti: koltuk sonunda kazandı mı? Ağ, saf numpy ile bu konum–sonuç çiftleri üzerinde eğitildi; yaklaşık 7 CPU süreciyle 20 dakika sürdü. Bu etiketi açıkça söylemek değerli, çünkü bir insan uzman hamlesi ya da kusursuz oyun kehaneti değil. Sonradan kaydedilmiş bir sonuç. Dolayısıyla model, tam çözücünün üretebildiği atışlar arasından, o açgözlü bot oyunlarında kazanmayla bitme eğilimi gösteren konum türlerini öğreniyor.' },
			{ h: 'Başlığın yanına zorunlu bir dipnot: %93,4' },
			{ list: [
				'Ayrılmış değerlendirme: her rakip türü için 4.000 oyun, model koltuk 0’da.',
				'Üç rastgele bota karşı: %93,4 galibiyet; rastgele taban %25.',
				'Üç açgözlü bota karşı: %24,0 galibiyet.',
				'Açgözlü tabanın kendisi koltuk 0’da %25,0 puan alıyor; dürüst karşılaştırma açgözlü stratejinin üstü değil, kabaca aynı düzeyi.'
			] },
			{ p: 'O dipnot iddiayı değiştiriyor. Rastgele botları %93,4 ile yenmek anlamlı bir sağlık kontrolüdür: rastgele oyun dört oyunculu bir koltukta %25 tabanına yakın oturacağı için sıralamanın el özelliklerinden gerçek bir sinyal çıkardığı açıktır. Ama bu, ağın makul bir açgözlü stratejiyi geçtiğinin kanıtı değildir. Açgözlü botlara karşı %24,0; açgözlü tabanın koltuk 0’daki kendi %25,0’lık puanıyla karşılaştırıldığında Okey-257 kabaca açgözlü düzeydedir. Daha büyük sayının, aynı değerlendirmenin desteklemediği bir zaferi ima etmesine izin vermektense bu cümleyi yayımlamayı yeğleriz.' },
			{ h: 'İşe yaramayan yaklaşım' },
			{ p: 'Saf TD ile kendi kendine oyun da denendi ve zayıf kaldı — yaklaşık %15. Bu sonucu gizemli bir kıl payı başarısızlık gibi sunmuyoruz. Denetimli çalışmanın ürettiği sıralama kalitesini üretmedi, o kadar. Karşıtlık dersin kendisidir: tam çözücü bir eli yasal, puanlanmış atışlara indirdiğinde geriye kalan sorun, sonuç etiketi olan denetimli bir sıralama sorunudur. Küçük bir TD öğrencisinin kendi kendine oyundan hem iyi atışların yapısını hem de konumların değerini keşfetmesini istemek, küçük ve iyi tanımlı bir işi çok daha zor bir işe çevirir.' },
			{ quote: 'Tam çözücü zor kısmı yapar; 257 parametrenin yalnızca atışları sıralaması yeter.' },
			{ p: 'Okey-257’nin amacı bu iş bölümüdür. Tam kombinatoryal arama, kaba kuvvetle doğrulanabilen koda aittir. İstatistiksel yargı — bu tür bir elden hangi atışın kazanmaya götürme eğilimi gösterdiği — 1,4 KB’lık bir ONNX dosyası olarak dışa aktarılabilecek kadar küçük bir ağla öğrenilebilir. Sonuç, Türk okeyini tek başına sihirli biçimde çözmüş küçük bir model değildir. En güçlü başlığı rastgele botlara karşı %93,4 olan, ancak bu başlığın ancak dürüst eşlik eden sonucuyla birlikte ayakta kalabildiği şeffaf bir sistemdir: açgözlü botlara karşı %24,0; üstünde değil, kabaca açgözlü düzeyinde.' }
		]
	}
};

export default post;
