import React, { useState, useRef, useEffect } from 'react';

const T = {
  nl: { title: "AI Reclassering", subtitle: "Re-integratie Assistent", welcome: "Welkom bij AI Reclassering", welcomeText: "Ondersteuning bij uw reclasseringstraject.", info: "Reclassering NL: 088-80 41000", back: "← Terug", module: "Module", examples: "Voorbeelden", history: "Geschiedenis", download: "📄 Rapport", placeholder: "Typ of spreek uw vraag...", send: "Verstuur", footer: "AI Reclassering Demo | Nxt Era Solutions | © 2025", listening: "Luisteren...", micTitle: "Klik om te spreken", aiGen: "AI analyseert...", speechNotSupported: "Spraak niet ondersteund" },
  en: { title: "AI Probation", subtitle: "Reintegration Assistant", welcome: "Welcome to AI Probation", welcomeText: "Support for your probation trajectory.", info: "Probation NL: 088-80 41000", back: "← Back", module: "Module", examples: "Examples", history: "History", download: "📄 Report", placeholder: "Type or speak...", send: "Send", footer: "AI Probation Demo | Nxt Era Solutions | © 2025", listening: "Listening...", micTitle: "Click to speak", aiGen: "AI analyzing...", speechNotSupported: "Speech not supported" }
};

const modules = {
  supervision: { icon: '👁️', name: { nl: 'Toezicht', en: 'Supervision' }, desc: { nl: 'Begeleiding en voorwaarden', en: 'Guidance and conditions' },
    ex: { nl: ['Wat houdt toezicht in?', 'Welke voorwaarden gelden?', 'Hoe vaak moet ik me melden?', 'Wat bij overtreding?'], en: ['What is supervision?', 'What conditions apply?', 'How often must I report?', 'What if I violate?'] }},
  workpenalty: { icon: '🔨', name: { nl: 'Werkstraf', en: 'Community Service' }, desc: { nl: 'Taakstraf uitvoeren', en: 'Performing service' },
    ex: { nl: ['Hoe werkt werkstraf?', 'Waar voer ik het uit?', 'Hoeveel uren?', 'Wat als ik ziek ben?'], en: ['How does it work?', 'Where do I perform?', 'How many hours?', 'What if sick?'] }},
  ankleband: { icon: '📍', name: { nl: 'Enkelband', en: 'Ankle Monitor' }, desc: { nl: 'Elektronisch toezicht', en: 'Electronic monitoring' },
    ex: { nl: ['Hoe werkt enkelband?', 'Wat mag wel en niet?', 'Kan ik werken?', 'Hoe lang duurt het?'], en: ['How does it work?', 'What can I do?', 'Can I work?', 'How long?'] }},
  training: { icon: '📚', name: { nl: 'Gedragstraining', en: 'Training' }, desc: { nl: 'Trainingen en interventies', en: 'Training programs' },
    ex: { nl: ['Welke trainingen zijn er?', 'Hoe lang duurt training?', 'Wat leer ik?', 'Is het verplicht?'], en: ['What trainings exist?', 'How long?', 'What do I learn?', 'Is it mandatory?'] }},
  reintegration: { icon: '🏠', name: { nl: 'Re-integratie', en: 'Reintegration' }, desc: { nl: 'Terugkeer samenleving', en: 'Return to society' },
    ex: { nl: ['Hulp bij huisvesting', 'Werk vinden na detentie', 'Schuldhulp', 'Contact familie herstellen'], en: ['Help with housing', 'Finding work', 'Debt help', 'Family contact'] }},
  rights: { icon: '⚖️', name: { nl: 'Rechten', en: 'Rights' }, desc: { nl: 'Rechten en plichten', en: 'Rights and duties' },
    ex: { nl: ['Wat zijn mijn rechten?', 'Mag ik op vakantie?', 'Kan ik bezwaar maken?', 'Vertrouwelijkheid?'], en: ['What are my rights?', 'Can I travel?', 'Can I appeal?', 'Confidentiality?'] }}
};

