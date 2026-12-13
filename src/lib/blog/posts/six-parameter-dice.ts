import type { BlogPost } from '../types';

const post: BlogPost = {
	slug: 'six-parameter-dice',
	date: '2026-11-03',
	tags: ['ai', 'dice', 'onnx'],
	game: 'dice',
	en: {
		title: 'Six parameters, one per face: why a dice model must be exactly uniform',
		desc: 'DiceRoll-6P has six parameters, one per face, in a 24-byte ONNX. Why 16.7% is its perfect score — the Gumbel-max trick, honestly explained in plain math.',
		body: [
			{ p: 'Most models on this site do more with less, and the dice model pushes that idea to its logical end. CoinFlip-1P has one parameter; DiceRoll-6P, behind the dice game, has six — one bias per face. No hidden layer, no memory of previous rolls, nowhere for cleverness to hide. This post looks at what those six numbers do on every roll, and why 16.7% is the only honest score.' },
			{ h: 'One bias per face' },
			{ p: 'Each face i carries a single bias term, b_i. On every roll the model draws six fresh Gumbel noise values, one per face, adds each face’s bias to its own noise value, and applies a softmax at temperature 1.0: softmax((g + b) * 1.0). That is the entire forward pass. The exported ONNX file is 24 bytes of weights — six float32 numbers — and about 311 bytes in total once the file metadata is included. The softmax runs in your browser through ONNX Runtime Web, and the confidence displayed during the game is simply the largest of the six softmax probabilities.' },
			{ h: 'Where the randomness comes from' },
			{ p: 'When you play, you hold the roll button and let go. The hold duration is hashed together with cryptographic jitter from crypto.getRandomValues, and the result is expanded into six uniform draws, one for each face. Those draws are converted into Gumbel noise and handed to the model. The hash matters: it destroys any pattern in your timing before the model sees anything, so neither your habits nor your previous rolls carry information the model could exploit.' },
			{ list: [
				'A hash of the hold duration plus cryptographic jitter becomes six uniform draws, one per face.',
				'Each uniform draw is turned into a Gumbel noise value.',
				'The face’s bias is added to its noise value, and a softmax over the six sums gives one probability per face.',
				'The roll is sampled from that distribution; the confidence shown in the game is the maximum softmax probability.'
			] },
			{ h: 'Sampling with the Gumbel-max trick' },
			{ p: 'The Gumbel step looks like decoration, but it is doing real mathematical work. The Gumbel-max trick says that if you add Gumbel noise to a set of values and take the argmax, the winner you pick is distributed exactly like a sample from the softmax of those values. Add noise, take the maximum, and you have sampled from softmax(bias) without ever spinning a weighted roulette wheel. For DiceRoll-6P that identity is the whole engine. And because the biases were trained to be equal, the softmax over six identical values is 1/6 per face, so the argmax simply picks whichever noise draw happens to be largest: a perfect, unbiased die.' },
			{ h: '16.7% is the ceiling, not a bug' },
			{ list: [
				'Equal biases mean each face has probability exactly 1/6, so 16.7% accuracy is the best any honest model can do on a fair die.',
				'It is the same ceiling as the coin’s 50%, scaled from two faces to six: pure noise contains no signal to learn.',
				'A dice model claiming 30% would not be smarter; it would be leaking the outcome, or fitting patterns in rolls that will never repeat.'
			] },
			{ p: 'Read that way, the accuracy stops looking like a failure. A fairly rolled die offers no signal at all — the hash removes timing patterns, and the cryptographic jitter makes each roll independent of everything before it. The most a model here can honestly do is be uniform, and exact uniformity is a success, not a limitation.' },
			{ h: 'Checked, not just claimed' },
			{ p: 'Fairness claims deserve a test, and the site’s tests sample 1,000,000 rolls and run a chi-square check against what uniform probabilities predict. The outcome is uniform: face frequencies land between 0.1658 and 0.1670, wobbling around 1/6 as genuine sampling noise should. The in-game confidence tells the same story — with equal biases the softmax maximum is always about 1/6, so the model never performs certainty about a roll it cannot predict.' },
			{ quote: 'A dice model claiming more than 16.7% is not smarter; it is leaking the answer.' },
			{ p: 'Six parameters will not win an intelligence contest, and that is the point. DiceRoll-6P is a fair draw stripped to its skeleton: noise in, six biases, a softmax, a maximum. Confidence stuck near one sixth is not the model failing to learn. It is the model telling the truth.' }
		]
	},
	tr: {
		title: 'Yüz başına tek parametre: zar modeli neden tam tekdüze olmak zorunda?',
		desc: 'DiceRoll-6P’nin yüz başına bir parametresi, toplam altı parametresi var ve 24 baytlık bir ONNX dosyasında yaşıyor. %16,7 neden kusursuz bir skor?',
		body: [
			{ p: 'Bu sitedeki çoğu model, azla daha fazlasını yapma egzersizi ve zar modeli bu fikri mantıksal sonucuna taşıyor. CoinFlip-1P’nin tek parametresi var; zar oyununun arkasındaki model DiceRoll-6P’nin ise altı parametresi: zarın her yüzü için bir bias. Gizli katman yok, önceki atışlarınızı hatırlayan bir bellek yok ve zekânın saklanabileceği bir yer de yok. Bu yazıda bu altı sayının her atışta tam olarak ne yaptığına ve bu model için dürüst tek skorun neden %16,7 olduğuna bakacağız.' },
			{ h: 'Her yüze bir bias' },
			{ p: 'Her i yüzü tek bir bias terimi taşır: b_i. Her atışta model, yüz başına bir tane olmak üzere altı taze Gumbel gürültü değeri çeker, her yüzün bias’ını kendi gürültü değerine ekler ve 1,0 sıcaklıkta bir softmax uygular: softmax((g + b) * 1,0). İleri geçişin tamamı bu kadar. Dışa aktarılan ONNX dosyası 24 baytlık ağırlık içeriyor — altı float32 sayı — ve dosya üstverisiyle birlikte toplam boyutu yaklaşık 311 bayt. Softmax tarayıcınızda ONNX Runtime Web ile hesaplanıyor ve oyun sırasında gösterilen güven değeri, altı softmax olasılığının en büyüğünden ibaret.' },
			{ h: 'Rastgelelik nereden geliyor?' },
			{ p: 'Oynadığınızda zar atma düğmesini basılı tutup bırakıyorsunuz. Basılı tutma süresi, crypto.getRandomValues kaynaklı kriptografik jitter ile birlikte hash’leniyor ve sonuç, yüz başına bir tane olmak üzere altı tekdüze (uniform) çekime genişletiliyor. Bu çekimler Gumbel gürültüsüne dönüştürülüp modele veriliyor. Hash önemli: zamanlamanızdaki her deseni model bir şey görmeden önce yok ediyor; ne alışkanlıklarınız ne de önceki atışlarınız, modelin kullanabileceği bir bilgi taşımıyor.' },
			{ list: [
				'Basılı tutma süresi ile kriptografik jitter’ın hash’i, yüz başına bir tekdüze çekim olan altı değere dönüşüyor.',
				'Her tekdüze çekim bir Gumbel gürültü değerine çevriliyor.',
				'Yüzün bias’ı kendi gürültü değerine ekleniyor ve altı toplamın softmax’ı yüz başına bir olasılık veriyor.',
				'Atış bu dağılımdan örnekleniyor; oyunda gösterilen güven değeri, softmax olasılıklarının en büyüğü.'
			] },
			{ h: 'Gumbel-max hilesiyle örnekleme' },
			{ p: 'Gumbel adımı süs gibi görünse de gerçek bir matematik işi yapıyor. Gumbel-max hilesi şunu söyler: bir dizi değere Gumbel gürültüsü ekleyip argmax alırsanız, seçtiğiniz kazanan tam olarak o değerlerin softmax’ından çekilmiş bir örnek gibi dağılır. Gürültü ekle, maksimumu al; ağırlıklı bir rulet çarkı çevirmeden softmax(bias) dağılımından örneklemiş olursunuz. DiceRoll-6P için bu özdeşlik, bütün motorun ta kendisi. Ve bias’lar eşit olacak şekilde eğitildiği için altı özdeş değerin softmax’ı yüz başına 1/6 verir; argmax da yalnızca en büyük gürültü çekimini seçer: kusursuz, yanlılıksız bir zar.' },
			{ h: '%16,7 tavan, hata değil' },
			{ list: [
				'Eşit bias’lar, her yüzün olasılığının tam olarak 1/6 olması demek; dolayısıyla %16,7 doğruluk, adil bir zarda dürüst bir modelin ulaşabileceği en iyi değer.',
				'Bu, paranın %50 tavanının iki yüzden altı yüze ölçeklenmiş hâli: saf gürültüde öğrenilecek hiçbir sinyal yoktur.',
				'%30 doğruluk iddia eden bir zar modeli daha zeki olmazdı; sonucu sızdırıyor ya da bir daha asla tekrarlanmayacak atışlardaki desenlere uyum sağlıyor olurdu.'
			] },
			{ p: 'Böyle bakınca doğruluk sayısı bir başarısızlık gibi görünmez. Kıyaslamalar genelde görevlerden sinyal sıkmayı ödüllendirir ama adil atılmış bir zar hiç sinyal sunmaz: hash zamanlama desenlerini yok eder, kriptografik jitter da her atışı öncekilerin tamamından bağımsız yapar. Bu konumdaki bir modelin dürüstçe yapabileceği en iyi şey tekdüze olmaktır ve tam olarak sağlanan tekdüzelik bir sınırlama değil, bir başarıdır.' },
			{ h: 'İddia değil, test edildi' },
			{ p: 'Adalet iddiaları test edilmeyi hak eder ve sitenin testleri modelden 1.000.000 atış örnekleyip ki-kare kontrolü koşar; bu kontrol, gözlenen yüz başı sayımları tekdüze olasılıkların öngördüğü değerlerle karşılaştırır. Sonuç tekdüze: yüz frekansları 0,1658 ile 0,1670 arasında çıkıyor ve gerçek örnekleme gürültüsünün yapması gerektiği gibi 1/6’nın iki yanında salınıyor. Oyundaki güven değeri de aynı hikâyeyi anlatıyor: eşit bias’larla softmax maksimumu her zaman yaklaşık 1/6; model, öngöremeyeceği bir atış hakkında asla kesinlik taslamıyor.' },
			{ quote: 'Zar modelinin %16,7’den fazlasını iddia etmesi daha zeki olduğu anlamına gelmez; cevabı sızdırıyor demektir.' },
			{ p: 'Altı parametre bir zekâ yarışması kazanmaz ve mesele de bu. DiceRoll-6P, adil bir çekimin makinesini iskeletine kadar soyulmuş hâliyle gösteriyor: girdi gürültü, altı bias, bir softmax, bir maksimum. Zar sayfasındaki güven değeri inatla altıda birin yakınında kalıyorsa bu, modelin öğrenemediği anlamına gelmez. Modelin doğrusu söylediği anlamına gelir.' }
		]
	}
};

export default post;
