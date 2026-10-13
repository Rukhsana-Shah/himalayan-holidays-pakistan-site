import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoGrid from '@/components/PhotoGrid';
import { IMG_H, IMG_W, PHOTOS, enquiryHref, img } from '@/lib/data';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Corporate Events & Team Building',
  description: 'Corporate event management in Pakistan by Himalayan Holidays, Islamabad — outdoor conferences and retreats for up to 1200 guests, team building, scavenger hunts and camping events.',
};

// Copy comes from the event management pages of the original site (about, services, team building,
// quality, references and scavenger hunt), lightly edited.

const PLANNING = [
  'Event planning and coordination',
  'Entertainment',
  'Menus and caterers',
  'On-site management',
  'Camping',
  'Selecting and decorating venues',
  'Transport',
  'Billing',
  'Air ticketing where required',
  'Publicity and media coverage',
  'Supplier arrangements and negotiations',
  'Activity training during team building exercises',
];

const SPECIAL = [
  'Camping equipment for up to 400 people — tents, sleeping bags and mattresses',
  'Rock-climbing equipment, including harnesses and indoor climbing structures',
  'Specialist training for military-style exercises',
  'Camping equipment and food for events in rough, outdoor country',
  'An outback ambience for smaller corporate activities',
  'Environmental awareness training',
  'Pro-poor tourism campaigns',
  'Activities that promote staff culture and due diligence',
  'Logistics for corporate advertisements and television shoots',
];

const TEAM_GOALS = ['Develop teamwork and group dynamics', 'Improve relationships', 'Increase staff motivation', 'Boost corporate performance'];
const INDOOR = ['Bridge crossing', 'Wall climbing', 'Camp building'];
const OUTDOOR: { name: string; href?: string }[] = [
  { name: 'Scavenger hunt', href: '#scavenger-hunt' },
  { name: 'Rock climbing' },
  { name: 'Military activities' },
  { name: 'Cross-country walk' },
  { name: 'Treasure hunt' },
  { name: 'White water rafting', href: '/programs/white-water-rafting' },
  { name: 'Camel safari', href: '/programs/cholistan-camel-safari' },
];

const HUNT_OCCASIONS = [
  'Celebrating a team’s success, or rewarding a sustained period of good work',
  'Organizational change — merged teams, or a team with a new manager',
  'A newly formed project team, or an established team changing direction',
  'Building trust with a new client, or recovering from a problem with a key customer or supplier',
  'A team that is stuck on work or relationship problems',
  'Time out for delegates at a meeting, conference, exhibition or trade fair',
  'Tackling a business problem off-site, or as part of recruitment and selection',
];

const HUNT_BENEFITS = [
  'Teamwork and co-operation, fostered through friendly competition',
  'Decisions — and mistakes — made in a safe setting, so people learn and build confidence',
  'Trust between departments, individuals and outside partners',
  'Leadership, problem solving, planning and communication, tested and developed',
  'Individual potential noticed, and people more aware of themselves and each other',
];

const HUNT_FAQ = [
  { q: 'Where do they take place?', a: 'Almost anywhere you choose — we can start and end at your hotel, conference centre or meeting venue. Favourite locations include Islamabad, Murree, Nathiagali, Naran, Shogran, Muzaffarabad, Babusar Pass, Shandur, Attock Khurd, Khanpur, Khewra, Soon Sakesar, Lahore, the Cholistan desert and Gwadar.' },
  { q: 'How many people?', a: 'There is no limit — we have run hunts for as many as 600. Typically 12 to 60 people, split into teams of 6 to 8. You decide the teams: existing ones, mixed, hand-picked or at random.' },
  { q: 'How long does it last?', a: 'Around 2½ to 3 hours for the hunt itself, plus time for team selection, facilitation, scoring and prize giving. With lunch or dinner — we often run hunts at night — allow 4 to 5 hours.' },
  { q: 'Can it be part of another event?', a: 'Yes. A hunt is a self-contained module that fits into meetings, site visits, conferences, exhibitions, corporate hospitality, training and themed events, with hunts designed for each venue.' },
  { q: 'How do teams get around?', a: 'In cities, on foot and by public transport, or in vehicles we provide that pick up and drop off where you choose. At resorts and conference centres, hunts are on foot.' },
  { q: 'Prizes and cost?', a: 'We can provide prizes at extra cost, though many companies give their own or present them at a wider staff awards ceremony. Each hunt is designed and priced individually — location, group size, duration, travel, meals and accommodation all count.' },
];