const R = {
  nl: {
    supervision: { toezicht: `**Reclasseringstoezicht** 👁️\n\n*AI informeert over toezicht...*\n\n**Wat is het?**\nBegeleiding én controle door de reclassering op naleving van voorwaarden.\n\n**Onderdelen:**\n• Regelmatige gesprekken\n• Controle voorwaarden\n• Hulp bij gedragsverandering\n• Re-integratie ondersteuning\n\n**Cijfers 2024:**\n• 14.000 mensen onder toezicht\n• 6.000 nieuwe opdrachten\n• 56% jonger dan 35 jaar\n\n**Doel:**\nVoorkomen recidive en veilige terugkeer samenleving.\n\n📞 *Reclassering: 088-80 41000*`, voorwaarden: `**Bijzondere Voorwaarden** 📋\n\n*AI over uw voorwaarden...*\n\n**Voorbeelden:**\n✅ Meldplicht bij reclassering\n✅ Locatieverbod (gebieden)\n✅ Contactverbod (personen)\n✅ Behandelverplichting\n✅ Alcohol/drugsverbod\n✅ Gedragstraining\n✅ Schuldhulpverlening\n\n**Belangrijk:**\n• Staan in uw vonnis\n• Bespreek onduidelijkheden\n• Overtreding = consequenties\n\n⚠️ *Bij twijfel: vraag toezichthouder*`, melden: `**Meldplicht** 📅\n\n*AI over meldafspraken...*\n\n**Frequentie:**\n• Intensief: wekelijks\n• Normaal: 1-2x per maand\n• Afbouw: maandelijks\n\n**Bij melding:**\n• Bespreking situatie\n• Voortgang doelen\n• Controle voorwaarden\n\n**Afspraak verzetten:**\nMeld direct bij verhindering!\n\n📞 *Bel uw toezichthouder*`, overtreding: `**Overtreding Voorwaarden** ⚠️\n\n*AI over consequenties...*\n\n**Eerste keer:**\n• Waarschuwing\n• Gesprek\n• Aanscherping\n\n**Herhaling:**\n• Melding aan OM/rechter\n• Mogelijk terugmelding\n• Risico op hechtenis\n\n**Gevolgen:**\n• Omzetting in straf\n• Verlenging toezicht\n• Aanhouding\n\n💬 *Bespreek problemen vóór escalatie!*`, default: `**Toezicht** 👁️\n\nVragen over:\n• Wat is toezicht\n• Voorwaarden\n• Meldplicht\n• Overtreding\n\n📞 *088-80 41000*` },
    workpenalty: { werkstraf: `**Werkstraf** 🔨\n\n*AI legt uit...*\n\n**Wat is het?**\nOnbetaald werk als straf i.p.v. gevangenis.\n\n**Proces:**\n1. Rechter legt op\n2. Reclassering wijst werkplek\n3. U voert uren uit\n4. Reclassering controleert\n\n**Cijfers 2024:**\n• 28.500 werkstraffen\n• 40-240 uur gemiddeld\n\n**Werkplekken:**\n• Groenvoorziening\n• Kringloopwinkels\n• Zorginstellingen\n• Buurthuizen`, waar: `**Werkplek** 📍\n\n*AI over locaties...*\n\n**Soorten:**\n🌳 Groenvoorziening\n♻️ Kringloop/recycling\n🏥 Zorginstellingen\n🏠 Buurthuizen\n🐕 Dierenopvang\n\n**Toewijzing:**\n• Rekening met vaardigheden\n• Nabij woonplaats\n• Beschikbaarheid\n\n📞 *Bespreek wensen*`, uren: `**Werkstraf Uren** ⏱️\n\n*AI over uren...*\n\n**Aantal:**\n• Min: 20 uur\n• Max: 240 uur\n• Gem: 60-120 uur\n\n**Planning:**\n• Max 26 uur/week\n• Rekening met werk/school\n• Weekenden mogelijk\n\n**Termijn:**\n• Meestal 6-12 maanden\n\n✅ *Houd zelf uren bij!*`, ziek: `**Ziek Tijdens Werkstraf** 🤒\n\n**Direct doen:**\n1. Meld bij werkplek\n2. Informeer werkstrafbureau\n3. Doktersverklaring indien nodig\n\n**Geldig:**\n• Ziekte (bewijs)\n• Medische afspraak\n• Begrafenis naaste\n\n**Ongeldig:**\n• Geen zin\n• Te moe\n\n⚠️ *Altijd communiceren!*`, default: `**Werkstraf** 🔨\n\nVragen over:\n• Hoe het werkt\n• Werkplekken\n• Uren\n• Ziekte\n\n📞 *Werkstrafbureau*` },
    ankleband: { enkelband: `**Enkelband** 📍\n\n*AI legt uit...*\n\n**Wat is het?**\nGPS-zender die uw locatie registreert.\n\n**Cijfers 2024:**\n• 3.500 mensen\n• 700-800 per dag actief\n\n**Waarvoor:**\n• Locatieverbod\n• Huisarrest\n• Alternatief detentie\n\n**Praktisch:**\n• 24/7 registratie\n• Dagelijks opladen\n• Waterdicht\n\n📱 *Problemen? Direct bellen!*`, regels: `**Enkelband Regels** ✅\n\n**U moet:**\n✅ 24/7 dragen\n✅ Dagelijks opladen\n✅ In zones blijven\n✅ Telefoon bereikbaar\n✅ Problemen melden\n\n**U mag niet:**\n❌ Afdoen\n❌ Beschadigen\n❌ Verboden zones\n❌ Telefoon uit\n\n⚠️ *Elke overtreding wordt geregistreerd*`, werken: `**Werken met Enkelband** 💼\n\n**Mogelijk?**\nJa, vaak wel!\n\n**Voorwaarden:**\n• Werkplek toevoegen aan zones\n• Route goedkeuren\n• Werkgever informeren\n\n**Procedure:**\n1. Bespreek met toezichthouder\n2. Werkplek + route aanvragen\n3. Goedkeuring afwachten\n\n💼 *Werk helpt bij re-integratie!*`, duur: `**Duur Enkelband** ⏱️\n\n**Termijn:**\n• Weken tot maanden\n• Afhankelijk van vonnis\n• Kan vervroegd eindigen\n\n**Factoren:**\n• Gedrag\n• Overtreding\n• Risico-inschatting\n\n📋 *Staat in uw vonnis*`, default: `**Enkelband** 📍\n\nVragen over:\n• Hoe het werkt\n• Regels\n• Werken\n• Duur\n\n📱 *Bij problemen: bellen*` },
    training: { trainingen: `**Gedragstrainingen** 📚\n\n*AI over trainingen...*\n\n**Soorten:**\n• Agressieregulatie\n• Cognitieve vaardigheden\n• Verslavingshulp\n• Leefstijltraining\n• Huiselijk geweld\n\n**Cijfers 2024:**\n• 640 gedragstrainingen\n\n**Doel:**\n• Gedragsverandering\n• Inzicht in gedrag\n• Voorkomen recidive\n\n📚 *Training helpt!*`, agressie: `**Agressietraining** 😤➡️😊\n\n**Wat leer je?**\n• Herkennen triggers\n• Omgaan met boosheid\n• Alternatief gedrag\n• Communicatie\n\n**Duur:**\n• 8-12 sessies\n• Wekelijks\n• Groep of individueel\n\n**Verplicht?**\nAls rechter dit oplegt, ja.\n\n✅ *Velen ervaren het als nuttig!*`, duur: `**Duur Training** ⏱️\n\n**Gemiddeld:**\n• 8-16 weken\n• 1-2x per week\n• 2-3 uur per sessie\n\n**Afhankelijk van:**\n• Type training\n• Uw voortgang\n• Verplicht aantal uren\n\n📅 *Planning met toezichthouder*`, default: `**Training** 📚\n\nVragen over:\n• Soorten trainingen\n• Duur\n• Inhoud\n• Verplichting\n\n📞 *Reclassering*` },
    reintegration: { huisvesting: `**Hulp bij Huisvesting** 🏠\n\n*AI over wonen...*\n\n**Uitdagingen:**\n• Woningnood\n• Registratie-eisen\n• Antecedenten\n\n**Mogelijkheden:**\n• Begeleid wonen\n• Sociale huur (wachtlijst)\n• Particuliere huur\n• Tijdelijke opvang\n\n**Hulp via:**\n• Reclassering\n• Gemeente\n• Maatschappelijk werk\n• Exodus, Leger des Heils\n\n🏠 *Start vroeg met zoeken!*`, werk: `**Werk Vinden** 💼\n\n*AI over werk na detentie...*\n\n**Uitdagingen:**\n• VOG (Verklaring Omtrent Gedrag)\n• Gat in CV uitleggen\n• Vooroordelen werkgevers\n\n**Mogelijkheden:**\n• Sociale werkvoorziening\n• Re-integratiebedrijven\n• Vrijwilligerswerk eerst\n• Eigen netwerk\n\n**Hulp:**\n• Reclassering\n• Gemeente/UWV\n• Gevangenenzorg NL\n\n💼 *58% cliënten heeft dagbesteding*`, schulden: `**Schuldhulp** 💰\n\n*AI over schulden...*\n\n**Financiële problemen:**\n• 32% pleegt delict uit financiële nood\n\n**Hulp:**\n• Gemeentelijke schuldhulp\n• Budgetcoaching\n• WSNP (schuldsanering)\n• Bewindvoering\n\n**Via reclassering:**\n• Doorverwijzing\n• Begeleiding aanvraag\n• Motivatie volhouden\n\n💰 *Schulden oplossen = recidive voorkomen*`, familie: `**Familie Contact** 👨‍👩‍👧\n\n*AI over familieherstel...*\n\n**Belang:**\n• Sociaal netwerk\n• Steun bij re-integratie\n• Motivatie gedragsverandering\n\n**Hulp:**\n• Gesprekken met toezichthouder\n• Familietherapie\n• Mediation\n• Gevangenenzorg NL\n\n**Let op:**\n• Contactverbod respecteren\n• Slachtofferbelang\n\n👨‍👩‍👧 *Stap voor stap herbouwen*`, default: `**Re-integratie** 🏠\n\nVragen over:\n• Huisvesting\n• Werk\n• Schulden\n• Familie\n\n📞 *Reclassering helpt*` },
    rights: { rechten: `**Uw Rechten** ⚖️\n\n*AI informeert...*\n\n**U heeft recht op:**\n✅ Respectvolle behandeling\n✅ Informatie over uw traject\n✅ Vertrouwelijke gesprekken\n✅ Klachtenprocedure\n✅ Inzage in uw dossier\n✅ Bezwaar tegen beslissingen\n\n**Belangrijk:**\n• Rechten én plichten\n• Medewerking is verplicht\n\n⚖️ *Reclassering werkt binnen wettelijk kader*`, vakantie: `**Vakantie** ✈️\n\n*AI over reizen...*\n\n**Mag ik op vakantie?**\nAltijd toestemming vragen!\n\n**Afhankelijk van:**\n• Uw voorwaarden\n• Type toezicht\n• Enkelband: beperkt mogelijk\n\n**Procedure:**\n1. Vraag tijdig aan (weken vooruit)\n2. Bespreek met toezichthouder\n3. Toestemming OM indien nodig\n\n**Binnenland vaak makkelijker dan buitenland**\n\n✈️ *Vraag altijd eerst!*`, bezwaar: `**Bezwaar Maken** 📝\n\n*AI over bezwaar...*\n\n**Wanneer bezwaar?**\n• Oneens met beslissing\n• Voorwaarden onduidelijk\n• Behandeling oneerlijk\n\n**Procedure:**\n1. Eerst bespreken met toezichthouder\n2. Klacht bij reclassering\n3. Eventueel juridische hulp\n\n**Hulp:**\n• Juridisch Loket: 0800-8020\n• Advocaat\n\n📝 *Leg alles schriftelijk vast*`, vertrouwelijk: `**Vertrouwelijkheid** 🔒\n\n*AI over privacy...*\n\n**Wat is vertrouwelijk?**\n• Gesprekken\n• Persoonlijke info\n• Medische gegevens\n\n**Wat wordt gedeeld?**\n• Voortgang aan OM/rechter\n• Overtredingen\n• Noodzakelijk voor veiligheid\n\n**Uw dossier:**\n• Recht op inzage\n• Correctie mogelijk\n\n🔒 *Reclassering houdt zich aan privacywet*`, default: `**Rechten** ⚖️\n\nVragen over:\n• Uw rechten\n• Vakantie\n• Bezwaar\n• Vertrouwelijkheid\n\n📞 *Juridisch Loket: 0800-8020*` }
  },
  en: {
    supervision: { supervision: `**Probation Supervision** 👁️\n\n*AI explains...*\n\n**What is it?**\nGuidance and monitoring by probation service.\n\n**Components:**\n• Regular meetings\n• Condition compliance check\n• Behavior change support\n• Reintegration help\n\n**2024 figures:**\n• 14,000 under supervision\n• 6,000 new assignments\n• 56% under 35 years\n\n📞 *Probation: 088-80 41000*`, conditions: `**Special Conditions** 📋\n\n**Examples:**\n✅ Reporting duty\n✅ Location ban\n✅ Contact ban\n✅ Treatment obligation\n✅ Substance ban\n✅ Training\n\n⚠️ *In your verdict*`, report: `**Reporting Duty** 📅\n\n**Frequency:**\n• Intensive: weekly\n• Normal: 1-2x/month\n• Reduced: monthly\n\n📞 *Call when unable to attend*`, violation: `**Condition Violation** ⚠️\n\n**First time:**\n• Warning\n• Discussion\n\n**Repeat:**\n• Report to prosecutor\n• Risk of detention\n\n💬 *Discuss problems early!*`, default: `**Supervision** 👁️\n\n📞 *088-80 41000*` },
    workpenalty: { community: `**Community Service** 🔨\n\n**What is it?**\nUnpaid work as punishment.\n\n**2024:**\n• 28,500 assigned\n• 40-240 hours avg\n\n**Locations:**\n• Parks\n• Thrift stores\n• Care facilities`, where: `**Work Locations** 📍\n\n**Types:**\n🌳 Landscaping\n♻️ Recycling\n🏥 Care facilities\n🏠 Community centers\n\n📞 *Discuss preferences*`, hours: `**Hours** ⏱️\n\n• Min: 20 hours\n• Max: 240 hours\n• Deadline: 6-12 months\n\n✅ *Track your hours!*`, sick: `**Sick** 🤒\n\n1. Report to workplace\n2. Inform probation\n3. Doctor's note if needed\n\n⚠️ *Always communicate!*`, default: `**Community Service** 🔨\n\n📞 *Probation office*` },
    ankleband: { monitor: `**Ankle Monitor** 📍\n\n**What is it?**\nGPS tracker for location monitoring.\n\n**2024:**\n• 3,500 people\n• 700-800 daily\n\n**Practical:**\n• 24/7 tracking\n• Daily charging\n• Waterproof\n\n📱 *Problems? Call immediately!*`, rules: `**Rules** ✅\n\n**Must:**\n✅ Wear 24/7\n✅ Charge daily\n✅ Stay in zones\n✅ Phone reachable\n\n**Must not:**\n❌ Remove\n❌ Damage\n❌ Enter forbidden zones\n\n⚠️ *Every violation logged*`, work: `**Working** 💼\n\n**Possible?**\nYes, usually!\n\n**Requirements:**\n• Add workplace to zones\n• Approve route\n\n💼 *Work aids reintegration!*`, duration: `**Duration** ⏱️\n\n• Weeks to months\n• Per verdict\n• Can end early\n\n📋 *Check your verdict*`, default: `**Ankle Monitor** 📍\n\n📱 *Call if problems*` },
    training: { programs: `**Training Programs** 📚\n\n**Types:**\n• Aggression management\n• Cognitive skills\n• Addiction help\n• Lifestyle\n\n**2024:** 640 trainings\n\n📚 *Training helps!*`, aggression: `**Aggression Training** 😤➡️😊\n\n**Learn:**\n• Recognize triggers\n• Handle anger\n• Alternative behavior\n\n**Duration:** 8-12 sessions\n\n✅ *Many find it useful!*`, duration: `**Duration** ⏱️\n\n• 8-16 weeks\n• 1-2x weekly\n• 2-3 hours/session\n\n📅 *Plan with supervisor*`, default: `**Training** 📚\n\n📞 *Probation*` },
    reintegration: { housing: `**Housing Help** 🏠\n\n**Options:**\n• Supported living\n• Social housing\n• Private rent\n• Temporary shelter\n\n**Help from:**\n• Probation\n• Municipality\n• Social work\n\n🏠 *Start early!*`, work: `**Finding Work** 💼\n\n**Challenges:**\n• Background check\n• CV gap\n• Prejudice\n\n**Options:**\n• Social employment\n• Reintegration companies\n• Volunteer first\n\n💼 *58% have daily activity*`, debts: `**Debt Help** 💰\n\n**32% commit crime from financial need**\n\n**Help:**\n• Municipal debt help\n• Budget coaching\n• Debt restructuring\n\n💰 *Solving debt prevents recidivism*`, family: `**Family Contact** 👨‍👩‍👧\n\n**Importance:**\n• Social network\n• Support\n• Motivation\n\n**Help:**\n• Counseling\n• Family therapy\n• Mediation\n\n👨‍👩‍👧 *Rebuild step by step*`, default: `**Reintegration** 🏠\n\n📞 *Probation helps*` },
    rights: { rights: `**Your Rights** ⚖️\n\n✅ Respectful treatment\n✅ Information about trajectory\n✅ Confidential talks\n✅ Complaint procedure\n✅ File access\n✅ Appeal decisions\n\n⚖️ *Rights AND duties*`, vacation: `**Vacation** ✈️\n\n**Can I travel?**\nAlways ask permission!\n\n**Depends on:**\n• Your conditions\n• Type of supervision\n• Ankle monitor: limited\n\n✈️ *Always ask first!*`, appeal: `**Making Appeals** 📝\n\n1. First discuss with supervisor\n2. Complaint to probation\n3. Legal help if needed\n\n📝 *Document everything*`, confidential: `**Confidentiality** 🔒\n\n**Confidential:**\n• Conversations\n• Personal info\n• Medical data\n\n**Shared:**\n• Progress to prosecutor\n• Violations\n\n🔒 *Privacy law applies*`, default: `**Rights** ⚖️\n\n📞 *Legal Aid: 0800-8020*` }
  }
};

