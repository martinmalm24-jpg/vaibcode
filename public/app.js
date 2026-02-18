const vorm = document.getElementById('generaatorVorm');
const nupp = document.getElementById('genereeriNupp');
const uusIdeeNupp = document.getElementById('uusIdee');
const pitchDeckNupp = document.createElement('button');
pitchDeckNupp.id = 'pitchDeckNupp';
pitchDeckNupp.className = 'btn-secondary btn-deck';
pitchDeckNupp.innerHTML = '📊 Vaata Pitch Deck-i';
document.querySelector('.tulemused-nupud').insertBefore(pitchDeckNupp, document.getElementById('uuesti'));

const uuestiNupp = document.getElementById('uuesti');
const tulemused = document.getElementById('tulemused');
const ideeKaart = document.getElementById('ideeKaart');
const vigaTeade = document.getElementById('viga-teade');
const vigaTekst = document.getElementById('viga-tekst');

// Praegused kasutaja andmed
let praegusedAndmed = null;
let viimaneIdee = null;

function setLoading(btn, loading) {
    btn.disabled = loading;
    const text = btn.querySelector('.btn-text');
    const loader = btn.querySelector('.btn-loader');
    if (text) text.hidden = loading;
    if (loader) loader.hidden = !loading;
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function kuvaIdee(idee, reziim, viga) {
    viimaneIdee = idee;
    ideeKaart.innerHTML = `
    <div class="kaart-badge">🚀 Sinu startup ${reziim ? `<span class="reziim-pill">${reziim}</span>` : ''}</div>
    ${viga ? `<p class="viga-notice">⚠️ ${escapeHtml(viga)}</p>` : ''}
    <h2 class="kaart-nimi">${escapeHtml(idee.nimi)}</h2>
    <p class="kaart-loosung">"${escapeHtml(idee.loosung)}"</p>

    <div class="kaart-sektsion">
      <div class="sektsion-label">🎤 Liftikõne</div>
      <p class="kaart-kone">${escapeHtml(idee.kone)}</p>
    </div>

    <div class="kaart-rida">
      <div class="kaart-sektsion kaart-vaartus-blokk">
        <div class="sektsion-label">💰 Väärtushinnang</div>
        <p class="kaart-vaartus">${escapeHtml(idee.vaartus)}</p>
      </div>
    </div>

    <div class="kaart-sektsion kaart-investor">
      <div class="sektsion-label">🧐 Investori reaktsioon</div>
      <blockquote class="kaart-tsitaat">${escapeHtml(idee.investoritsitaat)}</blockquote>
    </div>
  `;

    // Animatsioon
    ideeKaart.style.animation = 'none';
    ideeKaart.offsetHeight; // reflow
    ideeKaart.style.animation = '';

    tulemused.hidden = false;
    vigaTeade.hidden = true;
    tulemused.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function genereeri(andmed, btn) {
    setLoading(btn, true);
    vigaTeade.hidden = true;

    try {
        const vastus = await fetch('/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(andmed),
        });

        const data = await vastus.json();

        if (!vastus.ok && !data.idee) {
            throw new Error(data.viga || 'Serveri viga');
        }

        kuvaIdee(data.idee, data.reziim, data.viga);
    } catch (err) {
        console.error(err);
        vigaTekst.textContent = `😬 ${err.message}`;
        vigaTeade.hidden = false;
        tulemused.hidden = true;
        vigaTeade.scrollIntoView({ behavior: 'smooth' });
    } finally {
        setLoading(btn, false);
    }
}

// Vormi esitamine
vorm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nimi = document.getElementById('nimi').value.trim();
    const eriala = document.getElementById('eriala').value.trim();
    const hobid = document.getElementById('hobid').value.trim();

    if (!nimi || !eriala || !hobid) return;

    praegusedAndmed = { nimi, eriala, hobid };
    await genereeri(praegusedAndmed, nupp);
});

// "Genereeri uus idee" nupp
uusIdeeNupp.addEventListener('click', async () => {
    if (!praegusedAndmed) return;
    await genereeri(praegusedAndmed, uusIdeeNupp);
});

// "Vaata Pitch Deck-i" nupp
pitchDeckNupp.addEventListener('click', () => {
    if (!viimaneIdee || !praegusedAndmed) return;

    // Salvestame andmed pitchdecki lehe jaoks
    const deckData = {
        nimi: praegusedAndmed.nimi,
        eriala: praegusedAndmed.eriala,
        hobi: praegusedAndmed.hobid.split(',')[0].trim(),
        ideeNimi: viimaneIdee.nimi
    };

    sessionStorage.setItem('currentDeckData', JSON.stringify(deckData));
    window.open('/pitchdeck.html', '_blank');
});

// "Muuda andmeid" nupp
uuestiNupp.addEventListener('click', () => {
    tulemused.hidden = true;
    vigaTeade.hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('nimi').focus();
});
