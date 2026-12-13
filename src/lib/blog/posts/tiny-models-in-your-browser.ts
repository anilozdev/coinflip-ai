import type { BlogPost } from '../types';

const post: BlogPost = {
	slug: 'tiny-models-in-your-browser',
	date: '2026-12-01',
	tags: ['onnx', 'browser', 'webgpu', 'wasm'],
	en: {
		title: 'Tiny models in your browser: ONNX, WebGPU, WASM and a TypeScript safety net',
		desc: 'Every Tiny Models game on this site runs a real ONNX file in your browser — WebGPU or WASM, validated against TypeScript, no server uploads.',
		body: [
			{ p: 'When a game on this site says it is powered by a neural network, it means it literally. There is no remote GPU doing the work quietly, no placeholder animation pretending to think, and no server round-trip between your click and the reply. Every playable engine here is a small neural network exported to ONNX, shipped as a static file with the page, and executed entirely in your browser. That is deliberate: tiny models make the whole pipeline — download, inference, validation, and failure handling — small enough to inspect honestly.' },
			{ h: 'Real ONNX files, measured in bytes' },
			{ p: 'The word tiny is literal here: coin is 343 bytes, dice 311 bytes — little more than a paragraph of text. Okey fits in 1,451 bytes, tavla in 6,786 bytes. Even the largest model, the cat tracker, is 114,132 bytes: a modest photograph, not a datacenter artifact needing its own download page.' },
			{ list: [
				'Coin: 343 B ONNX file.',
				'Dice: 311 B ONNX file.',
				'Okey: 1,451 B ONNX file.',
				'Tavla (backgammon): 6,786 B ONNX file.',
				'Kedi (cat tracker): 114,132 B ONNX file.'
			] },
			{ p: 'These are not stubs or compressed archives. Each file holds the exported weights for a real forward pass, and the browser runs those weights when you start a game. Because the files are this small there is nothing meaningful to stream in pieces: the model arrives with the site like any other static asset, and then it simply runs.' },
			{ h: 'WebGPU if available, WASM otherwise' },
			{ p: 'At play time ONNX Runtime Web loads lazily. The first moment a game needs inference, the runtime picks the fastest backend your browser offers: WebGPU when it is available, and WASM otherwise. A visitor on a modern laptop gets the GPU path with no setup, while a visitor on an older machine still gets a working game on the CPU path. The model does not change between the two — only the arithmetic engine underneath it does.' },
			{ p: 'Lazy loading keeps the idle page light: reading an essay should not start a WebGPU session nobody asked for. The weights wait in static/model/ until a game needs them; then the runtime starts, the probe runs, and play begins. Never press play, never pay the cost.' },
			{ h: 'A TypeScript safety net, checked at load time' },
			{ p: 'Running a model in a browser raises an uncomfortable question: what if ONNX Runtime and the original training code disagree, so the game looks fine while playing a corrupted strategy? Every engine is therefore validated at load: a random probe input runs through both ONNX and a plain-TypeScript forward pass using the same exported weights, and the outputs are compared numerically before any move is made.' },
			{ p: 'The rule is strict. If the outputs differ by more than 1e-4, ONNX is discarded and the TypeScript math runs instead. There is no hopeful retry and no quiet fallback after a few bad moves. The game either verifies its model or plays with the reference implementation — it never silently plays a broken model and hopes you do not notice.' },
			{ quote: 'If ONNX and TypeScript disagree, we trust TypeScript — openly, at load time, not after the damage is done.' },
			{ p: 'Offline tests back that check up. Real fixtures run through all three implementations — PyTorch training code, exported ONNX, plain-TypeScript forward pass — and their outputs are compared. They agree to a maximum difference of about 1e-6, well below the 1e-4 fallback threshold. Disagreement is not expected; if it happens, the failure is loud, immediate, and safe.' },
			{ h: 'No GPU server, no uploads' },
			{ p: 'Because inference happens on your device, there is no GPU server to provision and no queue to wait in. Equally important, your inputs never leave the device. Hold times for the coin and dice games stay in memory, and camera frames for the cat tracker are processed locally and uploaded nowhere. That is not a privacy promise bolted on afterwards; it follows from the architecture. If the model runs in your browser, there is simply nowhere for the data to go.' },
			{ h: 'Why small is fast' },
			{ p: 'Small files download instantly, and small networks are cheap to run. Per-frame inference for the cat tracker — the largest model here — takes roughly 1 ms even on CPU WASM, so real-time tracking works with no discrete GPU. The whole site fits in a static Pages deploy: no model server, cold starts, or per-user inference bill. Tiny is the feature that makes honesty, privacy, and speed affordable at once.' },
			{ p: 'If a model can be 343 bytes and still be real, testable, replaceable software, size stops excusing opacity. Export it, check it against a reference implementation, discard it loudly if it disagrees, and let the browser do the rest. That is our entire serving stack — and it fits in a page load.' }
		]
	},
	tr: {
		title: 'Küçük modeller tarayıcınızda: ONNX, WebGPU, WASM ve TypeScript emniyet ağı',
		desc: 'Tiny Models oyunlarının her biri tarayıcınızda gerçek bir ONNX dosyası çalıştırır — WebGPU veya WASM, TypeScript ile doğrulanır, sunucuya yükleme yok.',
		body: [
			{ p: 'Bu sitedeki bir oyun bir sinir ağıyla çalıştığını söylüyorsa, bunu harfiyen kastediyor demektir. İşi sessizce yapan uzak bir GPU yok, düşündüğünü taklit eden bir yer tutucu animasyon yok ve tıklamanızla cevap arasındaki bir sunucu gidiş-dönüşü de yok. Buradaki her oynanabilir motor, ONNX’e dışa aktarılmış küçük bir sinir ağıdır; sayfayla birlikte statik bir dosya olarak gelir ve tamamen tarayıcınızda çalışır. Bu bilinçli bir seçim: küçük modeller tüm hattı — indirme, çıkarım, doğrulama ve hata yönetimi — dürüstçe incelenebilecek kadar küçük yapar.' },
			{ h: 'Gerçek ONNX dosyaları, baytlarla ölçülür' },
			{ p: 'Burada küçük kelimesi harfiyen doğrudur. Yazı-tura modeli 343 baytlık bir ONNX dosyasıdır, zar modeli ise 311 bayt ağırlığındadır; bir paragraftan azıcık fazla. Okey ağı 1.451 bayta, tavla ağı 6.786 bayta sığar. En büyük model olan kedi takipçisi bile 114.132 bayttır — kendi indirme sayfasına, akış yükleyicisine ya da parça yöneticisine ihtiyaç duyan bir veri merkezi eseri değil, kabaca mütevazı bir fotoğraf boyutundadır.' },
			{ list: [
				'Yazı-tura: 343 B ONNX dosyası.',
				'Zar: 311 B ONNX dosyası.',
				'Okey: 1.451 B ONNX dosyası.',
				'Tavla: 6.786 B ONNX dosyası.',
				'Kedi: 114.132 B ONNX dosyası.'
			] },
			{ p: 'Bunlar yer tutucular ya da sıkıştırılmış arşivler değildir. Her dosya gerçek bir ileri geçişin dışa aktarılmış ağırlıklarını barındırır ve tarayıcı, bir oyuna başladığınızda bu ağırlıkları çalıştırır. Dosyalar bu kadar küçük olduğu için parçalar hâlinde akışla getirmek anlamsızdır: model, diğer her statik varlık gibi siteyle birlikte gelir ve sonra sadece çalışır.' },
			{ h: 'Varsa WebGPU, yoksa WASM' },
			{ p: 'Oyun zamanı geldiğinde ONNX Runtime Web tembelce yüklenir. Bir oyunun ilk kez çıkarıma ihtiyaç duyduğu anda çalışma zamanı, tarayıcınızın sunduğu en hızlı arka ucu seçer: varsa WebGPU, yoksa WASM. Modern bir dizüstü bilgisayardaki ziyaretçi hiçbir kurulum yapmadan GPU yolunu alır; daha eski bir makinedeki ziyaretçi ise CPU yolunda çalışan bir oyun alır. İki durumda da model değişmez — değişen yalnızca altındaki aritmetik motordur.' },
			{ p: 'Tembel yükleme, boş sayfayı da hafif tutar. Bir deneme okumak bir WebGPU oturumuna mal olmamalı, ana sayfayı açmak da kimsenin istemediği bir çalışma zamanını indirmemeli. Ağırlıklar, bir oyun onlara ihtiyaç duyana kadar static/model/ içinde sessizce durur. Sonra çalışma zamanı başlar, doğrulama sondası koşar ve oyun ancak ondan sonra başlar. Oyuna hiç basmazsanız maliyetini de ödemezsiniz.' },
			{ h: 'Yükleme anında denetlenen bir TypeScript emniyet ağı' },
			{ p: 'Bir modeli tarayıcıda koşmak rahatsız edici bir soruyu beraberinde getirir: ya ONNX çalışma zamanı ile özgün eğitim kodu uyuşmazsa? Sessiz bir uyuşmazlık en kötü hata türü olurdu — oyun sorunsuz görünürken bozuk bir strateji oynardı. Bu yüzden her motor yükleme anında doğrulanır. Rastgele bir sonda girdisi hem ONNX’ten hem de aynı dışa aktarılmış ağırlıkları kullanan düz TypeScript ileri geçişinden geçirilir ve iki çıktı, tek bir hamle yapılmadan önce sayısal olarak karşılaştırılır.' },
			{ p: 'Kural katıdır. Çıktılar 1e-4’ten fazla fark gösterirse ONNX atılır ve onun yerine TypeScript matematiği çalışır. Umut dolu bir yeniden deneme de yoktur, birkaç kötü hamleden sonra sessiz bir geri dönüş de. Oyun ya modelini doğrular ya da referans uygulamayla oynar — bozuk bir modeli sessizce oynayıp fark etmemenizi ummaz.' },
			{ quote: 'ONNX ile TypeScript uyuşmazsa TypeScript’e güveniriz — hasar olduktan sonra değil, açıkça ve yükleme anında.' },
			{ p: 'Bu çalışma zamanı denetimi çevrim dışı testlerle desteklenir. Gerçek oyun fikstürleri üç uygulamanın tamamından — özgün PyTorch eğitim kodundan, dışa aktarılmış ONNX dosyasından ve düz TypeScript ileri geçişinden — geçirilir ve çıktıları karşılaştırılır. Uygulamada üçü, geri dönüşü tetikleyecek 1e-4 eşiğinin çok altında, en fazla yaklaşık 1e-6 farkla uyuşur. Mesele uyuşmazlığın beklendiği değildir; mesele, uyuşmazlık olursa başarısızlığın gürültülü, anında ve güvenli olmasıdır.' },
			{ h: 'GPU sunucusu yok, yükleme yok' },
			{ p: 'Çıkarım cihazınızda gerçekleştiği için kurulacak bir GPU sunucusu ve beklenilecek bir kuyruk yoktur. Aynı derecede önemli olarak girdileriniz cihazı hiç terk etmez. Yazı-tura ve zar oyunlarında basılı tutma süreleri bellekte kalır; kedi takipçisinde kamera kareleri yerel olarak işlenir ve hiçbir yere yüklenmez. Bu sonradan eklenmiş bir gizlilik vaadi değildir; mimariden çıkar. Model tarayıcınızda koşuyorsa verinin gidebileceği bir yer yoktur.' },
			{ h: 'Küçük neden hızlıdır?' },
			{ p: 'Küçük dosyalar anında iner ve küçük ağlar çalıştırmak ucuzdur. Buradaki en büyük model olan kedi takipçisinin kare başına çıkarımı, CPU WASM yolunda bile yaklaşık 1 ms sürer; gerçek zamanlı kamera takibinin ayrı bir GPU olmadan çalışmasının nedeni budur. Oyunlar ve yazılar dâhil sitenin tamamı rahatça statik bir Pages dağıtımına sığar: ölçeklenecek bir model sunucusu yok, soğuk açılış yok, kullanıcı başına çıkarım faturası yok. Küçük olmak özür dilenecek bir sınırlama değildir. Dürüstlüğü, gizliliği ve hızı aynı anda karşılanabilir kılan özellik budur.' },
			{ p: 'Bir model 343 bayt olabiliyorsa ve hâlâ gerçek, test edilebilir, değiştirilebilir bir yazılım olabiliyorsa, boyut opaklık için bir mazeret olmaktan çıkar. Dışa aktarın, bir referans uygulamayla denetleyin, uyuşmazsa gürültüyle atın ve gerisini tarayıcıya bırakın. Tiny Models için tüm sunum yığını budur — ve bir sayfa yüklenişine sığar.' }
		]
	}
};

export default post;
