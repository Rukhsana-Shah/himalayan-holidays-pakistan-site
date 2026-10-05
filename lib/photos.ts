// Credits for the Wikimedia Commons photos used on program and season cards.
// CC BY / CC BY-SA licenses require the author and license to be shown wherever a photo is used.
// Destination photos keep their credit on the destination itself (see `photo` in destinations.ts).

import { DESTINATIONS } from './destinations';

export type PhotoCredit = { caption: string; author: string; license: string; source: string };

const COMMONS: Record<string, PhotoCredit> = {
  'prog-k2.jpg': { caption: 'K2', author: 'Zacharie Grossen', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Chogori.jpg' },
  'prog-nanga.jpg': { caption: 'Nanga Parbat from the Karakoram Highway', author: 'Akbar Khan Niazi', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Nanga_Parbat_From_KKH.jpg' },
  'prog-fairy.jpg': { caption: 'Nanga Parbat from Fairy Meadows', author: 'Imrankhakwani', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Fairy_Meadows_and_the_view_of_Nanga_Parbat.jpg' },
  'prog-rupal.jpg': { caption: 'Nanga Parbat from the Rupal base camp', author: 'Muhammad Ashar', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Nanga_Parbat_Rupal_Base_camp,_Gilgit_Baltistan.JPG' },
  'prog-masherbrum.jpg': { caption: 'Masherbrum from Hushe', author: 'Zafaryaab', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mashaburum_Peak_from_Hushe.jpg' },
  'prog-rakaposhi.jpg': { caption: 'Rakaposhi', author: 'Akbar Khan Niazi', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Rakaposhi_-_View_from_across_the_valley.jpg' },
  'prog-upperhunza.jpg': { caption: 'The Passu Cones, Upper Hunza', author: 'Mehrunisa Reimoo', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Pasu_cones.jpg' },
  'prog-shimshal.jpg': { caption: 'Shimshal valley', author: 'Spiture', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Vibrant_Colours_of_Autumn_in_Shimshal,_Hunza_Pakistan.JPG' },
  'prog-wakhan.jpg': { caption: 'The Wakhan corridor', author: 'USAID U.S. Agency for International Development', license: 'Public domain', source: 'https://commons.wikimedia.org/wiki/File:FrontLines_Environment_Photo_Contest_Winner_-5_(5808476109).jpg' },
  'prog-gujar.jpg': { caption: 'Shogran, Kaghan valley', author: 'Almazi at en.wikipedia', license: 'Public domain', source: 'https://commons.wikimedia.org/wiki/File:Shogran,Naran_Valley.jpg' },
  'prog-soon.jpg': { caption: 'Khabeki Lake, Soon valley', author: 'Muhammad Ashar', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Dramatic_Clouds_over_Khabeki_Lake.jpg' },
  'prog-rafting.jpg': { caption: 'The Kunhar river', author: 'Yousuf Salemwala', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Kunhar_River,_Khyber_Pakhtunkhwa.jpg' },
  'prog-khewra.jpg': { caption: 'Inside the Khewra salt mine', author: 'Smsarmad', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Crystal_Valley_(Khewra_Salt_Mines).JPG' },
  'prog-indus.jpg': { caption: 'A Mohana boat on the Indus', author: 'Akhtar Hassan', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mohana_Community_of_indus_river.jpg' },
  'prog-harappa.jpg': { caption: 'Granary and Great Hall, Harappa', author: 'Muhammad Bin Naveed', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:View_of_Granary_and_Great_Hall_on_Mound_F_-_Archaeological_site_of_Harappa.jpg' },
  'prog-bhir.jpg': { caption: 'Bhir Mound excavations, Taxila', author: 'Ministry of Culture', license: 'Public domain', source: 'https://commons.wikimedia.org/wiki/File:Bhir_Mound_excavations_(looking_east).jpg' },
  'prog-leopard.jpg': { caption: 'Snow leopard', author: 'Irbis1983', license: 'Public domain', source: 'https://commons.wikimedia.org/wiki/File:Irbis4.JPG' },
  'prog-markhor.jpg': { caption: 'Markhor', author: 'Kestrel', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Capra_falconeri_Yumemigasaki_Zoo_P6269554.jpg' },
  'prog-bear.jpg': { caption: 'Himalayan brown bear', author: 'Zoo Hluboka', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Medv%C4%9Bd_plav%C3%BD_(Ursus_arctos_isabellinus).jpg' },
  'prog-mtb.jpg': { caption: 'Mountain biking', author: 'Pdemille', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Free-ride.jpg' },
  'prog-birds.jpg': { caption: 'Haleji Lake', author: 'Iqran Rasheed', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Halaji_Lake.jpg' },
  'prog-ski.jpg': { caption: 'Ski slope at Malam Jabba', author: 'Szk1983', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Ski_Slope_in_Malam_Jabba.JPG' },
  'prog-airport.jpg': { caption: 'Islamabad International Airport', author: 'Pr0pulsion 123', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Islamabad_International_Airport_2022.jpg' },
  'prog-baltoro.jpg': { caption: 'The Baltoro glacier from Urdukas', author: 'Shikari7', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Baltoro_from_Urdukas_campsite.JPG' },
};

/** Credit for a photo in public/images/himalayan, or undefined for the company's own photos. */
export function photoCredit(file: string): PhotoCredit | undefined {
  return COMMONS[file] ?? DESTINATIONS.find(d => d.image === file)?.photo;
}
