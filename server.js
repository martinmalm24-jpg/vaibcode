require('dotenv').config({ path: '.env.local' });
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Laiendatud satiiriline kohalik fallback generaator
function generateSatiricalFallback(nimi, eriala, hobid) {
  const hobidList = hobid.split(',').map(h => h.trim()).filter(Boolean);
  const hobi = hobidList[0] || 'mõtlemine';
  const hobi2 = hobidList[1] || 'olemine';

  const templates = [
    {
      nimi: `${eriala.slice(0, 4)}${hobi.slice(0, 4)}ify`,
      loosung: `Me disruptime ${hobi.toLowerCase()} turgu tehisintellekti ja blockchainiga.`,
      kone: `Kujuta ette maailma, kus ${eriala.toLowerCase()} ja ${hobi.toLowerCase()} on ühendatud üheks sujuvaks SaaS platvormiks. ${nimi} on loonud süsteemi, mis kasutab süvamuusa-õpet, et optimeerida su igapäevast vaibi.`,
      vaartus: `$${(Math.random() * 10 + 1).toFixed(1)}B (Pre-seed)`,
      investoritsitaat: "Ma ei saanud millestki aru, aga siin on 50 miljonit dollarit. Ära helista mulle, ma helistan sulle."
    },
    {
      nimi: `Uber for ${hobi.charAt(0).toUpperCase() + hobi.slice(1)}`,
      loosung: `Sinu ${hobi.toLowerCase()} on nüüd vaid ühe kliki kaugusel. Logistika on surnud.`,
      kone: `Kas oled kunagi mõelnud, et ${hobi.toLowerCase()} võiks olla kättesaadav 24/7 läbi mobiiliäpi? Meie kasutame ${eriala.toLowerCase()} algoritme, et ühendada ${hobi.toLowerCase()} pakkujad ja fännid reaalajas. See on jagamismajanduse järgmine tase.`,
      vaartus: `$${(Math.random() * 500 + 100).toFixed(0)}M (Seed B)`,
      investoritsitaat: "See on nii skaleeritav, et ma hakkan nutma. Võta mu jaht!"
    },
    {
      nimi: `${hobi.charAt(0).toUpperCase() + hobi.slice(1)}Verse AI`,
      loosung: `Metaversum, kus ${eriala.toLowerCase()} kohtub ${hobi.toLowerCase()}ga. Virtuaalselt.`,
      kone: `NFT-d on ajaviide. Meie loome täielikult immersiivse ${hobi.toLowerCase()} kogemuse, kus ${nimi} nutikas mootor genereerib sulle uusi ${hobi.toLowerCase()} väljakutseid. Investorite sõnul on see 'future of work' ja 'future of play' korraga.`,
      vaartus: `$${(Math.random() * 100).toFixed(0)}B (Valuation based on vibes)`,
      investoritsitaat: "Ma panen oma CryptoPunk'i müüki, et sinusse investeerida. See on geniaalne."
    },
    {
      nimi: `Deep${eriala.charAt(0).toUpperCase() + eriala.slice(1)}`,
      loosung: `Tehisintellekt, mis ${hobi.toLowerCase()} paremini kui sina.`,
      kone: `Me treenisime oma LLM mudelit ainult ${hobi.toLowerCase()} andmetega. Tulemuseks on ${eriala.toLowerCase()} unistus: ${hobi.toLowerCase()}, mis ei maga, ei söö ja millel pole tundeid. Robotid tulevad ja nad teevad ${hobi.toLowerCase()} paremini kui Martin.`,
      vaartus: `Privaatne (Elon Musk on viimasel ajal palju helistanud)`,
      investoritsitaat: "See on kas inimkonna päästja või lõpp. Igal juhul, tootlus on 100x."
    },
    {
      nimi: `${hobi.charAt(0).toUpperCase() + hobi.slice(1)} & ${hobi2.charAt(0).toUpperCase() + hobi2.slice(1)} LLC`,
      loosung: `Vana kooli ${hobi.toLowerCase()} uue kooli ${eriala.toLowerCase()} kastmes.`,
      kone: `Me ei vaja pilveserverid. Me kasutame ainult orgaanilist ${hobi.toLowerCase()} energiat, mida juhitakse läbi ${nimi} patenteeritud ${eriala.toLowerCase()} filtrite. See on luksuslik, see on eksklusiivne ja see on täiesti arusaamatu tavainimesele.`,
      vaartus: `Hindamatu (Aga me nõustume 200 miljoniga)`,
      investoritsitaat: "Mu sisetunne ütleb 'jah'. Mu raamatupidaja ütleb 'ei'. Sisetunne võidab."
    }
  ];

  // Vali suvaline template
  return templates[Math.floor(Math.random() * templates.length)];
}