const RIVER_LESSONS = [
  { title: 'Brief before you start', text: 'The guide explained the risks, what to do if someone fell in or the raft hit a rock, and how long the day would take. Every project needs that briefing.' },
  { title: 'Paddle in time', text: 'The raft only moved well once everyone paddled at the same pace. Doing your own task is not enough — the work has to be in step.' },
  { title: 'Rough water early on', text: 'Early rapids unsettled some of the team. Turbulence at the start of a project is normal, and the calmer stretches that follow are where most of the distance is covered.' },
  { title: 'Finish properly, then celebrate', text: 'Everyone helped put the rafts and gear away before the celebrations — and watching the video that night, the team saw how much they had come through together.' },
];

const QUALITY = [
  'Design and manage a detailed plan, with the budget, timeframe and logistics',
  'Personally supervise each phase of the plan',
  'Review the event’s progress regularly',
  'Manage everything on site on the day of the event',
  'Bring innovative, creative ideas for an entertaining and satisfying event',
];

const CLIENTS = [
  'Nestlé Pure Life',
  'Unilever Pakistan',
  'Shell Pakistan',
  'Tetra Pak Pakistan',
  'Mobilink Pakistan',
  'Telenor Pakistan',
  'Ufone Pakistan',
  'Habib Bank Value Card',
  'Bonanza Winter Suitings',
  'Ambiance Films, Karachi',
  'The German Embassy, Islamabad',
  'The British High Commission, Islamabad',
  'The Australian High Commission, Islamabad',
  'The Canadian High Commission, Islamabad',
  'United Nations',
  'Himalaya Classic Car Rally 2006, Rohtas Fort',
];

const EVENT_PHOTOS = PHOTOS.filter(p => p.category === 'events').slice(0, 4);

