// Génère les voix du parcours d'inscription avec ElevenLabs.
// Usage :
//   ELEVENLABS_API_KEY=... ELEVENLABS_VOICE_ID=... node scripts/voice.mjs
// Écrit public/voice/<id>.mp3 et src/funnel/voice.json. Ne regénère pas un fichier dont le texte n'a pas changé.
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { voiceLines } from '../src/funnel/script.js'

const KEY = process.env.ELEVENLABS_API_KEY
const VOICE = process.env.ELEVENLABS_VOICE_ID
const MODEL = process.env.ELEVENLABS_MODEL || 'eleven_multilingual_v2'
if (!KEY || !VOICE) { console.error('Il manque ELEVENLABS_API_KEY ou ELEVENLABS_VOICE_ID (une voix féminine française de ta bibliothèque ElevenLabs).'); process.exit(1) }

const OUT = new URL('../public/voice/', import.meta.url), MAN = new URL('../src/funnel/voice.json', import.meta.url)
mkdirSync(OUT, { recursive: true })
const man = existsSync(MAN) ? JSON.parse(readFileSync(MAN, 'utf8')) : {}
const lines = voiceLines()

for (const [id, text] of Object.entries(lines)) {
  const h = createHash('sha1').update(VOICE + MODEL + text).digest('hex').slice(0, 8)
  const file = `${id}-${h}.mp3`
  if (man[id] === file && existsSync(new URL(file, OUT))) { console.log('=', id); continue }
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': KEY, 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: MODEL, language_code: 'fr', voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true } }),
  })
  if (!r.ok) { console.error('Échec', id, r.status, await r.text()); process.exit(1) }
  writeFileSync(new URL(file, OUT), Buffer.from(await r.arrayBuffer()))
  man[id] = file
  console.log('+', id)
}
for (const id of Object.keys(man)) if (!(id in lines)) delete man[id]
writeFileSync(MAN, JSON.stringify(man, null, 2) + '\n')
console.log(Object.keys(man).length, 'voix prêtes.')
