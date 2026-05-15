// src/App.jsx
import React, { useState } from 'react';

const NAV_LINKS = [
  { label: 'Forside', to: 'hero' },
  { label: 'Medlemskap', to: 'medlemskap' },
  { label: 'Tjenester', to: 'tjenester' },
  { label: 'Instruktører', to: 'instruktorer' },
  { label: 'Om Oss', to: 'om' },
  { label: 'Kontakt', to: 'kontakt' },
];

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

function Navbar() {
  return (
    <nav className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold text-indigo-600">PulseGym</span>
        </div>
        <div className="hidden md:flex gap-6 font-medium text-gray-700">
          {NAV_LINKS.map(link => (
            <button
              key={link.label}
              className="hover:text-indigo-600 transition-colors duration-200"
              onClick={() => scrollToSection(link.to)}
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className="md:hidden">
          {/* Mobile nav placeholder - could be implemented with state/menus */}
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="min-h-[80vh] flex items-center justify-center bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 text-white relative overflow-x-hidden"
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-8 px-6 py-16 items-center text-center">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight drop-shadow-lg">
          Din lokale møteplass for styrke og helse
        </h1>
        <p className="text-lg sm:text-2xl font-medium drop-shadow-md">
          PulseGym gir deg moderne treningsfasiliteter, profesjonelle instruktører og et inkluderende miljø. Hos oss får du mer enn et medlemskap – du får motivasjon, fellesskap og ekte resultater!
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => scrollToSection('medlemskap')}
            className="px-7 py-3 bg-white text-indigo-700 font-semibold rounded-full shadow-lg hover:bg-indigo-100 transition-colors"
          >
            Se medlemskap
          </button>
          <button
            onClick={() => scrollToSection('kontakt')}
            className="px-7 py-3 bg-indigo-700 bg-opacity-80 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-600 hover:scale-105 transition duration-150"
          >
            Kontakt oss
          </button>
        </div>
        <div className="flex gap-8 justify-center mt-8 flex-wrap">
          <div className="bg-white/90 rounded-xl px-5 py-4 flex flex-col items-center shadow-md min-w-[180px]">
            <span className="text-indigo-600 text-3xl mb-2">💪</span>
            <span className="font-bold text-gray-800">400m² treningssenter</span>
            <span className="text-sm text-gray-500 mt-0.5">Lyst & moderne utstyr</span>
          </div>
          <div className="bg-white/90 rounded-xl px-5 py-4 flex flex-col items-center shadow-md min-w-[180px]">
            <span className="text-violet-600 text-3xl mb-2">🧑‍🤝‍🧑</span>
            <span className="font-bold text-gray-800">Max trivsel</span>
            <span className="text-sm text-gray-500 mt-0.5">Trygt miljø for alle nivåer</span>
          </div>
          <div className="bg-white/90 rounded-xl px-5 py-4 flex flex-col items-center shadow-md min-w-[180px]">
            <span className="text-cyan-600 text-3xl mb-2">🕒</span>
            <span className="font-bold text-gray-800">Åpent 05-23 alle dager</span>
            <span className="text-sm text-gray-500 mt-0.5">Fleksibel trening</span>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-10 left-0 right-0 h-16 bg-gradient-to-t from-white via-white/60 to-transparent"></div>
    </section>
  );
}

function Medlemskap() {
  return (
    <section id="medlemskap" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-700 text-center mb-10 tracking-tight">Medlemskap</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Standard */}
          <div className="bg-indigo-50 rounded-xl shadow-lg px-8 py-10 flex flex-col items-center border-t-4 border-indigo-400 hover:shadow-2xl hover:scale-[1.03] transition">
            <span className="text-4xl mb-2">🏋️‍♂️</span>
            <h3 className="font-bold text-xl mb-1">Standard</h3>
            <p className="text-gray-500 mb-3">
              Ubegrenset trening i hele åpningstiden. Perfekt for deg som trener selvstendig.
            </p>
            <div className="text-2xl font-bold text-indigo-700 mb-2">399 kr/mnd</div>
            <ul className="text-gray-700 text-sm list-disc list-inside mb-5">
              <li>Tilgang 05–23</li>
              <li>Kort ventetid på apparater</li>
              <li>Ingen bindingstid</li>
            </ul>
            <button
              className="bg-indigo-600 text-white px-6 py-2 rounded-full shadow hover:bg-indigo-700 transition"
              onClick={() => scrollToSection('kontakt')}
            >
              Bli medlem
            </button>
          </div>

          {/* Premium */}
          <div className="bg-gradient-to-tl from-indigo-500 to-cyan-400 text-white rounded-xl shadow-2xl px-8 py-12 flex flex-col items-center border-t-4 border-cyan-300 scale-105 relative overflow-hidden">
            <span className="absolute top-3 right-3 bg-white/60 text-indigo-700 px-4 py-1 rounded-full text-xs font-bold shadow">Populær</span>
            <span className="text-4xl mb-2">🌟</span>
            <h3 className="font-bold text-xl mb-1">Premium</h3>
            <p className="mb-3">
              Alt i Standard + gruppetimer, PT, og bonusfordeler. For deg som vil ha alt!
            </p>
            <div className="text-2xl font-bold mb-2">599 kr/mnd</div>
            <ul className="text-white/90 text-sm list-disc list-inside mb-5">
              <li>Alle gruppetimer inkludert</li>
              <li>1 PT-time hver måned</li>
              <li>Kaffe og smoothies inkludert</li>
            </ul>
            <button
              className="bg-white text-indigo-700 px-6 py-2 rounded-full shadow hover:bg-indigo-100 transition"
              onClick={() => scrollToSection('kontakt')}
            >
              Bli medlem
            </button>
          </div>

          {/* Drop-in */}
          <div className="bg-indigo-50 rounded-xl shadow-lg px-8 py-10 flex flex-col items-center border-t-4 border-violet-300 hover:shadow-2xl hover:scale-[1.03] transition">
            <span className="text-4xl mb-2">⏳</span>
            <h3 className="font-bold text-xl mb-1">Drop-in</h3>
            <p className="text-gray-500 mb-3">
              Bare innom av og til? Ingen problem, betal kun per besøk.
            </p>
            <div className="text-2xl font-bold text-indigo-700 mb-2">99 kr/gang</div>
            <ul className="text-gray-700 text-sm list-disc list-inside mb-5">
              <li>Enkel betaling</li>
              <li>Gjelder alle fasiliteter</li>
            </ul>
            <button
              className="bg-indigo-600 text-white px-6 py-2 rounded-full shadow hover:bg-indigo-700 transition"
              onClick={() => scrollToSection('kontakt')}
            >
              Drop-in nå
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tjenester() {
  return (
    <section id="tjenester" className="py-20 bg-gradient-to-tr from-cyan-50 via-indigo-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-700 text-center mb-10 tracking-tight">Våre tjenester</h2>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-7 flex flex-col items-center hover:shadow-2xl hover:-translate-y-1 transition">
            <span className="text-4xl mb-3 text-cyan-600">🏋️‍♂️</span>
            <h3 className="font-bold text-lg mb-2">Styrke & Kondisjonsområde</h3>
            <p className="text-gray-600 text-center">
              Store, lyse saler med premium apparater og frivekter for alle nivå.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-7 flex flex-col items-center hover:shadow-2xl hover:-translate-y-1 transition">
            <span className="text-4xl mb-3 text-violet-600">🤸‍♀️</span>
            <h3 className="font-bold text-lg mb-2">Gruppetimer</h3>
            <p className="text-gray-600 text-center">
              Varierte timer – fra yoga og spinning til HIIT. For energi og motivasjon sammen.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-7 flex flex-col items-center hover:shadow-2xl hover:-translate-y-1 transition">
            <span className="text-4xl mb-3 text-indigo-600">🧑‍🏫</span>
            <h3 className="font-bold text-lg mb-2">Personlig Trening</h3>
            <p className="text-gray-600 text-center">
              Vårt PT-team hjelper deg å nå dine mål raskere og tryggere.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-7 flex flex-col items-center hover:shadow-2xl hover:-translate-y-1 transition">
            <span className="text-4xl mb-3 text-emerald-600">🥗</span>
            <h3 className="font-bold text-lg mb-2">Ernæringsveiledning</h3>
            <p className="text-gray-600 text-center">
              Personlig oppfølging innen kosthold, tilpasset din livsstil og treningsmål.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-7 flex flex-col items-center hover:shadow-2xl hover:-translate-y-1 transition">
            <span className="text-4xl mb-3 text-yellow-500">💆</span>
            <h3 className="font-bold text-lg mb-2">Massasje & Restitusjon</h3>
            <p className="text-gray-600 text-center">
              Massasje og restitusjonstjenester for velvære og optimal treningseffekt.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-7 flex flex-col items-center hover:shadow-2xl hover:-translate-y-1 transition">
            <span className="text-4xl mb-3 text-pink-500">☕</span>
            <h3 className="font-bold text-lg mb-2">Lounge & Kafé</h3>
            <p className="text-gray-600 text-center">
              Slapp av etter trening, møt andre medlemmer, nyt god kaffe og sunne snacks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Instruktorer() {
  return (
    <section id="instruktorer" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-700 text-center mb-10 tracking-tight">Våre instruktører</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Instruktør 1 */}
          <div className="flex flex-col items-center bg-gradient-to-t from-indigo-50 via-cyan-50 to-white rounded-xl p-7 shadow-md hover:shadow-xl transition">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-400 via-violet-500 to-cyan-300 flex items-center justify-center text-4xl font-bold text-white mb-3 shadow-lg">
              ML
            </div>
            <h3 className="font-bold text-lg mb-1">Mia Larsen</h3>
            <span className="text-sm text-gray-500 mb-2">Personlig trener & Yoga-instruktør</span>
            <p className="text-gray-600 text-center">
              Brenner for at du skal lykkes – enten det er yoga, styrke eller livsstilsendring.
            </p>
          </div>

          {/* Instruktør 2 */}
          <div className="flex flex-col items-center bg-gradient-to-t from-indigo-50 via-cyan-50 to-white rounded-xl p-7 shadow-md hover:shadow-xl transition">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-500 to-violet-300 flex items-center justify-center text-4xl font-bold text-white mb-3 shadow-lg">
              SE
            </div>
            <h3 className="font-bold text-lg mb-1">Simen Eriksen</h3>
            <span className="text-sm text-gray-500 mb-2">Styrke & Crossfit</span>
            <p className="text-gray-600 text-center">
              Sertifisert Crossfit-coach & styrketrener. Inspirerer til å presse grenser!
            </p>
          </div>
          {/* Instruktør 3 */}
          <div className="flex flex-col items-center bg-gradient-to-t from-indigo-50 via-cyan-50 to-white rounded-xl p-7 shadow-md hover:shadow-xl transition">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-violet-400 via-indigo-400 to-cyan-300 flex items-center justify-center text-4xl font-bold text-white mb-3 shadow-lg">
              AH
            </div>
            <h3 className="font-bold text-lg mb-1">Anne Haugen</h3>
            <span className="text-sm text-gray-500 mb-2">Kosthold & Personlig Trener</span>
            <p className="text-gray-600 text-center">
              Kombinerer trening og ernæring for best mulig fremgang og helse.
            </p>
          </div>
          {/* Instruktør 4 */}
          <div className="flex flex-col items-center bg-gradient-to-t from-indigo-50 via-cyan-50 to-white rounded-xl p-7 shadow-md hover:shadow-xl transition">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-400 via-violet-400 to-indigo-400 flex items-center justify-center text-4xl font-bold text-white mb-3 shadow-lg">
              FK
            </div>
            <h3 className="font-bold text-lg mb-1">Fredrik Knutsen</h3>
            <span className="text-sm text-gray-500 mb-2">Gruppetimer & Spinning</span>
            <p className="text-gray-600 text-center">
              Får alle med! Lagspiller og ekspert på energi i salen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function OmOss() {
  return (
    <section id="om" className="py-20 bg-gradient-to-tr from-indigo-500/10 to-cyan-200/10">
      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-7 items-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-700 text-center mb-4 tracking-tight">Om PulseGym</h2>
        <p className="text-center text-lg text-gray-700">
          PulseGym er et ekte lokalt treningssenter midt i hjertet av byen. Her møter du ekte mennesker, ekte resultater og ekte treningsglede – uansett nivå eller alder. Med topp moderne utstyr, profesjonelle instruktører og et hyggelig miljø brenner vi for å hjelpe deg fremover.
        </p>
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 mt-6">
          <div className="flex flex-col items-center">
            <span className="text-xl font-semibold text-indigo-700">Åpningstider</span>
            <table className="mt-2 text-gray-700 text-sm">
              <tbody>
                <tr><td>Mandag–Søndag:</td><td className="pl-2 font-bold">05:00 – 23:00</td></tr>
                <tr><td>Selvbetjent adgang</td></tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-semibold text-indigo-700">Kontaktinfo</span>
            <table className="mt-2 text-gray-700 text-sm">
              <tbody>
                <tr><td>E-post:</td><td className="pl-2 font-bold">kontakt@pulsegym.no</td></tr>
                <tr><td>Tlf:</td><td className="pl-2 font-bold">95 44 88 99</td></tr>
                <tr><td>Adresse:</td><td className="pl-2 font-bold">Treningsveien 1, 1000 Oslo</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-12 bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 text-white">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center md:justify-between gap-6 md:gap-0">
        <div className="mb-2 md:mb-0">
          <h2 className="text-2xl md:text-3xl font-bold">Klar for å bli medlem?</h2>
          <p className="text-lg mt-1">Sikre din plass blant byens mest energiske treningsmiljø!</p>
        </div>
        <div>
          <button
            onClick={() => scrollToSection('kontakt')}
            className="bg-white text-indigo-700 font-bold px-7 py-3 rounded-full shadow hover:bg-indigo-50 transition"
          >
            Kontakt oss i dag
          </button>
        </div>
      </div>
    </section>
  );
}

function Kontaktskjema() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inputs, setInputs] = useState({ name: '', email: '', message: '' });

  function handleChange(e) {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    // Simulate send
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  }

  return (
    <section id="kontakt" className="py-20 bg-white border-t border-b border-gray-100">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-700 text-center mb-7 tracking-tight">Kontakt oss</h2>
        {sent ? (
          <div className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 text-white p-8 rounded-xl shadow text-center">
            <span className="text-3xl">🎉</span>
            <p className="font-bold text-xl mt-2 mb-1">Takk for din henvendelse!</p>
            <p>Vi svarer deg vanligvis innen 1 virkedag.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-indigo-50 rounded-xl px-8 py-8 shadow flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="block mb-1 font-semibold text-indigo-700">Navn</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={inputs.name}
                onChange={handleChange}
                placeholder="Ditt navn"
                className="w-full px-4 py-2 rounded-lg border border-indigo-200 focus:border-indigo-500 focus:ring-indigo-200 outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-1 font-semibold text-indigo-700">E-post</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={inputs.email}
                onChange={handleChange}
                placeholder="din@email.no"
                className="w-full px-4 py-2 rounded-lg border border-indigo-200 focus:border-indigo-500 focus:ring-indigo-200 outline-none"
              />
            </div>
            <div>
              <label htmlFor="message" className="block mb-1 font-semibold text-indigo-700">Melding</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                value={inputs.message}
                onChange={handleChange}
                placeholder="Hvordan kan vi hjelpe deg?"
                className="w-full px-4 py-2 rounded-lg border border-indigo-200 focus:border-indigo-500 focus:ring-indigo-200 outline-none resize-y"
              ></textarea>
            </div>
            <button
              type="submit"
              className="mt-2 bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 text-white font-bold px-7 py-3 rounded-full shadow hover:opacity-90 transition disabled:opacity-60"
              disabled={loading}
            >
              {loading ? 'Sender…' : 'Send henvendelse'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-indigo-700 text-white pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-extrabold text-lg tracking-wide">PulseGym © {new Date().getFullYear()}</div>
        <div className="text-center md:text-right text-sm text-white/80">
          Din lokale treningssenter – Alltid åpent, alltid energi!
        </div>
        <div className="flex gap-4 text-white/90">
          <a href="mailto:kontakt@pulsegym.no" className="hover:text-cyan-200">kontakt@pulsegym.no</a>
          <a href="tel:95448899" className="hover:text-cyan-200">95 44 88 99</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Medlemskap />
        <Tjenester />
        <Instruktorer />
        <OmOss />
        <CTA />
        <Kontaktskjema />
      </main>
      <Footer />
    </>
  );
}

export default App;
