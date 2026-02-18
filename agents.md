# Tartu Vaib – Satiiriline Startup Ideede Generaator

> Projekti nimi: **Tartu Vaib**  
> Versioon: 2.0.0 (Gemini Edition)  
> Keel: Eesti  
> Tehnoloogiad: Node.js, Express, Gemini AI (Google Generative AI)

---

## Projekti kirjeldus

**Tartu Vaib** on satiiriline veebirakendus, mis genereerib kasutaja tausta põhjal ühe "üllatavalt usutava" aga samas absurdse startup-idee. Erinevalt tavalistest generaatoritest, pakub see rakendus täielikku Silicon Valley paketti: nimest kuni investori reaktsioonini.

---

## Peamised omadused

### 1. 🎭 Satiiriline AI-genereerimine
- Kasutaja sisestab: **nimi**, **eriala**, **hobid**.
- Rakendus loob **ÜHE** unikaalse startup-idee.
- Sisu on satiiriline, ülepaisutatud ja naljakas.

### 2. 📦 Täielik Startup-pakett
Iga genereeritud idee sisaldab:
- **Loominguline nimi**: Meeldejääv ja "startupilik".
- **Tabav loosung**: Üks lause, mis "muudab maailma".
- **Liftikõne**: 2-3 lauset Silicon Valley stiilis entusiasmi.
- **Absurdne väärtushinnang**: Miljarditesse ulatuv suvaline arv.
- **Investori reaktsioon**: Üherealine tsitaat tüüpiliselt investorilt.

### 3. 🤖 Gemini AI integratsioon
- Kasutatakse **Google Gemini API-t** (`gemini-2.0-flash-lite`).
- Arhiiv: Varem kasutati OpenAI-d, kuid nüüd on rakendus täielikult Gemini-põhine.
- Konfigureerimine läbi `.env.local` faili.

### 4. 🎨 Elegantne roosa & tume teema
- **Tume teema**: Silmi säästev `#0a0a0f` taust.
- **Roosa aktsendid**: Elegantne `#ff6eb4` ja `#ff3d9a` värvigamma.
- **Glassmorphism**: Kaasaegne klaasiefektiga kasutajaliides.
- **Micro-animatsioonid**: Soolo-kaardi ilmumine ja nupu hover-efektid.

---

## Tehniline arhitektuur

```
vaibcode/
├── server.js          # Express server + Gemini SDK integratsioon
├── package.json       # Node.js sõltuvused (@google/generative-ai)
├── .env.local         # Muutuja GEMINI_API_KEY
├── agents.md          # See fail – tarkvara omadused
└── public/
    ├── index.html     # Kasutajaliides (Eesti keeles)
    ├── style.css      # Elegantne roosa & tume CSS
    └── app.js         # Dünaamiline sisu laadimine ja animatsioonid
```

---

## API ja andmevahetus

| Meetod | URL | Kirjeldus |
|--------|-----|-----------|
| `POST` | `/generate` | Genereerib satiirilise startup-idee |

### Väljundvorming (JSON)
```json
{
  "idee": {
    "nimi": "AppName",
    "loosung": "Muudame maailma...",
    "kone": "Kujuta ette...",
    "vaartus": "$4.2B",
    "investoritsitaat": "Take my money!"
  }
}
```

---

## Käivitamine

1. Installi sõltuvused: `npm install`
2. Lisa `GEMINI_API_KEY=...` faili `.env.local`.
3. Käivita: `node server.js`
4. Külasta: `http://localhost:3000`