const getResp = (lang, mod, q) => {
  const mr = R[lang][mod]; if (!mr) return mr?.default;
  const ql = q.toLowerCase();
  for (const [k, v] of Object.entries(mr)) if (k !== 'default' && ql.includes(k.substring(0, 4))) return v;
  return mr.default;
};

export default function App() {
  const [lang, setLang] = useState('nl');
  const [mod, setMod] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [inp, setInp] = useState('');
  const [typing, setTyping] = useState(false);
  const [hist, setHist] = useState([]);
  const [listening, setListening] = useState(false);
  const endRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SR();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.onresult = (e) => { setInp(e.results[0][0].transcript); setListening(false); };
      recognitionRef.current.onerror = () => setListening(false);
      recognitionRef.current.onend = () => setListening(false);
    }
  }, []);

  const toggleListen = () => {
    if (!recognitionRef.current) { alert(T[lang].speechNotSupported); return; }
    if (listening) { recognitionRef.current.stop(); setListening(false); }
    else { recognitionRef.current.lang = lang === 'nl' ? 'nl-NL' : 'en-US'; recognitionRef.current.start(); setListening(true); }
  };

  const selMod = (id) => { 
    setMod(id); const m = modules[id]; 
    setMsgs([{ t: 'ai', txt: lang === 'nl' ? `Welkom bij **${m.name[lang]}**! 🤝\n\n🎤 *Spraakherkenning actief*\n✨ *AI ondersteunt uw traject*\n\n📞 *${T[lang].info}*` : `Welcome to **${m.name[lang]}**! 🤝\n\n🎤 *Speech active*\n✨ *AI supports your trajectory*\n\n📞 *${T[lang].info}*` }]); 
    if (!hist.includes(m.name[lang])) setHist([...hist, m.name[lang]]); 
  };

  const send = (txt) => { if (!txt.trim()) return; setMsgs(m => [...m, { t: 'u', txt }]); setInp(''); setTyping(true); setTimeout(() => { setMsgs(m => [...m, { t: 'ai', txt: getResp(lang, mod, txt) }]); setTyping(false); }, 800 + Math.random() * 600); };
  const report = () => { const r = `AI RECLASSERING RAPPORT\n${'='.repeat(40)}\n${new Date().toLocaleString()}\n\nReclassering NL: 088-80 41000\n\nModules: ${hist.join(', ')}\n\n${msgs.map(m => `[${m.t === 'u' ? 'VRAAG' : 'AI'}]\n${m.txt.replace(/\*\*/g, '')}`).join('\n\n')}\n\nPowered by Nxt Era Solutions`; const b = new Blob([r], { type: 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `AIReclassering-${new Date().toISOString().split('T')[0]}.txt`; a.click(); };
  const render = (txt) => txt.split('\n').map((l, i) => { let h = l.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>'); const s = l.startsWith('•') || l.startsWith('☐') || l.startsWith('✅') || l.startsWith('❌') || /^\d+\./.test(l) ? { marginLeft: 16, marginBottom: 4 } : { marginBottom: l ? 6 : 2 }; return <div key={i} style={s} dangerouslySetInnerHTML={{ __html: h || '&nbsp;' }} />; });
  const switchL = (nl) => { setLang(nl); if (mod) { setMsgs([{ t: 'ai', txt: `**${modules[mod].name[nl]}** 🤝\n\n🎤 + ✨ ${nl === 'nl' ? 'actief' : 'active'}\n\n📞 *${T[nl].info}*` }]); setHist([modules[mod].name[nl]]); }};

  const GREEN = '#2E7D32', LIGHT_GREEN = '#43A047';

  return (
    <div style={{ minHeight: '100vh', background: `linear-gradient(135deg, #1B5E20, ${GREEN}, #388E3C)`, fontFamily: 'Inter, sans-serif' }}>
      <header style={{ background: 'rgba(255,255,255,0.1)', padding: '12px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ fontSize: '1.8rem' }}>🤝</span><div><h1 style={{ margin: 0, color: 'white', fontSize: '1.3rem' }}>{T[lang].title}</h1><span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.7rem' }}>{T[lang].subtitle}</span></div></div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button onClick={() => switchL('nl')} style={{ padding: '5px 10px', background: lang === 'nl' ? 'white' : 'rgba(255,255,255,0.2)', color: lang === 'nl' ? GREEN : 'white', border: 'none', borderRadius: 5, cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}>🇳🇱</button>
            <button onClick={() => switchL('en')} style={{ padding: '5px 10px', background: lang === 'en' ? 'white' : 'rgba(255,255,255,0.2)', color: lang === 'en' ? GREEN : 'white', border: 'none', borderRadius: 5, cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}>🇬🇧</button>
            {mod && <button onClick={() => { setMod(null); setMsgs([]); setHist([]); }} style={{ marginLeft: 10, padding: '6px 14px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 6, color: 'white', cursor: 'pointer' }}>{T[lang].back}</button>}
          </div>
        </div>
      </header>
      <main style={{ padding: 20, maxWidth: 1400, margin: '0 auto' }}>
        {!mod ? (
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 28, textAlign: 'center', marginBottom: 28, color: 'white' }}>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.6rem' }}>{T[lang].welcome}</h2>
              <p style={{ margin: '0 0 15px', opacity: 0.9 }}>{T[lang].welcomeText}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 20, fontSize: '0.85rem', opacity: 0.8 }}><span>🎤 {lang === 'nl' ? 'Spraak' : 'Speech'}</span><span>✨ AI</span><span>🌍 NL/EN</span></div>
              <p style={{ marginTop: 15, padding: '10px 20px', background: 'rgba(255,255,255,0.15)', borderRadius: 8, fontSize: '0.85rem' }}>📞 {T[lang].info}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {Object.entries(modules).map(([id, m]) => (
                <button key={id} onClick={() => selMod(id)} style={{ background: 'white', border: 'none', borderRadius: 14, padding: 20, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}><span style={{ fontSize: '2.2rem' }}>{m.icon}</span><span style={{ fontWeight: 700, color: GREEN }}>{m.name[lang]}</span><span style={{ fontSize: '0.8rem', color: '#666' }}>{m.desc[lang]}</span></button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20, height: 'calc(100vh - 140px)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14 }}><div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: 8 }}>{T[lang].module}</div><div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'white' }}><span style={{ fontSize: '1.4rem' }}>{modules[mod].icon}</span><span style={{ fontWeight: 600 }}>{modules[mod].name[lang]}</span></div></div>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14, flex: 1, overflow: 'auto' }}><div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: 8 }}>{T[lang].examples}</div>{modules[mod].ex[lang].map((q, i) => <button key={i} onClick={() => send(q)} style={{ display: 'block', width: '100%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 6, padding: 10, color: 'white', cursor: 'pointer', textAlign: 'left', fontSize: '0.85rem', marginBottom: 6 }}>{q}</button>)}</div>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14 }}><div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: 8 }}>{T[lang].history}</div><div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>{hist.map((h, i) => <span key={i} style={{ background: 'rgba(67,160,71,0.5)', color: 'white', padding: '3px 8px', borderRadius: 12, fontSize: '0.75rem' }}>{h}</span>)}</div></div>
              <button onClick={report} style={{ background: `linear-gradient(135deg, #1B5E20, ${GREEN})`, border: 'none', borderRadius: 8, padding: 12, color: 'white', cursor: 'pointer', fontWeight: 600 }}>{T[lang].download}</button>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: 14, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
                {msgs.map((m, i) => (<div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, flexDirection: m.t === 'u' ? 'row-reverse' : 'row' }}><div style={{ width: 32, height: 32, borderRadius: '50%', background: m.t === 'u' ? LIGHT_GREEN : '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>{m.t === 'u' ? '👤' : '🤝'}</div><div style={{ maxWidth: '72%', padding: 12, borderRadius: 12, fontSize: '0.88rem', lineHeight: 1.5, ...(m.t === 'u' ? { background: `linear-gradient(135deg, #1B5E20, ${GREEN})`, color: 'white' } : { background: '#f5f5f5', color: '#333' }) }}>{render(m.txt)}</div></div>))}
                {typing && <div style={{ display: 'flex', gap: 10 }}><div style={{ width: 32, height: 32, borderRadius: '50%', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🤝</div><div style={{ background: '#f5f5f5', padding: 12, borderRadius: 12 }}><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontSize: '0.85rem', color: '#666' }}>{T[lang].aiGen}</span><div style={{ display: 'flex', gap: 4 }}>{[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, background: LIGHT_GREEN, borderRadius: '50%', animation: 'b 1.4s infinite', animationDelay: `${i*0.2}s` }} />)}</div></div></div></div>}
                <div ref={endRef} />
              </div>
              <form onSubmit={e => { e.preventDefault(); send(inp); }} style={{ display: 'flex', gap: 10, padding: 14, borderTop: '1px solid #e0e0e0', alignItems: 'center' }}>
                <button type="button" onClick={toggleListen} title={T[lang].micTitle} style={{ width: 44, height: 44, borderRadius: '50%', border: 'none', background: listening ? '#E74C3C' : `linear-gradient(135deg, #1B5E20, ${GREEN})`, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', animation: listening ? 'pulse 1s infinite' : 'none' }}>🎤</button>
                <input value={inp} onChange={e => setInp(e.target.value)} placeholder={listening ? T[lang].listening : T[lang].placeholder} style={{ flex: 1, padding: '10px 14px', border: '2px solid #e0e0e0', borderRadius: 8, fontSize: '0.9rem', outline: 'none', background: listening ? '#fff3f3' : 'white' }} />
                <button type="submit" style={{ padding: '10px 20px', background: `linear-gradient(135deg, #1B5E20, ${GREEN})`, color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}>{T[lang].send}</button>
              </form>
            </div>
          </div>
        )}
      </main>
      <footer style={{ background: 'rgba(0,0,0,0.2)', padding: 10, textAlign: 'center', color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>{T[lang].footer}</footer>
      <style>{`@keyframes b{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-3px)}}@keyframes pulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(231,76,60,0.7)}50%{transform:scale(1.05);box-shadow:0 0 0 10px rgba(231,76,60,0)}}*{box-sizing:border-box;margin:0}@media(max-width:900px){main>div{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
