// Destination guides, one page each at /destinations/[slug].
// Copy comes from the original himalayanholidays.com.pk region pages (lightly edited);
// practical details date from that site and are worth re-checking before travel.

export type RegionKey = 'northern' | 'nwfp' | 'punjab' | 'sindh' | 'baluchistan';

export type Destination = {
  slug: string;
  region: RegionKey;
  name: string;
  /** Old page name on the live site — redirected to the new route */
  legacyPage: string;
  /** One-line hero summary */
  summary: string;
  /** Optional photo; falls back to the region's image */
  image?: string;
  /** Credit for `image` (Wikimedia Commons photos need attribution) */
  photo?: { caption: string; author: string; license: string; source: string };
  facts?: { label: string; value: string }[];
  intro: string[];
  /** Places to see; `text` may be omitted for name-only listings */
  highlights?: { title: string; text?: string }[];
  /** Practical info and background — getting there, where to stay, what to buy… */
  info?: { title: string; text: string }[];
  /** Names of related entries in PROGRAMS */
  programs?: string[];
};

export const DESTINATIONS: Destination[] = [
  /* ------------------------------------------------------------ Northern Areas */
  {
    slug: 'skardu-valley', region: 'northern', name: 'Skardu Valley', legacyPage: 'northern_skarduvalley.html',
    image: 'dest-skardu-valley.jpg',
    photo: { caption: 'Skardu and the Indus in autumn', author: 'Vasiq Eqbal', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:An_autumnal_view_of_Skardu%27s_skyline.jpg' },
    summary: 'Capital of Baltistan — “Little Tibet” — set against the great peaks of the Karakoram.',
    facts: [
      { label: 'Altitude', value: '2,438 m' },
      { label: 'Season', value: 'April – October' },
      { label: 'Temperature', value: '8 – 27 °C' },
      { label: 'From Gilgit', value: '241 km by road' },
    ],
    intro: [
      'Skardu, capital of Baltistan, is perched 2,438 meters above sea level against the backdrop of the great peaks of the Karakoram range. The flight from Islamabad is full of thrills and is often regarded as the highlight of the visit: after following the Gilgit air route, the plane turns right and flies over the gorge of the Indus river, with enormous rock faces rising on either side.',
      'Baltistan is known as “Tibet-e-Khurd” or Little Tibet, since its way of life reflects that of the roof of the world and the land of Lamas. It borders China’s Xinjiang province and Kashmir.',
      'Apart from its incomparable cluster of mountain peaks and glaciers, Baltistan’s five valleys — Shigar, Skardu, Khaplu, Rondu and Kharmang — are noted for their luscious peaches, apricots, apples and pears. Skardu’s historic Kharpocho Fort was built by Ali Sher Khan Anchan, who ruled from Ladakh to Chitral until the end of the 16th century.',
    ],
    highlights: [
      { title: 'The Buddhist Rock', text: 'The only surviving rock with Buddhist carvings in Skardu, located on the Sadpara road.' },
      { title: 'Lovely Lakes', text: 'Upper Kachura Lake, Kachura Lake (29 km) and Sadpara Lake (8 km) are famous for fishing and boating.' },
      { title: 'Shigar Valley', text: '32 km by jeep from Skardu — the gateway to the great peaks of the Karakoram, Gasherbrum and K-2.' },
      { title: 'Khaplu Valley', text: 'The beautiful valley of the Shyok river, 103 km from Skardu, home to Masherbrum, Saltoro, Sia Gangri, K-6 and K-7.' },
    ],
    info: [
      { title: 'By air', text: 'PIA flies from Islamabad to Skardu, weather permitting — one of the most spectacular flights in the world.' },
      { title: 'By road', text: 'A 241 km road connects Gilgit to Skardu. The journey takes 6 to 8 hours.' },
      { title: 'Where to stay', text: 'Skardu has a range of reasonably priced hotels, and there are government rest houses at Skardu, Sadpara Lake, Shigar Valley, Khaplu and Kachura Lake.' },
      { title: 'What to buy', text: 'Baltistan is known for “pattu”, a hand-woven woollen cloth for jackets and coats. Skardu’s bazaar also sells colorful, intricately embroidered “chugas” (Balti gowns) and wooden spoons.' },
    ],
    programs: ['K-2 Base Camp Trek', 'Deosai & Fairy Meadows'],
  },
  {
    slug: 'gilgit-valley', region: 'northern', name: 'Gilgit Valley', legacyPage: 'northern_gilgitvalley.html',
    image: 'dest-gilgit-valley.jpg',
    photo: { caption: 'The Gilgit river and Gilgit city', author: 'Ahmed Zohair', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:River_Gilgit_and_the_Gilgit_City.jpg' },
    summary: 'A town of spectacular scenery, trout streams and free-style polo at the heart of the Northern Areas.',
    facts: [
      { label: 'Altitude', value: '1,454 m' },
      { label: 'Peak season', value: 'May – October' },
      { label: 'May', value: '16 – 33 °C' },
      { label: 'September', value: '11 – 28 °C' },
    ],
    intro: [
      'At an elevation of 1,454 meters lies the Gilgit Valley. The quaint little town of Gilgit has spectacular scenic beauty. The peak tourist season is from May to October, though visitors come all year round.',
      'In May temperatures range from a minimum of 16 °C to a maximum of 33 °C; in September, from 11 °C to 28 °C.',
    ],
    highlights: [
      { title: 'Kargah Buddha', text: 'A beautiful 7th-century rock carving of the Buddha at the mouth of the Kargah Nullah, 10 km from Gilgit town.' },
      { title: 'Taj Mughal Monument', text: 'A victory monument built around 700 years ago, a 30 km jeep drive from Gilgit.' },
      { title: 'Gilgit River Suspension Bridge', text: 'At 182 meters long and 2 meters wide, one of the longest suspension bridges in Asia — room for one jeep at a time.' },
      { title: 'Sher Qilla', text: '40 km from Gilgit, on a trekking route linking with the Nathar valley. Trout fishing in the Sher Qilla Nullah and a small lake.' },
      { title: 'Gahkuch', text: 'Headquarters of Ghizar District and gateway to the Iskoman valley — ideal for trekking, fishing and duck shooting in season.' },
      { title: 'Naltar Valley', text: 'Three hours’ drive from Gilgit: lush alpine forest, small lakes and glaciers, trout fishing and a ski slope.' },
    ],
    info: [
      { title: 'Polo', text: 'Polo, which local people claim originated here, is Gilgit’s favorite sport — a more rugged, free-style version than the game played in the plains. The tournament held from 1st to 7th November is a festive occasion that draws many visitors.' },
      { title: 'Angling', text: 'The streams and lakes of Gilgit are full of trout — at Kargah Nullah (10 km), Singal (56 km), Gakuch (73 km) and Phander (117 km). Fishing permits are issued by the Fisheries department in Gilgit.' },
      { title: 'Trekking & hiking', text: 'Trekking in the mountains and valleys around Gilgit is allowed in the “open zone”, which stops short of the Line of Control and the Afghan border.' },
      { title: 'Mountaineering', text: 'Towering peaks surround Gilgit. Mountaineering permits are issued by the Ministry of Tourism in Islamabad.' },
    ],
    programs: ['Gilgit Baltistan Naran Tour'],
  },
  {
    slug: 'hunza-valley', region: 'northern', name: 'Hunza Valley', legacyPage: 'northern_hunzavalley.html',
    image: 'dest-hunza-valley.jpg',
    photo: { caption: 'The Hunza valley', author: 'FaizanAhmad', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Hunza_Valley_HDR.jpg' },
    summary: 'Poplar-lined fields and fairy-tale forts beneath the snows of Rakaposhi.',
    facts: [
      { label: 'Altitude', value: '2,438 m' },
      { label: 'Season', value: 'May – October' },
      { label: 'May', value: '14 – 27 °C' },
      { label: 'Language', value: 'Burushaski' },
    ],
    intro: [
      'Visitors to Hunza are overwhelmed by its rugged charm — the fragrant breeze singing through graceful poplar trees and the velvet-green carpet of wheat fields, set against snow-covered mountains.',
      'Situated at an elevation of 2,438 meters, Hunza’s tourist season runs from May to October. May temperatures range from 14 °C to 27 °C; by October they fall to between 0 °C and 10 °C.',
      'Most of the people of Hunza are Ismaili Muslims, followers of His Highness the Aga Khan. The local language is Burushaski, and Urdu and English are widely understood.',
    ],
    highlights: [
      { title: 'Karimabad', text: 'The capital of Hunza offers an awe-inspiring view of Rakaposhi (7,788 m), whose snows glitter in the moonlight in an atmosphere at once ethereal and sublime.' },
      { title: 'Baltit Fort', text: 'The fairy-tale castle above Karimabad is a Hunza landmark built about 600 years ago. Stilted on massive legs, its wooden bay windows look out over the valley.' },
    ],
    info: [
      { title: 'Mountaineering & hiking', text: 'Hunza is ideal for mountaineering, trekking and hiking. Special permits are required for mountaineering.' },
    ],
    programs: ['Upper Hunza Trek', 'Rakaposhi Hunza Base Camp', 'Karakoram Highway'],
  },
  {
    slug: 'karakoram-highway', region: 'northern', name: 'Karakoram Highway', legacyPage: 'northern_karakorumh.html',
    image: 'dest-karakoram-highway.jpg',
    photo: { caption: 'The Karakoram Highway', author: 'Saadzafar91', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:The_beautiful_Karakoram_Highway.jpg' },
    summary: 'The “Eighth Wonder of the World” — 805 km from the plains to the Chinese frontier.',
    facts: [
      { label: 'Length', value: '805 km' },
      { label: 'Highest point', value: 'Khunjerab Pass, 4,733 m' },
      { label: 'Starts', value: 'Havelian, 100 km from Islamabad' },
      { label: 'Built over', value: '15 years' },
    ],
    intro: [
      'The Karakoram Highway, an all-weather road connecting Rawalpindi/Islamabad with China’s Xinjiang province, runs through the Northern Areas.',
      'The 805 km metalled road starts from Havelian, 100 km from Islamabad, and winds through Abbottabad, Mansehra, Thakot, Besham, Pattan, Sazin, Chilas, Gilgit and Hunza to the Chinese frontier across the 4,733 meter Khunjerab Pass.',
      'Built by Pakistan Army engineers together with Chinese experts and technicians, the road has been described as a marvel of civil engineering and even as “The Eighth Wonder of the World”.',
      'Completed in 15 years, it was forced through some of the world’s toughest terrain. It not only opened the Northern Areas to trade and travel, but gives easy access to regions once reachable only by jeep or goat tracks.',
    ],
    programs: ['Karakoram Highway'],
  },
  {
    slug: 'indus-karakoram-highway', region: 'northern', name: 'Indus & Karakoram Highway', legacyPage: 'northern_IndusKarakorumHighway.html',
    image: 'dest-indus-karakoram-highway.jpg',
    photo: { caption: 'The Indus near Chilas', author: 'Ahmedomair', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Indus_River_near_Chilas_in_Gilgit-Baltistan.jpg' },
    summary: 'Along the great river that gave the subcontinent its name — and much of its history.',
    intro: [
      'It roared and spread itself, but it never hurt! If time were called upon to tell a story, it would perhaps choose the banks of the river Indus to do so. Here the history of the subcontinent can be traced, both chronologically and historically.',
    ],
    highlights: [
      { title: 'The legends', text: 'Early Tibetans believed this forceful river guarded the frontiers of India, rising near Lake Mansarovar in Tibet. Four rivers were said to flow from animal mouths there — the Brahmaputra from a horse’s, the Indus from a lion’s, the Ganga from an elephant’s and the Karnali from a peacock’s.' },
      { title: 'The name “Indus”', text: 'The Indus takes its name from the Sanskrit “Sindhu”, meaning a large body of water. In Greek it became “Sinthos” and in Latin “Sindus”. The Rig Veda refers to the “Sapta Sindhu” — seven rivers including the Indus, its five tributaries and the Saraswati.' },
      { title: 'The Indus Valley civilization', text: 'The civilization offers clues to pre-Vedic life. Its legacies include architecture, town planning, seals, the famous dancing-girl figurine, and the still-undeciphered Indus script that continues to challenge scholars.' },
      { title: 'Crossing the river', text: 'Alexander the Great crossed the Indus in the 4th century BC near Attock, where Akbar later built a fort when the river in spate delayed his crossing. Sher Shah Suri’s Grand Trunk Road also crossed the Indus near Attock.' },
    ],
    programs: ['Karakoram Highway', 'Indus River Boat Safari'],
  },
  {
    slug: 'kaghan-valley', region: 'northern', name: 'Kaghan Valley', legacyPage: 'northern_kaghanvalley.html',
    image: 'dest-kaghan-valley.jpg',
    photo: { caption: 'Lulusar Lake, near Naran', author: 'irfan muhammad', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Lulusar_Lake,_Naran,_KPK,_Pakistan.JPG' },
    summary: 'A pristine Himalayan hideaway of lakes, waterfalls and glaciers, rising to the Babusar Pass.',
    facts: [
      { label: 'Length', value: '155 km' },
      { label: 'Altitude', value: '2,134 – 4,173 m' },
      { label: 'Best time', value: 'May – September' },
      { label: 'Gateway', value: 'Balakot' },
    ],
    intro: [
      'A holiday in the Kaghan Valley, the Himalayan hideaway north-east of the Hazara district, is an unforgettable experience. Its mountains, dales, lakes, waterfalls, streams and glaciers are still in an unbelievably pristine state — an unspoiled paradise.',
      'The valley extends for 155 km, rising from an elevation of 2,134 meters to its highest point, the Babusar Pass, at 4,173 meters.',
    ],
    highlights: [
      { title: 'Shogran', text: 'The first stop, 34 km from Balakot at 2,362 meters above sea level.' },
      { title: 'Kaghan', text: 'The little village that gives the valley its name, 61 km from Balakot — a chance to stretch your legs.' },
      { title: 'Naran', text: '23 km beyond Kaghan, the base for the whole valley, with access to picturesque lakes, valleys and peaks.' },
      { title: 'Fishing', text: 'Brown trout and mahseer are stocked in the pure waters; the trout of the Kunhar river is considered among the best in South Asia.' },
    ],
    info: [
      { title: 'Best time to visit', text: 'Kaghan is at its best from May to September. From mid-July to the end of September the road beyond Naran is open right up to the Babusar Pass.' },
      { title: 'How to get there', text: 'Drive to Abbottabad (122 km from Islamabad, 217 km from Peshawar), then 72 km on to Balakot, the gateway to the valley. At Balakot, switch to a jeep for the drive up to Kaghan.' },
    ],
    programs: ['Kaghan-Naran Valley One Week Tour', 'Gilgit Baltistan Naran Tour'],
  },

  /* ---------------------------------------------------------------------- NWFP */
  {
    slug: 'peshawar', region: 'nwfp', name: 'Peshawar', legacyPage: 'nwfp_peshawar.html',
    image: 'dest-peshawar.jpg',
    photo: { caption: 'Old houses in Qissa Khwani Bazaar', author: 'franek2', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Qissa_Khwani_Bazaar,_Peshawar,_Pakistan_-_panoramio_-_franek2.jpg' },
    summary: 'The “city of flowers” — a frontier town on the crossroads of history.',
    intro: [
      'Peshawar takes its name from the Sanskrit “Pushpapura”, meaning the city of flowers — its flowers were mentioned even in the memoirs of the Mughal Emperor Babur.',
      'Alexander’s legions were held up here in 327 B.C. for forty days at a fort at Pushkalavati (lotus city), near Charsadda. Babur marched through the Khyber Pass in 1526 to conquer South Asia and found the Mughal Empire.',
      'The Khyber Pass and the valley have resounded to the tramp of marching feet as successive armies came down this crossroad of history — a pathway of commerce, migration and invasion by Aryans, Scythians, Persians, Greeks, Bactrians, Kushans, Huns, Turks, Mongols and Mughals.',
      'Peshawar is now, as always, very much a frontier town, where formality gives way to a free and easy style, a firm handclasp and a straight but friendly look.',
    ],
    highlights: [
      { title: 'Mohabbat Khan Mosque', text: 'The finest surviving Mughal mosque in Peshawar, built in 1670 A.D. by Mohabbat Khan, governor under Shah Jahan and Aurangzeb.' },
      { title: 'Bala Hisar Fort', text: 'The mighty fort on the approaches to the city, originally built by Babur in 1526–30 and rebuilt in its present form by the Sikh governor Hari Singh Nalwa in the 1830s.' },
      { title: 'Peshawar Museum', text: 'Housed in an imposing British-era building, with some of the finest Gandhara sculpture anywhere, alongside tribal, Muslim-period and ethnographic galleries.' },
      { title: 'Sethi Houses', text: 'Richly decorated merchant houses in Mohallah Sethian, with carved wooden doors, balconies, and mirrored and painted rooms.' },
      { title: 'Qissa Khwani Bazaar', text: 'The “storytellers’ bazaar”, where travellers were once regaled with tales in the evening — now full of fruit stalls and famous Peshawari kebabs and tikkas sizzling on hot coals.' },
    ],
    info: [
      { title: 'The old city', text: 'Until the mid-1950s Peshawar was enclosed by a city wall with sixteen gates. The old houses, of unbaked brick set in wooden frames against earthquakes, have beautifully carved doors and ornamental wooden balconies.' },
      { title: 'Bazaars', text: 'Beyond Qissa Khwani lies the coppersmiths’ bazaar, its engraved jars, bowls and plates piled up like treasure. Other famous bazaars include the Khyber, Bird, Meena, Jewellery and Mochilara (shoemakers’) bazaars.' },
      { title: 'New Peshawar', text: 'Across the railway line lies the Cantonment — a spacious, tree-lined township of wide roads, lawns and single-storey houses built by the British.' },
    ],
  },
  {
    slug: 'khyber-pass', region: 'nwfp', name: 'Khyber Pass', legacyPage: 'nwfp_khyberpass.html',
    image: 'dest-khyber-pass.jpg',
    photo: { caption: 'Bab-e-Khyber, gateway to the Khyber Pass', author: 'Muhammad Imran Saeed', license: 'CC BY 2.5', source: 'https://commons.wikimedia.org/wiki/File:Bab-e-Khyber.jpg' },
    summary: 'The legendary gateway through the Sulaiman Hills to Afghanistan.',
    facts: [
      { label: 'Starts', value: 'Jamrud Fort, 18 km from Peshawar' },
      { label: 'Border', value: 'Torkham, 58 km' },
      { label: 'Narrowest point', value: '16 m' },
      { label: 'Khyber Railway', value: '42 km to Landi Kotal' },
    ],
    intro: [
      'The prime attraction of the region is the Khyber Pass, in the Sulaiman Hills that form Pakistan’s western barrier. The hills dip here, leaving a passage sometimes as broad as 1½ km and sometimes as narrow as 16 meters. The pass begins near Jamrud Fort, 18 km from Peshawar, and runs to the border at Torkham, 58 km away.',
    ],
    highlights: [
      { title: 'Jamrud Fort', text: 'Set amongst low stony hills capped with pickets manned by the Khyber Rifles.' },
      { title: 'Ali Masjid', text: 'A fort bearing the insignia of the regiments that have served in the Khyber.' },
      { title: 'Sphola Stupa', text: 'A Buddhist-period site along the route.' },
      { title: 'Landi Kotal Bazaar', text: 'On the way to the border post at Torkham.' },
    ],
    info: [
      { title: 'How to get there', text: 'Travel by road from Peshawar via Jamrud Fort — or take the legendary Khyber Railway on its 42 km, 3½ hour journey to Landi Kotal.' },
    ],
  },
  {
    slug: 'swat-valley', region: 'nwfp', name: 'Swat Valley', legacyPage: 'nwfp_swatvalley.html',
    image: 'dest-swat-valley.jpg',
    photo: { caption: 'Kalam, Swat in winter', author: 'M. Hamza Shahab', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:9_Kalam_Valley,_Swat.jpg' },
    summary: 'The ancient “garden” — rushing rivers, orchards and the cradle of Gandhara Buddhism.',
    facts: [
      { label: 'Area', value: '10,360 sq km' },
      { label: 'Season', value: 'All year round' },
      { label: 'Temperature', value: '7 – 21 °C' },
      { label: 'Main town', value: 'Saidu Sharif' },
    ],
    intro: [
      'The Valley of Swat, with its rushing torrents, lakes, fruit-laden orchards and flower-bedecked slopes, is idyllic. It has a rich history: ancient Hindu epics describe it as “Udayana” (the garden), and Alexander of Macedon fought some of his major battles here before crossing to the plains.',
      'Swat was once the cradle of Buddhism, where more than 1,400 monasteries flourished. It was a hub of the Gandhara school of sculpture — a blend of Graeco-Roman style and local Buddhist tradition.',
    ],
    highlights: [
      { title: 'Saidu Sharif', text: 'The main town of the valley, with a museum housing most of the archaeological finds excavated in the area.' },
    ],
  },
  {
    slug: 'chitral-kalash', region: 'nwfp', name: 'Chitral – Kafir Kalash', legacyPage: 'nwfp_chitral_kafir.html',
    image: 'dest-chitral-kalash.jpg',
    photo: { caption: 'The Kalash valleys', author: 'Akhtar Hassan', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Kalasha_Valleys_Pakistan.jpg' },
    summary: 'Beneath Tirich Mir, the valleys of the Kalash people and their ancient traditions.',
    facts: [
      { label: 'Tirich Mir', value: '7,705 m' },
      { label: 'Flight', value: '50 min from Peshawar' },
      { label: 'Kalash valleys', value: '≈ 40 km from Chitral' },
    ],
    intro: [
      'A 50-minute flight from Peshawar takes you to the north-western extremity of Pakistan and the exotic valley of Chitral, towered over by the majestic 7,705 meter Tirich Mir.',
      'In three narrow valleys about 40 km from Chitral town live the Kalash people, known the world over for their ancient traditions and their love of dance and music.',
    ],
    highlights: [
      { title: 'Tirich Mir', text: 'At 7,705 meters, the highest peak of the Hindukush, towering over the Chitral valley.' },
      { title: 'The Kalash valleys', text: 'Three narrow valleys — home to the Kalash, with their distinctive festivals, dress, dance and music.' },
    ],
    info: [
      { title: 'Activities', text: 'Chitral is popular for trekking and mountaineering, and has facilities for trout fishing and several sulphur springs.' },
      { title: 'Where to stay', text: 'There are a number of hotels in Chitral town.' },
      { title: 'How to get there', text: 'Fly from Peshawar (about 50 minutes, weather permitting) or travel by road.' },
    ],
  },

  /* -------------------------------------------------------------------- Punjab */
  {
    slug: 'lahore', region: 'punjab', name: 'Lahore', legacyPage: 'punjab_lahore.html',
    image: 'dest-lahore.jpg',
    photo: { caption: 'Badshahi Mosque', author: 'Fassifarooq', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Badshahi_Mosque_Lahore,_Pakistan_1.jpg' },
    summary: 'The Mughal “show-window” of Pakistan and its cultural heart.',
    facts: [
      { label: 'Age', value: '≈ 2,000 years' },
      { label: 'Mughal heyday', value: 'From c. 1525 A.D.' },
      { label: 'Wagah border', value: '24 km east' },
      { label: 'Harappa', value: '204 km south' },
    ],
    intro: [
      'Legend has it that Lahore was founded by the two sons of Lord Rama about 4,000 years ago; historically, the city is about 2,000 years old.',
      'Lahore is the second-largest city in Pakistan and the capital of Punjab. Apart from being the cultural and academic center of the country, it is the Mughal “show-window” of Pakistan — for 200 years from about 1525 A.D. it was a thriving cultural center of the great Mughal Empire.',
    ],
    highlights: [
      { title: 'Royal Fort', text: 'Mostly built around 1566 A.D. by Akbar the Great, on the site of a mud fort recorded in 1021 A.D. Its famous Sheesh Mahal, the palace of mirrors, is in the north-east corner.' },
      { title: 'Shalimar Gardens', text: 'Laid out by Shah Jahan in 1642 A.D. in classic Mughal style, walled with watch-towers at the corners. Three of the original seven terraces survive, covering about 42 acres.' },
      { title: 'Badshahi Mosque', text: 'Built entirely of sandstone by Aurangzeb in just two and a half years and completed in 1674 A.D. Its courtyard, 161.5 × 160.6 meters, is one of the largest in the world.' },
      { title: 'Minar-e-Pakistan', text: 'A 60 meter blend of Mughal and modern architecture in Iqbal Park, marking the 1940 resolution that called for a separate homeland for the Muslims of the subcontinent.' },
      { title: 'Wazir Khan Mosque', text: 'Off the Kashmiri Bazaar in the old city, reputedly the most beautiful mosque in the subcontinent — a marvel of tile work and arabesque painting.' },
      { title: 'Tomb of Emperor Jahangir', text: 'Across the river Ravi, a majestic structure of red sandstone and marble; the marble cenotaph is inlaid with floral designs and the 99 attributes of God.' },
      { title: 'Lahore Museum', text: 'On the Mall, with fine Mughal and Sikh woodwork and a large collection of paintings from the Mughal, Sikh and British periods.' },
      { title: 'Anarkali Bazaar', text: 'The most fascinating of the city’s bazaars, full of leather ware, embroidered garments, glass bangles, gold and silver jewellery and silks.' },
    ],
    info: [
      { title: 'Getting there', text: 'Lahore is linked to the rest of the country by air, rail and road, and lies on the Grand Trunk Road built by Sher Shah Suri in the 16th century. The border crossing to India is at Wagah, about 24 km east.' },
      { title: 'Parks', text: 'Bagh-e-Jinnah, Gulshan-e-Iqbal Park, Model Town Park and others offer play areas, mini zoos, aviaries and boating lakes.' },
      { title: 'Day trips', text: 'Changa Manga, a man-made forest with a lake and miniature railway (68 km); Jallo Park (28 km); Jahangir’s Hiran Minar; and the archaeological site of Harappa, 204 km south.' },
    ],
    programs: ['Indus Harappa Civilization'],
  },
  {
    slug: 'multan', region: 'punjab', name: 'Multan', legacyPage: 'punjab_multan.html',
    image: 'dest-multan.jpg',
    photo: { caption: 'Tomb of Shah Rukn-e-Alam', author: 'Junaidali88z', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Shah_Rukn-e-Alam_Tomb.jpg' },
    summary: 'The city of saints — shrines, blue tile work and 2,500 years of history.',
    intro: [
      'A famous Persian couplet speaks of Multan’s four “gifts” — dust, heat, beggars and graveyards. That has changed: the city and its district have been transformed into a green, fertile and increasingly industrial area, with its own charm, culture and crafts.',
      'The origin of the name is obscure, as is the date of its founding. Hiuen Tsang called it Mulosanpulu, and Alberuni called it Multana, which ultimately became Multan.',
    ],
    highlights: [
      { title: 'Multan Fort', text: 'Built on a mound once separated from the city by the old bed of the Ravi. When intact its walls ran 6,600 ft with 46 bastions; the highest point gives a panoramic view of the city.' },
      { title: 'Shrine of Bahauddin Zakariya', text: 'The mausoleum of one of the foremost scholars of Islam, born in 1170 A.D. and taught in Baghdad by Sheikh Shahabuddin Suhrawardi. The saint built it himself.' },
      { title: 'Tomb of Shah Rukn-e-Alam', text: 'The grandson of Bahauddin Zakariya lies near the main gate of the fort, beneath one of the largest domes in the world — an Aga Khan Award-winning restoration.' },
      { title: 'Shrine of Shah Shams Sabzwari', text: 'Near the Aam Khas garden, the shrine of the saint who died in 1276 A.D., built by his grandson in 1330 A.D.' },
    ],
    info: [
      { title: 'History', text: 'Multan was probably the city of the Malli, which Alexander stormed around 326 B.C. and where he was wounded. It was ruled by the Mauryas, Kushans and White Huns, conquered by Muhammad bin Qasim in 712 A.D., and remained an outpost of Islam in the subcontinent for three centuries. Under the Mughals (1528–1748) it was known as Dar-ul-Aman, the abode of peace; it later passed to the Afghans, the Sikhs and, in 1849, the British.' },
      { title: 'The old city', text: 'The walled city has six gates — Lohari, Pak, Bohar, Delhi, Haram and Daulat — and narrow, colorful bazaars full of local handicrafts.' },
      { title: 'Mosques', text: 'Among the finest are the Wali Muhammad Mosque (1758) and Phulhatt Mosque in Chowk Bazaar, the Baqarabad Mosque (1720) and the beautiful Eidgah Mosque (1735).' },
      { title: 'Festivals', text: 'Religious festivals in Multan are a mixture of devotion and celebration. An annual Urs is held at every shrine — the best known being those of Shah Rukn-e-Alam, Bahauddin Zakariya and Shah Shams Sabzwari.' },
    ],
  },
  {
    slug: 'bahawalpur', region: 'punjab', name: 'Bahawalpur', legacyPage: 'punjab_bahawalpur.html',
    image: 'dest-bahawalpur.jpg',
    photo: { caption: 'Noor Mahal', author: 'Noman Ilahi', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Noor_Mahal,_Bahwalpur.jpg' },
    summary: 'The former princely state of the Abbasi Nawabs, on the edge of the Cholistan desert.',
    facts: [
      { label: 'Abbasi rule', value: '1748 – 1954' },
      { label: 'Uch Sharif', value: '75 km' },
      { label: 'Cholistan', value: '30 km' },
      { label: 'Language', value: 'Saraiki' },
    ],
    intro: [
      'The state of Bahawalpur was founded by Nawab Bahawal Khan Abbasi I, and the Abbasi family ruled it for more than 200 years, from 1748 to 1954. During the rule of the last Nawab, Sir Sadiq Muhammad Khan Abbasi V, the state merged with Pakistan.',
      'Formerly the state capital, Bahawalpur is now a divisional headquarters and an important market center on the crossroads between Peshawar, Lahore, Quetta and Karachi. Saraiki is the local language; Urdu, Punjabi and English are widely understood.',
    ],
    highlights: [
      { title: 'Central Library', text: 'A building of fine architecture whose foundation stone was laid in 1924; one of the best libraries in Pakistan, with a vast collection of books and rare manuscripts.' },
      { title: 'Bahawalpur Museum', text: 'Coins, medals and stamps of the former state, manuscripts, wood carving, camel-skin paintings and stone carvings from the Islamic and pre-Islamic periods.' },
      { title: 'Zoological Garden', text: 'One of the best zoos in the country, spread over 25 acres, with animals and birds of the region, an aquarium and a natural history museum.' },
      { title: 'Jamia Masjid Al-Sadiq', text: 'Built by Nawab Sadiq Muhammad Khan Abbasi V on a raised platform, it can hold 50,000 worshippers during Eid.' },
      { title: 'Shrine of Muluk Shah', text: 'The shrine of a popular saint in the city, visited by devotees every Thursday and on festival days, with a small annual fair.' },
      { title: 'Uch Sharif', text: 'An ancient town 75 km away, believed to date back to 500 B.C. and possibly visited by Alexander. Famous shrines include those of Bahawal Haleem, Jalaluddin Surkh Bukhari, Makhdoom Jahanian Jahangasht and Bibi Jawindi.' },
    ],
    programs: ['Cholistan Desert Camel Safari'],
  },
  {
    slug: 'cholistan', region: 'punjab', name: 'Cholistan', legacyPage: 'punjab_cholistan.html',
    image: 'dest-cholistan.jpg',
    photo: { caption: 'Derawar Fort', author: 'Fassifarooq', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Derawar_Fort,_Bahawalpur_I.jpg' },
    summary: 'The “Rohi” — a vast desert of dunes and forts, best explored by camel.',
    facts: [
      { label: 'Area', value: '16,000 sq km' },
      { label: 'From Bahawalpur', value: '30 km' },
      { label: 'Local name', value: 'Rohi' },
      { label: 'Best time', value: 'Winter' },
    ],
    intro: [
      'Cholistan, a well-known desert 30 km from Bahawalpur, covers an area of 16,000 sq km and extends into the Thar desert, which spreads across into India.',
      'The name comes from the word “chalna”, meaning moving — a reference to its shifting sands — but locally the area is known as “Rohi”. We run camel safaris and camps here through the winter months.',
    ],
    programs: ['Cholistan Desert Camel Safari'],
  },
  {
    slug: 'sialkot', region: 'punjab', name: 'Sialkot', legacyPage: 'punjab_sialkot.html',
    image: 'dest-sialkot.jpg',
    photo: { caption: 'The clock tower', author: 'PakGuru99', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Clock_Tower,_Sialkot_21.jpg' },
    summary: 'The city known worldwide for sports goods and surgical instruments.',
    facts: [{ label: 'From Lahore', value: '130 km north-east' }],
    intro: [
      'Sialkot is located 130 km north-east of Lahore and is linked by road and rail with the whole country. It is internationally known for its manufacture of sports goods and surgical instruments.',
    ],
  },
  {
    slug: 'faisalabad', region: 'punjab', name: 'Faisalabad', legacyPage: 'punjab_faisalabad.html',
    image: 'dest-faisalabad.jpg',
    photo: { caption: 'The clock tower at night', author: 'Usman Nadeem', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Clock_Tower_Faisalabad_by_Usman_Nadeem.jpg' },
    summary: 'The “Manchester of Pakistan”, center of the textile industry.',
    facts: [{ label: 'From Lahore', value: '140 km west' }],
    intro: [
      'Faisalabad lies 140 km west of Lahore. Known as the Manchester of Pakistan for its textile industry, its focal point is the Ghanta Ghar (clock tower) bazaar, from which eight bazaars radiate. Faisalabad is connected to the rest of the country by air, road and rail.',
    ],
  },
  {
    slug: 'gujranwala', region: 'punjab', name: 'Gujranwala', legacyPage: 'punjab_gujranwala.html',
    image: 'dest-gujranwala.jpg',
    photo: { caption: 'The Baradari, Sheranwala Bagh', author: 'Noorrathore', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Baradari_-_Sheranwala_Bagh,_Gujranwala.jpg' },
    summary: 'An industrial city on the historic Grand Trunk Road.',
    facts: [{ label: 'From Lahore', value: '65 km north' }],
    intro: [
      'Gujranwala is about 65 km north of Lahore. The city has developed a wide range of industries, manufacturing fans, washing machines, stainless steel, coolers and heaters. Lying on the historic Grand Trunk Road and the main railway line, it is well connected with the rest of the country.',
    ],
  },
  {
    slug: 'chiniot', region: 'punjab', name: 'Chiniot', legacyPage: 'punjab_chiniot.html',
    image: 'dest-chiniot.jpg',
    photo: { caption: 'Inside the Shahi Masjid', author: 'Murtaza Syed', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Chiniot%E2%80%99s_Shahi_Masjid_(Badshahi_Mosque).jpg' },
    summary: 'Famous for its master woodcarvers and furniture makers.',
    facts: [{ label: 'From Lahore', value: '160 km west' }],
    intro: [
      'Chiniot is about 160 km west of Lahore. It is famous for its woodwork — furniture, decorative pieces and even the carved wooden bodies of trucks, buses and wagons. It is linked with the rest of the country by road and rail.',
    ],
  },

  /* --------------------------------------------------------------------- Sindh */
  {
    slug: 'karachi', region: 'sindh', name: 'Karachi', legacyPage: 'sindh_karachi.html',
    image: 'dest-karachi.jpg',
    photo: { caption: 'Mazar-e-Quaid', author: 'MunawarAhmed7', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mausoleum_of_the_Quaid-e-Azam_Muhammad_Ali_Jinnah_medium_View.JPG' },
    summary: 'Pakistan’s largest city and port — beaches, bazaars and a colorful mix of old and new.',
    intro: [
      'Karachi, the largest city in Pakistan, presents an interesting and colorful combination of the old and new. The narrow, twisting lanes of the old city throb with life alongside wide roads and elegant modern buildings, and talented artisans still produce handicrafts of exquisite beauty.',
      'Karachi offers wide sunny beaches, deep-sea fishing, yachting, golf and horse racing all year round. Its restaurants serve a wide choice of Pakistani and western cuisine, and its markets offer endless shopping — particularly rugs and carpets of rare design and beauty.',
      'Its recorded history goes back to the 18th century, when it was a small fishing village called Kolachi-jo-Goth. With the development of its harbor it grew into a great center of trade and industry, and though the capital moved to Islamabad, Karachi remains the country’s commercial heart.',
    ],
    highlights: [
      { title: 'Quaid-e-Azam’s Mausoleum' },
      { title: 'Wazir Mansion' },
      { title: 'National Museum of Pakistan' },
      { title: 'Liaquat Hall & Bagh-e-Jinnah' },
      { title: 'Burns Garden' },
      { title: 'Empress Market' },
      { title: 'Masjid-e-Tooba' },
      { title: 'Merewether Tower' },
      { title: 'Clifton Beach' },
      { title: 'Karachi Golf Club' },
    ],
  },
  {
    slug: 'hyderabad', region: 'sindh', name: 'Hyderabad', legacyPage: 'sindh_hyderabad.html',
    image: 'dest-hyderabad.jpg',
    photo: { caption: 'Hyderabad Fort (Pacco Qillo)', author: 'MUrad Ali Shah Bukerai', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Hyderabad_Fort_(Pacco_Qillo)_02.JPG' },
    summary: 'Former capital of Sindh and one of the oldest cities of the subcontinent.',
    intro: [
      'Hyderabad, once the capital of Sindh, is one of the oldest cities of the subcontinent. Its history dates back to pre-Islamic times, when the nearby hilly tract of Ganjo Takar was a place of worship.',
      'The city traces its early history to Neroon, a Hindu ruler from whom it took its earlier name, Neroon Kot (Fort of Neroon). The next phase of its history began when the Indus changed its course away from Khudabad.',
    ],
    highlights: [
      { title: 'Hyderabad Fort', text: 'The historic fort that anchors one end of the Shahi Bazaar.' },
      { title: 'Shahi Bazaar', text: 'A winding street of well-stocked shops stretching from the fort to the Market Tower.' },
      { title: 'Kalhora & Talpur tombs', text: 'The monuments of the Kalhora and Talpur rulers of Sindh.' },
    ],
    info: [
      { title: 'What to buy', text: 'Calico, embroidery, bracelets and bangles, lacquered wooden furniture, hand-loom cloth, “sousi”, “ajrak” and “rilli”, block-printed shawls, shoes and glazed tiles.' },
      { title: 'How to get there', text: 'Hyderabad is connected with the main cities of the country by road, rail and air.' },
    ],
  },
  {
    slug: 'moenjodaro', region: 'sindh', name: 'Moenjodaro', legacyPage: 'sindh_moenjodaro.html',
    image: 'dest-moenjodaro.jpg',
    photo: { caption: 'The stupa mound', author: 'Saqib Qayyum', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Mohenjodaro_-_view_of_the_stupa_mound.JPG' },
    summary: 'The “Mound of the Dead” — one of the world’s earliest and greatest cities.',
    facts: [
      { label: 'Flourished', value: 'c. 3rd – 2nd millennium B.C.' },
      { label: 'Location', value: 'West bank of the Indus' },
      { label: 'Main streets', value: '≈ 300 ft wide' },
    ],
    intro: [
      'On the west bank of the Indus lies Moenjodaro, the “Mound of the Dead” — an archaeological site rated among the most spectacular of the world’s ancient cities.',
      'One of the earliest and most developed urban civilizations, Moenjodaro flourished from the third to the middle of the second millennium B.C., when it vanished, leaving only traces of its culture. Together with Harappa, it formed part of the Indus Valley civilization.',
    ],
    highlights: [
      { title: 'Urban planning', text: 'Main thoroughfares some 300 feet wide, crossed by straight streets forming regular blocks — planning of a remarkably high order.' },
      { title: 'Engineering', text: 'An elaborate covered drainage system, soak pits, a state granary, a possible palace, and a citadel mound with burnt-brick towers.' },
      { title: 'The Great Bath', text: 'An open quadrangle with verandahs on four sides, galleries and rooms, and a large bathing pool perhaps used for ceremonial bathing.' },
      { title: 'Built for safety', text: 'The mud-brick and baked-brick houses were designed so that in an earthquake the walls would collapse outwards, sparing their occupants.' },
    ],
    programs: ['Indus Harappa Civilization'],
  },
  {
    slug: 'sukkur', region: 'sindh', name: 'Sukkur', legacyPage: 'sindh_sukkur.html',
    image: 'dest-sukkur.jpg',
    photo: { caption: 'Sukkur along the Indus', author: 'Nomi887', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Sukkur_Skyline_along_the_shores_of_the_River_Indus.jpg' },
    summary: 'The river port of upper Sindh, twinned with Rohri across the Indus.',
    intro: [
      'Sukkur is the most important town in upper Sindh. More than 2,000 years ago the town stood at Aror, 9 km east of the present site, but it moved in 962 A.D. when an earthquake diverted the Indus into its present channel.',
      'By the 13th century the twin towns of Sukkur and Rohri were bustling river ports, reaching their zenith in the 17th century.',
    ],
    highlights: [
      { title: 'Minaret of Masum Shah', text: 'A lighthouse-shaped brick minaret built by Mir Muhammad Masum, appointed Nawab of Sukkur by Emperor Akbar. Slightly tilted, it is 84 ft high and 84 ft round, with 84 steps to the top. Masum Shah is buried with his family in a nearby pavilion.' },
    ],
  },
  {
    slug: 'thar', region: 'sindh', name: 'Thar', legacyPage: 'sindh_thar.html',
    image: 'dest-thar.jpg',
    photo: { caption: 'Herders in Tharparkar', author: 'Baig Aamir', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Herders_in_Tharparkar.jpg' },
    summary: 'A desert of distinctive folklore, crafts, flora and fauna.',
    facts: [
      { label: 'Area', value: '28,170 sq km' },
      { label: 'Greenest', value: 'August – September' },
      { label: 'Coolest', value: 'December – February' },
    ],
    intro: [
      'The Thar desert lies in the Tharparkar District and is a continuation of the Rajasthan arid zone. Of the district’s 28,170 sq km, most is arid except for the coastal belt in the south. The desert has a colorful heritage, with its own folklore, culture, flora and fauna.',
    ],
    info: [
      { title: 'Market towns', text: 'Mithi, Naukot, Islamkot, Nagarparkar and Chachro are market centers of mud-and-brick houses, narrow lanes and bazaars.' },
      { title: 'What to buy', text: 'Tribal embroidery and silver jewellery.' },
      { title: 'Where to stay', text: 'Rest houses are the best option, though some lack basic facilities such as running water.' },
      { title: 'Best time to visit', text: 'August and September, when rainfall is highest and the desert at its greenest — or December to February, when days are cool and nights cold.' },
    ],
  },
  {
    slug: 'rohri', region: 'sindh', name: 'Rohri', legacyPage: 'sindh_rohri.html',
    image: 'dest-rohri.jpg',
    photo: { caption: 'Rohri from Bukkur island', author: 'Ayaz Ali Laghari', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:View_of_Rohri_from_Bakhar_island.jpg' },
    summary: 'An old town on the Indus, opposite Sukkur, near the ruins of ancient Aror.',
    intro: [
      'This old town lies on the other side of the Indus, opposite Sukkur. The ancient city of Aror is a few miles to the east, its ruins on the edge of a low limestone range; little of its historic past remains.',
    ],
    highlights: [
      { title: 'War Mubarak (1545)', text: 'Built by Mir Muhammad Kalhora, the shrine holds a relic of the Holy Prophet (P.B.U.H.) in a gold and jewel-encrusted casket, displayed to the faithful once a year.' },
      { title: 'Sath Bahin Astan', text: 'The tomb of the seven sisters who, legend says, vowed never to show themselves to any man — and were swallowed by the ground when a Nawab demanded they be brought to him.' },
      { title: 'Jamia (Akbari) Mosque (1584)', text: 'Built by an officer of Emperor Akbar. Frequently damaged and repaired, little of its original tile work remains.' },
    ],
  },

  /* --------------------------------------------------------------- Baluchistan */
  {
    slug: 'quetta', region: 'baluchistan', name: 'Quetta', legacyPage: 'baluchistan_quetta.html',
    image: 'dest-quetta.jpg',
    photo: { caption: 'Hanna Lake', author: 'Aysafaran', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Hanna_Lake_Quetta.jpg' },
    summary: 'The fruit basket of Pakistan, ringed by mountains at the mouth of the Bolan Pass.',
    facts: [
      { label: 'Altitude', value: '1,692 m' },
      { label: 'Ziarat', value: '133 km' },
      { label: 'Loralai', value: '265 km' },
    ],
    intro: [
      'Quetta, the capital of Balochistan, stands 1,692 meters above sea level at the mouth of the Bolan Pass. Three great craggy mountains — Chiltan, Zarghun and Koh-e-Murdar — brood over this pleasant town, and a ring of copper-red and russet peaks, powdered with snow in winter, adds immense charm.',
      'Quetta is an excellent base for exploring Balochistan. It can rightly be called the fruit basket of Pakistan: plums, peaches, pomegranates, apricots, apples, melons, cherries, pistachios and almonds are all grown in abundance.',
      'The name comes from “kuwatta”, meaning fort — and Quetta is indeed a natural fort, surrounded by hills on all sides.',
    ],
    highlights: [
      { title: 'Hazarganji Chiltan National Park', text: '20 km south-west of Quetta, a 32,500 acre park between 2,021 and 3,264 meters where the markhor is protected.' },
      { title: 'Hanna Lake', text: '10 km from Quetta, with terraced benches and pavilions; goldfish swim right up to the water’s edge.' },
      { title: 'Urak Valley', text: '21 km from the city, full of apple and apricot orchards, ending in a waterfall that makes a lovely picnic spot.' },
      { title: 'Pir Ghaib', text: '70 km along the Sibi road, a waterfall cascading down the mountainside into streams and pools among shady palms.' },
      { title: 'Karkhasa', text: 'A recreation park 10 km west of Quetta — a 16 km long narrow valley rich in wild plants.' },
      { title: 'Pishin Valley', text: 'About 50 km away, orchards watered by traditional “karez” channels, with the lake of Bund Khushdil Khan nearby.' },
    ],
    info: [
      { title: 'The people', text: 'Mainly Pashtun, Baloch and Brahui, alongside Uzbeks, Tajiks and Turkmen — hardy, resilient and known for their hospitality.' },
      { title: 'Bazaars', text: 'Kandahari Bazaar, Liaquat Bazaar and Suraj Ganj Bazaar sell Balochi mirror-work embroidery, carpets, fur coats, jackets and sandals. Don’t miss “sajji” — slow-roasted leg of lamb.' },
      { title: 'Museums', text: 'The Archaeological Museum on Fifa Road has rare antique guns, swords and manuscripts; the Geological Survey on Sariab Road has rocks and fossils.' },
    ],
  },
  {
    slug: 'ziarat', region: 'baluchistan', name: 'Ziarat', legacyPage: 'baluchistan_ziarat.html',
    image: 'dest-ziarat.jpg',
    photo: { caption: 'The Ziarat valley', author: 'Faiqah Abdul Jabbar', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Ziarat_Valley_Balochistan,_Pakistan.jpg' },
    summary: 'A hill resort amid one of the oldest juniper forests in the world.',
    facts: [
      { label: 'Altitude', value: '2,449 m' },
      { label: 'From Quetta', value: '133 km · 3 hours' },
      { label: 'Junipers', value: 'Up to 5,000 years old' },
      { label: 'Cherry season', value: '1 – 15 June' },
    ],
    intro: [
      'A visit to Quetta is incomplete without a trip to Ziarat. At 2,449 meters, 133 km (three hours by car) from Quetta, it is a holiday resort amidst one of the largest and oldest juniper forests in the world — some trees are said to be 5,000 years old.',
      'Ziarat means “shrine”: a local saint, Kharwari Baba, is believed to have rested in the valley and blessed it, and was buried here after his death.',
    ],
    highlights: [
      { title: 'Forests & orchards', text: 'Honey, outsized flowers, lush grass and cool weather even at the height of summer; nearly 4,416 acres of apple orchards surround the town.' },
      { title: 'Quaid-e-Azam Residency', text: 'Where Muhammad Ali Jinnah, the founder of Pakistan, stayed during his last illness — with lawns, chinar trees and a striking view of the valley.' },
      { title: 'Prospect Point', text: '6 km from Ziarat at 2,713 meters, with a view of Khalifat, the highest peak in these hills (3,487 m).' },
      { title: 'Chashma Walk', text: 'A mile-long flat path between the hills and a deep ravine, leading to the springs that supply the town.' },
      { title: 'Shrine of Kharwari Baba', text: '8 km from town. At Eid, tribesmen gather here for wrestling and marksmanship competitions.' },
      { title: 'Fern Tangi & Sandeman Tangi', text: 'Two waterfall gorges 10 km and 4 km from Ziarat — ideal for picnics.' },
      { title: 'Chutair Valley', text: '13 km towards Loralai, a beautiful valley with green picnic spots.' },
      { title: 'Zindra', text: 'A picturesque spot 14 km away; Zizree (16 km) and Nauna Dam (20 km) also make good outings.' },
    ],
  },
  {
    slug: 'bolan-pass', region: 'baluchistan', name: 'Bolan Pass', legacyPage: 'baluchistan_bolanpass.html',
    image: 'dest-bolan-pass.jpg',
    photo: { caption: 'The Bolan river', author: 'Najamuddin Shahwani', license: 'CC BY 3.0', source: 'https://commons.wikimedia.org/wiki/File:Bolan_-_panoramio_(6).jpg' },
    summary: 'The ancient gateway from Central Asia to the plains of the subcontinent.',
    facts: [
      { label: 'Railway tunnels', value: '21' },
      { label: 'Khojak Pass', value: '7,575 ft' },
      { label: 'Chaman', value: '153 km from Quetta' },
    ],
    intro: [
      'For centuries the Bolan Pass has been the main entrance to the Quetta district — the gateway used by migrants from Central Asia in search of new homelands in South Asia.',
      'As the road winds through picturesque mountains, one is reminded of the huge odds the armies of Central Asia must have faced on their way to the plains. In winter, camel trains plodding slowly to the top are a fascinating sight.',
      'The Bolan links Quetta with the plains of Punjab and upper Sindh through Sibi, by road and by a railway that passes through 21 tunnels.',
    ],
    highlights: [
      { title: 'Lak Pass', text: 'Between Kalat and Quetta, where the highway divides for Taftan and Iran, and for Karachi via Kalat, Khuzdar and Bela. The view from the top is superb.' },
      { title: 'Khojak Pass', text: 'At 7,575 ft, leading to the Afghan border at Chaman; the railway passes through the longest tunnel in the subcontinent.' },
      { title: 'Harnai Pass', text: 'Near Loralai, as spectacular as the Khyber. In the depths of winter, much of the population of Ziarat moves down to Harnai.' },
    ],
  },
  {
    slug: 'sibi', region: 'baluchistan', name: 'Sibi', legacyPage: 'baluchistan_sibi.html',
    image: 'dest-sibi.jpg',
    photo: { caption: 'Mehrgarh, near Sibi', author: 'mhtoori', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mehrgarh_Site_1.jpg' },
    summary: 'Gateway to 9,000-year-old Mehrgarh and home of the famous February festival.',
    facts: [
      { label: 'From Quetta', value: '163 km' },
      { label: 'Sibi Festival', value: 'February' },
      { label: 'Mehrgarh', value: '≈ 9,000 years old' },
    ],
    intro: [
      'Sibi, 163 km from Quetta, is of great historical importance. Alexander and the Muslim conquerors Muhammad bin Qasim, Mahmud of Ghazni and Nasiruddin Qabacha are all associated with it, and Mir Chakar Khan Rind, the legendary Baloch hero, built a massive fort nearby in the 15th century.',
      'The British-era Victoria Memorial Hall, known as Jirga Hall, hosted the annual Sibi Darbar — presided over by Quaid-e-Azam Muhammad Ali Jinnah as Pakistan’s first Governor General. It is now a museum of finds from Mehrgarh, Nausharo and Pirak.',
      'The annual Sibi festival, with its famous horse and cattle show, is held every February.',
    ],
    highlights: [
      { title: 'Mehrgarh', text: 'A Neolithic settlement at the foot of the Bolan Pass, around 9,000 years old — pushing the story of civilization in Pakistan back more than 4,000 years before Moenjodaro and Harappa. Its people lived in houses, farmed barley, wheat and later cotton, and wore ornaments of beads, shells and lapis lazuli.' },
      { title: 'The Balochistan coast', text: 'Over 750 km of coastline from Hub near Karachi to Gwadar Bay — long, unspoilt golden beaches, rich fishing, and colorful coastal customs, songs and dances.' },
    ],
  },
  {
    slug: 'taftan', region: 'baluchistan', name: 'Taftan', legacyPage: 'baluchistan_taftan.html',
    image: 'dest-taftan.jpg',
    photo: { caption: 'Saindak Lake, Chagai District', author: 'laibaimran003', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Saindak_Lake.jpg' },
    summary: 'The long desert road from Quetta to the Iranian border.',
    facts: [
      { label: 'From Quetta', value: '608 km' },
      { label: 'Journey', value: '15 – 24 hours by bus' },
    ],
    intro: [
      'Taftan, on the Iranian border, is 608 km from Quetta — a journey of 15 to 24 hours by road, mostly across undulating desert.',
      'Leaving Quetta to the south, the road follows the Kalat road over the Lak Pass. At the foot of the pass, about 30 km from Quetta, it forks, and a sign announces 2,256 km to Tehran and 686 km to Zahedan.',
    ],
    highlights: [
      { title: 'Nushki', text: 'The first major stop, 115 km from Quetta.' },
      { title: 'Dalbandin', text: 'About 180 km further on, near the onyx mines that supply the green ashtrays, candlesticks and goblets sold in Karachi’s bazaars.' },
      { title: 'Nok Kundi', text: 'Another 166 km on — the traditional overnight stop before the border.' },
    ],
    info: [
      { title: 'Crossing the border', text: 'At Taftan there are customs and immigration formalities before crossing to Mirjaveh on the Iranian side. Trains to the border are infrequent and slow — ask us about current arrangements.' },
    ],
  },
  {
    slug: 'makran-coast', region: 'baluchistan', name: 'The Makran Coast', legacyPage: 'baluchistan_makrancoast.html',
    image: 'dest-makran-coast.jpg',
    photo: { caption: 'The Makran Coastal Highway', author: 'Furqanlw', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Makran_Coastal_Highway,_Balochistan.jpg' },
    summary: 'Balochistan’s 754 km southern shore of sandy beaches, cliffs and tidal creeks.',
    facts: [
      { label: 'Coastline', value: '754 km' },
      { label: 'Hills', value: 'Up to 1,500 m' },
      { label: 'Main towns', value: 'Ormara, Pasni, Gwadar, Jiwani' },
    ],
    intro: [
      'The Makran coast is Balochistan’s southern strip, stretching for 754 km. Long sandy beaches, rugged promontories and tidal creeks characterize the coastline.',
      'Three ranges of hills, rising to over 1,500 meters, run parallel to the coast: the Coastal Makran Range 30 km inland, the Central Makran Range 130 km inland, and the Siahan Range 200 km from the sea.',
      'There is very little rain in Makran; the villages and towns along the coast and between the hills are sustained by spring water. Many Makranis trace part of their ancestry to East Africa, and they live by fishing, date farming and camel breeding.',
    ],
    highlights: [
      { title: 'Gwadar & Jiwani', text: 'Picturesque towns flanked by cliffs and beaches. Gwadar belonged to Oman for about 200 years, a gift from the Khan of Kalat in the 18th century, before returning to Pakistan in 1958.' },
      { title: 'Turbat', text: 'Makran’s divisional headquarters, a small inland town near the hills famous for its 300 varieties of dates.' },
      { title: 'Panjgur', text: 'The principal date-growing area, further north.' },
    ],
    info: [
      { title: 'Getting there', text: 'Flights connect the coastal towns of Ormara, Pasni, Gwadar and Jiwani, and inland Turbat, with Karachi and Quetta. Panjgur can also be reached by air.' },
      { title: 'History', text: 'Alexander the Great marched half his army home along the inhospitable Makran coast in 325 BC, and Muhammad bin Qasim came through Makran on his way to Sindh in 711 AD.' },
    ],
  },
];

export const destinationsIn = (region: RegionKey) => DESTINATIONS.filter(d => d.region === region);
export const findDestination = (slug: string) => DESTINATIONS.find(d => d.slug === slug);
