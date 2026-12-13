import type { BlogPost } from '../types';

const post: BlogPost = {
	slug: 'how-the-cat-sees',
	date: '2026-10-27',
	tags: ['ai', 'vision', 'recurrent', 'kedi'],
	game: 'kedi',
	en: {
		title: 'How a 27K-parameter cat tracks the cup: pixels in, belief out',
		desc: 'Kedi-27K guesses the toy’s cup from a 64×32 grayscale camera at 30 fps. It gets no game state — here is how it still reaches 900/900.',
		body: [
			{ p: 'The shell game is rigged against the model in every fair way imaginable. Kedi-27K never receives the game state: no cup positions, no swap events, not even which cup started with the toy. Its only input is a fixed “cat camera” rendering the tabletop into a 64×32 grayscale frame, thirty times per second of game time, with frames identical to the previous one dropped.' },
			{h: 'Localize once, then track forever'},
			{ p: 'The round structure makes the task solvable. During the hide, all cups lift and the toy sits visible on the mat for a moment. The model’s convolutional stack (frame plus difference to the previous frame, three conv layers) localizes the toy into a belief over the three slots. After the cups come down, each swap is a visible motion: the recurrent part predicts a 3×3 transition matrix for that frame and updates the belief multiplicatively, b_t ∝ (b_{t-1} · T_t) ⊙ exp(e_t). The toy never needs to be seen again — the cups carry the information.' },
			{ h: 'Three honesty checks' },
			{ list: [
				'Blank camera in, ~uniform probabilities out (29.5–36.1%): with no pixels there is no hidden preference.',
				'Mirror every frame left-to-right and the answer mirrors too (240/240): the prediction is a function of where things are in the image.',
				'Erase the toy from every frame after the hide — pixels and shadow gone — and it is still right (135/135): it tracks the cups, not the toy.'
			] },
			{ p: 'We also ran the leak hunt properly: truncate the feed right after the hide and the model keeps answering the hide slot (46% against the final slot); show only the final resting frame and accuracy collapses to chance (35%). With shuffled post-hide frames it drops to ~49%. In other words, remove the motion and there is no answer left to find — because the answer was never in a single frame, it is in the trajectory.' },
			{ h: 'Why 900/900 on the grid' },
			{ p: 'Training data was rendered by the exact same three.js scene in headless Chrome: 2,003 rounds, 561,703 frames, with speed, swap count, swap style and lighting randomized. Held-out rounds (never trained on, never used for checkpoint selection) score 240/240 random rounds and 900/900 across the swaps × speed grid, from 0 swaps all the way to 30 swaps at 164 ms per swap. A swap lasts at least ~5 camera frames, the cups move continuously and never teleport — tracking identities through that motion is exactly what the belief update is for.' },
			{ quote: 'Remove the motion and there is no answer left to find — the answer lives in the trajectory.' },
			{ p: 'The cat only works in this scene, with this camera. Change the cups, the light or the angle and it is blind — that fragility is the honest price of 27,044 parameters. And at the new turbo level (random 110–170 ms per swap) the camera starts skipping frames, the trajectory tears, and the cat finally misses often enough to make the game fun.' }
		]
	},
	tr: {
		title: '27K parametreli kedi bardağı nasıl takip ediyor: girdi piksel, çıktı inanç',
		desc: 'Kedi-27K, oyuncağın hangi bardakta olduğunu 30 fps 64×32 gri kameradan tahmin ediyor. Oyun durumu verilmiyor — 900/900’ü nasıl tutturduğunu anlatıyoruz.',
		body: [
			{ p: 'Bardak oyunu, akla gelebilecek her adil yolla modelin aleyhine kurulmuş. Kedi-27K’ya oyun durumu hiç verilmiyor: bardak konumları yok, değişim olayları yok, oyuncağın hangi bardakla başladığı bile yok. Tek girdisi, masayı oyun zamanında saniyede otuz kez 64×32 gri bir görüntüye çeviren sabit bir “kedi kamerası”; bir öncekinin aynısı olan kareler atlanıyor.' },
			{ h: 'Bir kez yerini bul, sonra sonsuza dek izle' },
			{ p: 'Tur yapısı görevi çözülebilir kılıyor. Saklama sırasında tüm bardaklar kalkıyor ve oyuncak bir süre masada görünür oluyor. Modelin evrişim katmanı (kare + önceki kareyle farkı, üç katman) oyuncağı üç slot üzerindeki bir inanca yerleştiriyor. Bardaklar inince her değişim görünür bir hareket oluyor: tekrarlayan kısım o kare için 3×3 bir geçiş matrisi öngörüp inancı çarpımsal olarak güncelliyor, b_t ∝ (b_{t-1} · T_t) ⊙ exp(e_t). Oyuncağın bir daha görülmesine gerek yok — bilgi bardaklarda taşınıyor.' },
			{ h: 'Üç dürüstlük kontrolü' },
			{ list: [
				'Boş kamera → kabaca tekdüze olasılıklar (%29,5–%36,1): piksel yoksa gizli bir tercih de yok.',
				'Her kareyi soldan sağa aynalayın, cevap da aynalanıyor (240/240): tahmin, görüntüde neyin nerede olduğunun fonksiyonu.',
				'Saklamadan sonra oyuncağı her kareden silin — pikselleri ve gölgesiyle — yine doğru biliyor (135/135): oyuncağı değil bardakları izliyor.'
			] },
			{ p: 'Sızıntı arayışını da düzgünce yaptık: akışı saklamanın hemen sonrasında kesin, final slota karşı doğruluk %46’ya düşüyor (saklama slotuna göre %100); sadece son hareketsiz kareyi gösterin, doğruluk şansa çöküyor (%35). Saklama sonrası karelerin sırasını karıştırın, ~%49’a iniyor. Yani hareketi kaldırdığınızda bulunacak cevap kalmıyor — çünkü cevap tek bir karede hiç olmadı, cevap yörüngede.' },
			{ h: 'Izgara neden 900/900?' },
			{ p: 'Eğitim verisi headless Chrome’da tam olarak aynı three.js sahnesiyle render edildi: 2.003 tur, 561.703 kare; hız, değişim sayısı, değişim tarzı ve ışık rastgele. Ayrı tutulan turlar (hiç eğitimde görülmedi, checkpoint seçiminde de kullanılmadı) rastgele turlarda 240/240, değişim × hız ızgarasında 0 değişimden değişim başına 164 ms’de 30 değişime kadar 900/900 tutturuyor. Bir değişim en az ~5 kamera karesi sürüyor, bardaklar sürekli hareket ediyor ve ışınlanmıyor — kimlikleri bu hareketin içinden takip etmek, inanç güncellemesinin ta kendisi için var.' },
			{ quote: 'Hareketi kaldırdığınızda bulunacak cevap kalmıyor — cevap yörüngede yaşıyor.' },
			{ p: 'Kedi yalnızca bu sahnede, bu kamerayla çalışıyor. Bardakları, ışığı ya da açıyı değiştirin, kör olur — bu kırılganlık, 27.044 parametrenin dürüst bedeli. Yeni turbo seviyesinde (rastgele 110–170 ms/değişim) kamera kare kaçırmaya başlıyor, yörünge yırtılıyor ve kedi nihayet oyunu eğlenceli kılacak kadar sık yanılıyor.' }
		]
	}
};

export default post;
