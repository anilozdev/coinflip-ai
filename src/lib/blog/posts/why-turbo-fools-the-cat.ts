import type { BlogPost } from '../types';

const post: BlogPost = {
	slug: 'why-turbo-fools-the-cat',
	date: '2026-11-24',
	tags: ['ai', 'vision', 'kedi', 'experiments'],
	game: 'kedi',
	en: {
		title: 'Why turbo speed fools the cat: frame rate is information bandwidth',
		desc: 'The cat model sees 30 fps. Measured experiments show why turbo speed destroys tracking: frame rate is information bandwidth, not a rendering detail.',
		body: [
			{ p: 'Turbo speed looks like a simple difficulty setting: make the swaps faster and the cat has less time to follow them. The measurements suggest something more interesting. The cat model sees 30 frames per second. When swaps are thinned so fewer frames separate them, accuracy does not decline smoothly. Once a swap is compressed into too few frames, the model can lose track of identity entirely — even though every pixel is still “visible” somewhere in the stream. This post reports the two experiments that showed the collapse, explains the non-monotonic result, and explains why we removed cosmetic difficulty tricks in favour of speed.' },
			{ h: 'Experiment A: the same stored sequences, fewer frames' },
			{ p: 'In Experiment A we did not record new games. We took stored 30 fps sequences and thinned them — removed frames — to simulate presenting the same motion at 15, 10, or 5 fps. The underlying swaps and outcome labels stayed the same; only the number of frames available to bind each swap changed.' },
			{ list: [
				'30 fps: 900/900 correct.',
				'15 fps: 764/900 correct.',
				'10 fps: 638/900 correct.',
				'5 fps: 426/900 correct.'
			] },
			{ p: 'The control is just as informative: with 0 swaps, accuracy was always 20/20. So the drop in Experiment A is not a generic claim that fewer frames make every image unrecognisable. It appears when the task requires following swaps across a thinned stream. Remove the swaps, and the same frame reduction leaves the perfect score untouched. Add swaps, and each must be bound across the frames remaining between successive positions.' },
			{ h: 'Experiment B: fixed durations and the collapse' },
			{ p: 'Experiment B used fresh sequences with 30 swaps in each sequence, and this time every swap in a run had the same fixed duration. We varied that duration from slow to very fast. If frame rate were simply a smooth speed limit, accuracy should fall as duration shrinks. It did fall — but not smoothly, and not monotonically.' },
			{ list: [
				'150 ms per swap: 100% correct.',
				'130 ms per swap: 33% — chance level.',
				'100 ms per swap: 25% correct.',
				'80 ms per swap: 18% correct.',
				'60 ms per swap: 30% correct.',
				'45 ms per swap: 48% correct.'
			] },
			{ p: 'The middle of that list is the signature: 80 ms scores 18%, then 60 ms recovers to 30% and 45 ms to 48%. A faster swap scoring better than a slower one is not a paradox to explain away; it is temporal aliasing, the wagon-wheel effect. Once a swap spans fewer than about four frames at 30 fps, its apparent motion can stop resembling a simple step from one position to the next. This is not a small tracking error: the binding between successive frames is presented with a pattern it can systematically misread.' },
			{ h: 'Random durations break the single resonance' },
			{ p: 'Fixed durations create a resonance: every swap asks the same few-frame question. Randomising the duration breaks that single rhythm. In the randomised runs, durations drawn from 110–170 ms scored 72% at x30 and 47% at x50; durations drawn from 90–140 ms scored 48%; and durations drawn from 40–110 ms scored 38%. Those randomised results are measured, not smoothed into a tidy curve. They show the same underlying limit without every swap landing on the same badly sampled timing.' },
			{ h: 'Tracking is bandwidth, not just visibility' },
			{ p: 'The takeaway is that tracking is bandwidth-limited perception. A belief update has to bind “where this was” to “where this is now” across frames. If motion between frames exceeds what that update can bind, identity is lost. The pixels have not vanished. The object has not become invisible in every individual frame. What has been lost is the temporal correspondence that turns a stream of visible frames into one tracked thing.' },
			{ quote: 'Identity is lost not because the pixels disappear, but because motion between frames exceeds what the belief update can bind.' },
			{ h: 'Why speed is the honest difficulty knob' },
			{ p: 'That is why the sticker and sleepy-sensor tricks were removed from the game. Cosmetic ways of making perception look impaired do not honestly reduce the information rate. Turbo speed does: it compresses each swap into fewer of the 30 frames per second the model sees, and the experiments above show where that compression starts to destroy binding. A human shell-game dealer uses the same honest lever — faster swaps leave less usable temporal information, however visible each moment remains.' },
			{ p: 'So turbo does not fool the cat by hiding the answer in a blurrier picture. It fools the model the way a wagon wheel appears to reverse: too little temporal bandwidth for the motion being asked about. Frame rate is not a rendering detail. For a tracking model, frame rate is information bandwidth — and bandwidth, in these measurements, is the difference between 900/900 and losing the swap altogether.' }
		]
	},
	tr: {
		title: 'Turbo hız kediyi neden şaşırtıyor: kare hızı bilgi bant genişliğidir',
		desc: 'Kedi modeli 30 fps görüyor. Ölçülen deneyler turbo hızın takibi neden bozduğunu gösteriyor: kare hızı görsel ayrıntı değil, bant genişliğidir.',
		body: [
			{ p: 'Turbo hız ilk bakışta basit bir zorluk ayarı gibi görünür: değişimleri hızlandırın, kedinin onları izlemek için daha az zamanı olsun. Bu oyunun arkasındaki ölçümler daha ilginç bir şey söylüyor. Kedi modeli dünyayı saniyede 30 kare görüyor. Değişimler inceltilip aralarında daha az kare kaldığında doğruluk düzgünce azalmıyor. Bir değişim çok az kareye sıkıştırıldığında model kimliği bütünüyle kaybedebiliyor — oysa her piksel akışta bir yerde hâlâ “görünür” durumda. Bu yazı çöküşü gösteren iki deneyi, sabit değişim sürelerinin neden monoton olmayan bir sonuç ürettiğini ve kozmetik zorluk numaralarını hız lehine neden kaldırdığımızı anlatıyor.' },
			{ h: 'Deney A: Aynı saklanmış diziler, daha az kare' },
			{ p: 'Deney A’da yeni oyunlar kaydetmedik. Saklanmış 30 fps dizilerini aldık ve incelttik — kareleri kaldırdık — böylece aynı hareketi 15, 10 ya da 5 fps’de sunuyormuş gibi yaptık. Alttaki değişimler ve sonuç etiketleri aynı kaldı; yalnızca her değişimi bağlamak için kullanılabilir kare sayısı değişti.' },
			{ list: [
				'30 fps: 900/900 doğru.',
				'15 fps: 764/900 doğru.',
				'10 fps: 638/900 doğru.',
				'5 fps: 426/900 doğru.'
			] },
			{ p: '0 değişim koşulu her zaman 20/20 kaldı: kontrol koşulu da aynı ölçüde bilgilendirici. Yani Deney A’daki düşüş, daha az karenin her görüntüyü tanınmaz yaptığı genel bir iddia değildir. Düşüş, görevin değişimleri inceltilmiş bir akış boyunca izlemeyi gerektirdiği yerde ortaya çıkar. Değişimleri kaldırırsanız, aynı türden kare azaltma, o koşulda kusursuz puanı dokunulmadan bırakır. Değişimleri eklerseniz, her biri ardışık konumlar arasında kalan kareler boyunca bağlanmak zorunda kalır.' },
			{ h: 'Deney B: Sabit süreler ve çöküş' },
			{ p: 'Deney B, her dizide 30 değişim içeren yeni diziler kullandı ve bu kez bir çalışmadaki her değişim aynı sabit süreye sahipti. Bu süreyi yavaştan çok hızlıya kadar değiştirdik. Kare hızı yalnızca düzgün bir hız sınırı olsaydı, süre kısaldıkça doğruluk da düşmeliydi. Düştü — ama düzgünce değil ve monoton biçimde değil.' },
			{ list: [
				'Değişim başına 150 ms: %100 doğru.',
				'Değişim başına 130 ms: %33 — şans düzeyi.',
				'Değişim başına 100 ms: %25 doğru.',
				'Değişim başına 80 ms: %18 doğru.',
				'Değişim başına 60 ms: %30 doğru.',
				'Değişim başına 45 ms: %48 doğru.'
			] },
			{ p: 'Listenin ortası imzanın kendisidir: 80 ms %18 puan alıyor, sonra 60 ms %30’a ve 45 ms %48’e toparlanıyor. Daha hızlı bir değişimin daha yavaş olandan iyi puan alması açıklanıp geçiştirilecek bir çelişki değildir; bu, zamansal takma adlama, yani araba tekerleği etkisidir. Bir değişim 30 fps’de yaklaşık dört karenin altına yayıldığında, görünür hareketi bir konumdan ötekine basit bir adım olmaktan çıkabilir. Model küçük bir izleme hatası yapmıyor. Ardışık kareler arasındaki bağlama, sistematik olarak yanlış okuyabileceği bir desenle karşı karşıya bırakılıyor.' },
			{ h: 'Rastgele süreler tek rezonansı kırar' },
			{ p: 'Sabit süreler bir rezonans yaratır: her değişim aynı az kareli soruyu sorar. Süreyi rastgeleleştirmek o tek ritmi kırar. Rastgeleleştirilmiş çalışmalarda, 110–170 ms aralığından çekilen süreler x30’da %72 ve x50’de %47 puan aldı; 90–140 ms aralığından çekilen süreler %48 puan aldı; 40–110 ms aralığından çekilen süreler ise %38 puan aldı. Bu rastgele sonuçlar düzgün bir eğriye yumuşatılmadan ölçülmüştür. Her değişim aynı kötü örneklenmiş zamanlamaya denk gelmeden aynı temel sınırı gösterirler.' },
			{ h: 'İzleme yalnızca görürlük değil, bant genişliğidir' },
			{ p: 'Çıkarım şu: izleme, bant genişliğiyle sınırlı bir algıdır. Bir inanç güncellemesinin “bunun nerede olduğunu” kareler boyunca “şimdi nerede” olduğuyla bağlaması gerekir. Kareler arasındaki hareket bu güncellemenin bağlayabileceğinden büyükse kimlik kaybolur. Pikseller yok olmadı. Nesne her bir karede görünmez olmadı. Kaybolan, görünür kareler akışını izlenen tek bir şeye dönüştüren zamansal karşılıktır.' },
			{ quote: 'Kimlik, pikseller yok olduğu için değil; kareler arasındaki hareket, inanç güncellemesinin bağlayabileceğinden büyük olduğu için kaybolur.' },
			{ h: 'Hız neden dürüst zorluk düğmesidir' },
			{ p: 'İşte bu yüzden çıkartma ve uykulu sensör numaraları oyundan kaldırıldı. Algının bozulmuş gibi görünmesini sağlayan kozmetik yollar, bilgi hızını dürüstçe azaltmakla aynı şey değildir. Turbo hızı azaltır: her değişimi, modelin gördüğü saniyede 30 karenin daha azına sıkıştırır ve yukarıdaki deneyler bu sıkıştırmanın bağlamayı tam olarak nerede yok etmeye başladığını gösterir. Bir shell-game satıcısı da aynı dürüst manivelayı kullanır: her tekil an ne kadar görünür kalırsa kalsın, daha hızlı değişimler kullanılabilir daha az zamansal bilgi bırakır.' },
			{ p: 'Yani turbo, cevabı daha bulanık bir resmin içine saklayarak kediyi kandırmıyor. Modeli bir araba tekerleğinin geriye dönüyormuş gibi görünmesi yoluyla kandırıyor: sorulan hareket için çok az zamansal bant genişliği var. Kare hızı bir görüntüleme ayrıntısı değildir. İzleyen bir model için kare hızı, bilgi bant genişliğidir — ve bu ölçümlerde bant genişliği, 900/900 ile değişimi tamamen kaybetmek arasındaki farktır.' }
		]
	}
};

export default post;
