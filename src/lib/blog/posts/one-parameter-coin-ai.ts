import type { BlogPost } from '../types';

const post: BlogPost = {
	slug: 'one-parameter-coin-ai',
	date: '2026-10-20',
	tags: ['ai', 'coin-flip', 'onnx'],
	game: 'coin',
	en: {
		title: 'A one-parameter AI that flips coins: 50% accuracy, SOTA',
		desc: 'Our CoinFlip-1P model has a single weight and a 4-byte ONNX file. Here is the math honestly explaining why 50% is not a bug.',
		body: [
			{ p: 'Most AI models brag about billions of parameters. CoinFlip-1P, the first model on this site, has exactly one. It takes a random number drawn from a normal distribution and pushes it through σ(w · z · 1.5), a sigmoid with a single learned weight w. Above 0.5 it says heads, below it says tails. That is the whole machine.' },
			{ h: 'Four bytes of model' },
			{ p: 'The exported ONNX file is four bytes long: one float32. There is nothing else to store — no tokenizer, no embedding table, no 400 GB of weights hiding on a server. The sigmoid is computed with ONNX Runtime Web in your browser (WebGPU when available, WASM otherwise), with a TypeScript fallback that runs the identical math.' },
			{ h: 'Why 50% accuracy is the correct answer' },
			{ list: [
				'A coin flip is a fair random process: no input available to the model carries information about the outcome.',
				'Any deterministic function of pure noise is also just noise, so the best possible expected accuracy is exactly 50%.',
				'A model claiming 80% on coin flips is not smarter; it is leaking the answer or overfitting to past flips that will never repeat.'
			] },
			{ p: 'This is the joke and the lesson at once: benchmark numbers only mean something relative to what the task allows. 50.0% here is not underfitting — it is the information-theoretic ceiling, reached with the smallest possible model. The hallucination rate is also 0, because a single sigmoid cannot invent text.' },
			{ h: 'Where does the randomness come from?' },
			{ p: 'When you play, you hold the button and let go. The hold duration is hashed together with cryptographic jitter (crypto.getRandomValues) into the gaussian input z. Nothing about you, the time of day or your previous flips can help the model: the hash destroys any pattern before the sigmoid ever sees it. Try it twice and watch it happily contradict itself.' },
			{ h: 'What this demo does not prove' },
			{ p: 'The coin model also does not prove that small models are always enough. It teaches the opposite lesson in miniature: when a task contains no learnable signal, capacity is decoration. The interesting models on this site earn their parameters differently — the backgammon net by self-play, the cat by tracking motion — and each had to pass held-out tests that a bigger, lazier model could easily have failed.' },
			{ quote: 'A model that claims 80% on coin flips is not smarter; it is leaking the answer.' },
			{ p: 'Tiny models like this one are a good honesty check for the whole field. If a one-parameter sigmoid can saturate a task, the task was never measuring intelligence — it was measuring noise. The other models on this site (dice, backgammon, okey, the cat) exist to find the opposite cases: tasks where a handful of parameters genuinely beat chance.' }
		]
	},
	tr: {
		title: 'Tek parametreli yapay zekâ yazı tura atıyor: %50 doğruluk, SOTA',
		desc: 'CoinFlip-1P modeli tek ağırlığa ve 4 baytlık ONNX dosyasına sahip. %50’nin neden hata değil, doğru cevap olduğunu dürüstçe açıklıyoruz.',
		body: [
			{ p: 'Çoğu yapay zekâ modeli milyarlarca parametreyle övünür. Bu sitedeki ilk model CoinFlip-1P’nin tam olarak bir parametresi var. Normal dağılımdan çekilen rastgele bir sayıyı σ(w · z · 1,5) fonksiyonundan, yani tek ağırlıklı bir sigmoidden geçiriyor. 0,5’in üstü yazı, altı tura diyor. Hepsi bu kadar.' },
			{ h: 'Dört baytlık model' },
			{ p: 'Dışa aktarılan ONNX dosyası dört bayt uzunluğunda: tek bir float32. Saklanacak başka hiçbir şey yok — tokenizer yok, gömme tablosu yok, sunucudaki 400 GB ağırlık da yok. Sigmoid, tarayıcınızda ONNX Runtime Web ile hesaplanıyor (varsa WebGPU, yoksa WASM); yüklenemezse aynı matematiği koşan bir TypeScript yedeği devreye giriyor.' },
			{ h: '%50 doğruluk neden doğru cevap?' },
			{ list: [
				'Yazı tura adil bir rastgele süreç: modelin erişebildiği hiçbir girdi sonuç hakkında bilgi taşımıyor.',
				'Saf gürültünün herhangi bir deterministik fonksiyonu da sadece gürültüdür; ulaşılabilir en iyi beklenen doğruluk tam olarak %50’dir.',
				'Yazı turada %80 iddia eden bir model daha zeki değildir; cevabı sızdırıyor ya da bir daha asla tekrarlanmayacak eski atışlara aşırı uyum sağlıyor demektir.'
			] },
			{ p: 'Şaka da ders de burada: kıyaslama sayıları ancak görevin izin verdiğine göre anlamlıdır. Buradaki %50,0 eksik öğrenme değil — bilgi kuramsal tavanın, mümkün olan en küçük modelle tutturulmuş hâli. Halüsinasyon oranı da 0, çünkü tek sigmoid metin uyduramaz.' },
			{ h: 'Rastgelelik nereden geliyor?' },
			{ p: 'Oynadığınızda düğmeyi basılı tutup bırakıyorsunuz. Basılı tutma süresi, kriptografik titreşimle (crypto.getRandomValues) hash’lenip gauss girdisi z’ye dönüşüyor. Sizin, günün saatinin ya da önceki atışlarınızın modelin işine yarayacak bir yanı yok: hash, sigmoid görmeden önce her türlü deseni yok ediyor. İki kez deneyin, kendiyle çelişmekten memnuniyet duyduğunu görün.' },
			{ h: 'Bu gösteri neyi kanıtlamıyor?' },
			{ p: 'Yazı tura modeli, küçük modellerin her zaman yeterli olduğunu da kanıtlamıyor. Tam tersi dersi minyatürde veriyor: bir görevde öğrenilebilir sinyal yoksa kapasite süstür. Bu sitedeki ilginç modeller parametrelerini farklı kazanıyor — tavla ağı kendi kendine oynayarak, kedi hareketi izleyerek — ve her biri, daha büyük ve tembel bir modelin kolayca kalabileceği ayrı tutulan testlerden geçti.' },
			{ quote: 'Yazı turada %80 iddia eden bir model daha zeki değildir; cevabı sızdırıyor demektir.' },
			{ p: 'Bunun gibi küçük modeller, alanın tamamı için iyi bir dürüstlük kontrolü. Tek parametreli bir sigmoid bir görevi doyurabiliyorsa, o görev hiç zekâyı ölçmüyor demektir — gürültüyü ölçüyordur. Bu sitedeki diğer modeller (zar, tavla, okey, kedi) tam tersi durumları bulmak için var: bir avuç parametrenin gerçekten şansı yendiği görevler.' }
		]
	}
};

export default post;