// Gemini API kõne
async function generateWithGemini(nimi, eriala, hobid) {
  const { GoogleGenerativeAI } = require('@google/generative-ai');
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

  // Kasutame gemini-3-pro mudelit parima kvaliteedi saavutamiseks
  const model = genAI.getGenerativeModel({ model: 'gemini-3-pro' });

  const prompt = `Sa oled satiirilise startup-ideede generaator. Loo ÜKS naljakas aga üllatavalt usutav startup-idee, mis põhineb kasutaja taustal.

Kasutaja andmed:
- Nimi: ${nimi}
- Eriala: ${eriala}
- Hobid: ${hobid}

Lisa: loominguline startupi nimi, tabav loosungitekst, 2-3-lauseline liftikõne ülepaisutatud Silicon Valley stiilis, absurdselt kõrge väärtuse hinnang ja üherealine investori reaktsioon. Ole naljakas. Tagasta JSON-vormingus väljadega: nimi, loosung, kone, vaartus, investoritsitaat.

Vasta AINULT puhta JSON-ina:
{
  "nimi": "...",
  "loosung": "...",
  "kone": "...",
  "vaartus": "...",
  "investoritsitaat": "..."
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();

  // Puhasta võimalikud markdown koodiplokid
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  return JSON.parse(cleaned);
}

// POST /generate
app.post('/generate', async (req, res) => {
  const { nimi, eriala, hobid } = req.body;

  if (!nimi || !eriala || !hobid) {
    return res.status(400).json({ viga: 'Palun täida kõik väljad.' });
  }

  try {
    const idee = await generateWithGemini(nimi, eriala, hobid);
    res.json({ idee, reziim: 'AI' });
  } catch (err) {
    console.error('Gemini API viga, kasutan satiirilist fallbacki:', err.message);

    // Kui API ebaõnnestub (nt 429), kasutame lokaalset satiirilist generaatorit
    const idee = generateSatiricalFallback(nimi, eriala, hobid);
    res.json({
      idee,
      reziim: 'Lokaalne (API kvoot täis)',
      viga: err.message.includes('429') ? 'Gemini API kvoot on hetkel täis. Siin on lokaalselt genereeritud idee!' : null
    });
  }
});

// Satiiriline Pitch Decki fallback
function generatePitchDeckFallback(nimi, ideeNimi, eriala, hobi) {
  return [
    { title: "Sissejuhatus", content: `See on ${ideeNimi}. See on tulevik. Ja ${nimi} on selle arhitekt.`, sub: "Valmistu revolutsiooniks." },
    { title: "Probleem", content: `Maailmas on liiga palju tavalisi asju ja liiga vähe ${hobi.toLowerCase()}ga seotud ${eriala.toLowerCase()} lahendusi.`, sub: "Me elame pimeduses." },
    { title: "Lahendus", content: `Meie patenteeritud algoritm optimeerib ${hobi.toLowerCase()} kogemuse 10,000x võrreldes konkurentidega (keda meil pole).`, sub: "See on maagia." },
    { title: "Turg", content: "Kõik inimesed, kellel on nutitelefon ja eksistentsiaalne tühimik südames. TAM: $14 Trillionit.", sub: "Me sihibe Marsi." },
    { title: "Ärimudel", content: "Me võtame tellimustasu asjade eest, mis varem olid tasuta, ja nimetame seda 'Premium Experience'-iks.", sub: "Subscription heaven." },
    { title: "Tiim & CTA", content: `${nimi} ja grupp AI-roboteid, kes ei küsi palka. Investeeri kohe või kahetse järgmised 50 aastat.`, sub: "To the moon 🚀" }
  ];
}

// Gemini Pitch Decki kõne
async function generatePitchDeckWithGemini(nimi, ideeNimi, eriala, hobi) {
  const { GoogleGenerativeAI } = require('@google/generative-ai');
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: 'gemini-3-pro' });

  const prompt = `Sa oled startup-guru. Loo satiiriline aga visuaalselt mõjus pitch deck startuile nimega "${ideeNimi}". 
  Asutaja: ${nimi}. 
  Valdkond: ${eriala} ja ${hobi}.

  Loo täpselt 6 slaidi sisu. Iga slaid peab olema naljakas, ülepaisutatud Silicon Valley stiilis.
  Tagasta JSON-vormingus massiiv:
  [
    {"title": "Slaidi pealkiri", "content": "Peamine sisu (1-2 lauset)", "sub": "Alapealkiri või 'kicker'"}
  ]
  Slaidid peaksid olema: 1. Intro, 2. Probleem, 3. Lahendus, 4. Turg, 5. Ärimudel, 6. Call to Action.`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  return JSON.parse(cleaned);
}

// POST /generate-pitchdeck
app.post('/generate-pitchdeck', async (req, res) => {
  const { nimi, ideeNimi, eriala, hobi } = req.body;

  try {
    let slides;
    if (GEMINI_API_KEY) {
      slides = await generatePitchDeckWithGemini(nimi, ideeNimi, eriala, hobi);
    } else {
      slides = generatePitchDeckFallback(nimi, ideeNimi, eriala, hobi);
    }
    res.json({ slides, reziim: GEMINI_API_KEY ? 'AI' : 'Lokaalne' });
  } catch (err) {
    console.error('Pitch Decki viga:', err.message);
    const slides = generatePitchDeckFallback(nimi, ideeNimi, eriala, hobi);
    res.json({ slides, reziim: 'Lokaalne (Viga)', viga: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Tartu Vaib töötab aadressil http://localhost:${PORT}`);
  console.log(`🤖 Gemini API: ${GEMINI_API_KEY ? 'seadistatud ✓' : '❌ PUUDUB'}`);
});