export default function CorporateEvents() {
  return (
    <>
      <PageHero
        image="hh-028.jpg"
        eyebrow="Corporate Events"
        title={<>Events planned to the <em>very last detail</em></>}
        intro="Conferences, retreats, team building and camping events for organizations large and small — run by an event management team based in Islamabad."
        crumbs={[{ label: 'Corporate Events' }]}
      />

      <section>
        <div className="container split">
          <Image src={img('hh-006.jpg')} alt="Luxury event marquees with traditional floor seating" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
          <div>
            <span className="eyebrow">What We Do</span>
            <h2 className="title">Your event, handled by specialists</h2>
            <p>Memorable events take extensive planning, coordination and close attention to detail. For organizations of any size, handing a corporate event to specialists makes better use of time and budget.</p>
            <p>Every client is different, so each event is shaped around the organization’s own requirements and culture. We coordinate and run it to the last detail while keeping a personal touch — and our experience and knowledge of local conditions and resources give us a home-court advantage in bringing an event together.</p>
            <div className={s.facts}>
              <span><b>1200</b>guests in luxury tents</span>
              <span><b>400</b>people in our own camping gear</span>
              <span><b>1999</b>organizing events since</span>
            </div>
            <Link className="btn btn-teal" href={enquiryHref('Corporate Event')}>Plan an Event →</Link>
          </div>
        </div>
      </section>

      <section className="tint" id="services">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Services</span>
            <h2 className="title">Everything an event needs</h2>
            <p className="lead">Our aim is maximum value for money and an out-of-the-ordinary experience. If something you need is not listed, ask — we cater to custom requirements too.</p>
          </div>
          <div className={s.twoCol}>
            <div className="card">
              <h3>Planning &amp; coordination</h3>
              <ul className={`dash-list ${s.cols}`}>{PLANNING.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
            <div className="card">
              <h3>What makes us different</h3>
              <ul className="dash-list">{SPECIAL.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section id="team-building">
        <div className="container split">
          <div>
            <span className="eyebrow">Team Building</span>
            <h2 className="title">Learning outside the office</h2>
            <p>Training and activities that offer an exciting alternative to traditional learning and build cohesion in a corporate team — designed to:</p>
            <ul className={`dash-list ${s.goals}`}>{TEAM_GOALS.map(g => <li key={g}>{g}</li>)}</ul>
            <div className={s.activities}>
              <div>
                <h3>Indoor</h3>
                <div className={s.chips}>{INDOOR.map(a => <span key={a}>{a}</span>)}</div>
              </div>
              <div>
                <h3>Outdoor</h3>
                <div className={s.chips}>
                  {OUTDOOR.map(a => (a.href ? <Link key={a.name} href={a.href}>{a.name} →</Link> : <span key={a.name}>{a.name}</span>))}
                </div>
              </div>
            </div>
          </div>
          <Image src={img('hh-040.jpg')} alt="Rappelling during a team building activity" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </section>

      <section className="tint" id="scavenger-hunt">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Scavenger Hunts</span>
            <h2 className="title">Team building, disguised as fun</h2>
            <p className="lead">Given a time limit, a mission, a set of tools and clues and a playing field, teams communicate, strategize, negotiate and bond as they compete — and finish with a shared experience, a lot of laughs, and a wrap-up or facilitated debrief.</p>
          </div>
          <div className={s.twoCol}>
            <div className="card">
              <h3>When it works well</h3>
              <ul className="dash-list">{HUNT_OCCASIONS.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
            <div className="card">
              <h3>What your team gets out of it</h3>
              <ul className="dash-list">{HUNT_BENEFITS.map(i => <li key={i}>{i}</li>)}</ul>
              <p className={s.note}>The result: more effectiveness, involvement, motivation and knowledge sharing back at work — and a good starting point for new ideas and better ways of working.</p>
            </div>
          </div>
          <dl className={s.faq}>
            {HUNT_FAQ.map(f => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
          <div className="center">
            <Link className="btn btn-teal" href={enquiryHref('Corporate Event')}>Plan a Scavenger Hunt →</Link>
          </div>
        </div>
      </section>

      <section id="case-study">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Team Building Outcome</span>
            <h2 className="title">Lessons from a day on the river</h2>
            <p className="lead">A participant on a 15-person company rafting trip drew parallels between the day and running a project. A few of the lessons:</p>
          </div>
          <div className={s.lessons}>
            {RIVER_LESSONS.map((l, i) => (
              <div className="card" key={l.title}>
                <div className={s.num}>{String(i + 1).padStart(2, '0')}</div>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tint" id="quality">
        <div className="container split">
          <Image src={img('hh-019.jpg')} alt="Dining setup inside an event tent" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
          <div>
            <span className="eyebrow">Quality Assurance</span>
            <h2 className="title">How we make sure it goes right</h2>
            <p>A carefully designed process for high-quality service and complete satisfaction:</p>
            <ol className={s.steps}>{QUALITY.map(q => <li key={q}>{q}</li>)}</ol>
          </div>
        </div>
      </section>

      <section className="dark" id="clients">
        <div className="container">
          <div className="center">
            <span className="eyebrow">References</span>
            <h2 className="title">Organizations we have worked with</h2>
            <p className="lead">Through our tour operations and corporate events, we are proud to count these organizations among our clients.</p>
          </div>
          <ul className={s.clients}>{CLIENTS.map(c => <li key={c}>{c}</li>)}</ul>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="center">
            <span className="eyebrow">Gallery</span>
            <h2 className="title">From our event camps</h2>
          </div>
          <PhotoGrid photos={EVENT_PHOTOS} className={s.photos} sizes="(max-width: 900px) 50vw, 25vw" />
          <div className="center">
            <Link className={s.more} href="/gallery">See the full gallery →</Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
