// Voix du parcours.
// 1. Fichier ElevenLabs pré-généré (public/voice/<id>.mp3, listé dans voice.json) si disponible.
// 2. Sinon, synthèse vocale du navigateur, voix française féminine de préférence.
import FILES from './voice.json'

let audio = null, token = 0, frVoice = null
const subs = new Set()
let speaking = false
const set = (v) => { speaking = v; subs.forEach((f) => f(v)) }
export const onSpeaking = (f) => { subs.add(f); f(speaking); return () => subs.delete(f) }

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
const FEMALE = /amélie|amelie|audrey|aurélie|aurelie|marie|julie|céline|celine|hortense|denise|eloise|élise|elise|léa|vivienne|charlotte|joséphine|female|femme/i
function pickVoice() {
  if (!synth) return null
  const v = synth.getVoices().filter((x) => /^fr/i.test(x.lang))
  return v.find((x) => x.lang === 'fr-FR' && FEMALE.test(x.name)) || v.find((x) => FEMALE.test(x.name)) || v.find((x) => /google/i.test(x.name) && x.lang === 'fr-FR') || v.find((x) => x.lang === 'fr-FR') || v[0] || null
}
if (synth) { frVoice = pickVoice(); synth.addEventListener?.('voiceschanged', () => { frVoice = pickVoice() }) }

export function stop() {
  token++
  if (audio) { audio.pause(); audio = null }
  synth?.cancel()
  set(false)
}

// lines : [{ id, text }] lus l'un après l'autre. `text` sert à la synthèse du navigateur (peut contenir le prénom).
export function speak(lines) {
  stop()
  const t = token, list = lines.filter(Boolean)
  const next = (i) => {
    if (t !== token) return
    if (i >= list.length) { set(false); return }
    const { id, text } = list[i]
    set(true)
    if (FILES[id]) {
      audio = new Audio(`/voice/${FILES[id]}`)
      audio.onended = () => next(i + 1)
      audio.onerror = () => next(i + 1)
      audio.play().catch(() => { if (t === token) set(false) })
      return
    }
    if (!synth) { set(false); return }
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'fr-FR'; u.rate = 1.03; u.pitch = 1.04
    if (frVoice) u.voice = frVoice
    u.onend = () => next(i + 1)
    u.onerror = () => { if (t === token) set(false) }
    synth.speak(u)
  }
  next(0)
}
export const hasVoice = () => !!synth || Object.keys(FILES).length > 0
