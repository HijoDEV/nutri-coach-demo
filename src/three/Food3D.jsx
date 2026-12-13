import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Aliments en « pâte à modeler » construits à la main avec des primitives three.js.
const mat = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.4, ...o })
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg)

function egg() {
  const g = new THREE.Group()
  const white = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f6efe4', { roughness: 0.35 }))
  white.scale.set(1, 0.55, 0.78); white.rotation.x = Math.PI
  const cap = new THREE.Mesh(new THREE.CircleGeometry(1, 48), mat('#fbf7f1', { roughness: 0.3 }))
  cap.rotation.x = -Math.PI / 2; cap.scale.set(1, 0.78, 1)
  const yolk = new THREE.Mesh(new THREE.SphereGeometry(0.46, 40, 20), mat('#f2a11d', { roughness: 0.25, clearcoat: 0.8 }))
  yolk.scale.y = 0.62; yolk.position.y = 0.06
  g.add(white, cap, yolk); return g
}
function avocado() {
  const g = new THREE.Group()
  const prof = [[0, -1.25], [0.55, -1.15], [0.9, -0.7], [0.95, -0.15], [0.72, 0.45], [0.5, 0.95], [0.25, 1.2], [0, 1.28]]
  const skin = new THREE.Mesh(lathe(prof), mat('#2e4a1c', { roughness: 0.8, clearcoat: 0.1 }))
  skin.scale.z = 0.5
  const flesh = new THREE.Mesh(lathe(prof.map(([x, y]) => [x * 0.88, y * 0.92])), mat('#cfdc7f', { roughness: 0.45 }))
  flesh.scale.z = 0.2; flesh.position.z = 0.36
  const inner = new THREE.Mesh(lathe(prof.map(([x, y]) => [x * 0.6, y * 0.66 - 0.12])), mat('#e6e9a2', { roughness: 0.45 }))
  inner.scale.z = 0.12; inner.position.set(0, -0.06, 0.48)
  const pit = new THREE.Mesh(new THREE.SphereGeometry(0.42, 40, 20), mat('#7b4a26', { roughness: 0.4, clearcoat: 0.6 }))
  pit.position.set(0, -0.3, 0.4); pit.scale.z = 0.8
  g.add(skin, flesh, inner, pit); return g
}
function salmon() {
  const g = new THREE.Group()
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.9, 0.75, 1.1, 5, 0.28), mat('#f28a5b', { roughness: 0.4 }))
  g.add(body)
  for (let i = -2; i <= 2; i++) {
    const s = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.77, 1.12, 2, 0.03), mat('#fbd2bb', { roughness: 0.5 }))
    s.position.x = i * 0.36; s.rotation.y = 0.35; g.add(s)
  }
  const skin = new THREE.Mesh(new RoundedBoxGeometry(1.92, 0.12, 1.12, 3, 0.05), mat('#8e9aa6', { roughness: 0.3, metalness: 0.2 }))
  skin.position.y = -0.38; g.add(skin)
  return g
}
function broccoli() {
  const g = new THREE.Group()
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.2, 24), mat('#9bbd5a', { roughness: 0.6 }))
  stem.position.y = -0.55; g.add(stem)
  const m = mat('#3f7a2a', { roughness: 0.85, clearcoat: 0.05 })
  const pts = [[0, 0.35, 0, 0.62], [0.5, 0.15, 0.1, 0.45], [-0.48, 0.18, 0.05, 0.47], [0.15, 0.1, 0.45, 0.42], [-0.12, 0.12, -0.45, 0.42], [0.3, 0.55, -0.2, 0.36], [-0.3, 0.55, 0.2, 0.38]]
  pts.forEach(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), m); s.position.set(x, y, z); g.add(s) })
  return g
}
function tomato() {
  const g = new THREE.Group()
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.8, 48, 24), mat('#e3321f', { roughness: 0.2, clearcoat: 0.9 }))
  b.scale.y = 0.82; g.add(b)
  const lm = mat('#3c6b22', { roughness: 0.6 })
  for (let i = 0; i < 5; i++) {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.5, 8), lm)
    const a = (i / 5) * Math.PI * 2
    leaf.position.set(Math.cos(a) * 0.2, 0.66, Math.sin(a) * 0.2); leaf.rotation.set(Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3)
    g.add(leaf)
  }
  return g
}
function blueberries() {
  const g = new THREE.Group(), m = mat('#3a4b8f', { roughness: 0.45, clearcoat: 0.3, sheen: 0.6, sheenColor: new THREE.Color('#9aa7d8') })
  ;[[0, 0, 0], [0.75, -0.1, 0.2], [0.35, 0.6, -0.1]].forEach(([x, y, z]) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 16), m); s.position.set(x, y, z); g.add(s)
    const c = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 8, 12), mat('#28335f')); c.position.set(x, y, z + 0.41); g.add(c)
  })
  return g
}
function almond() {
  const g = new THREE.Group()
  const a = new THREE.Mesh(lathe([[0, -0.9], [0.35, -0.6], [0.5, -0.1], [0.42, 0.4], [0.2, 0.8], [0, 0.95]]), mat('#b06e3c', { roughness: 0.7 }))
  a.scale.z = 0.55; g.add(a); return g
}
function oatBowl() {
  const g = new THREE.Group()
  const bowl = new THREE.Mesh(lathe([[0, -0.55], [0.6, -0.55], [0.95, -0.25], [1.1, 0.25], [1.05, 0.28], [0.9, -0.15], [0.55, -0.42], [0, -0.42]]), mat('#f3f1ec', { roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide }))
  const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.9, 0.12, 40), mat('#e9d6b0', { roughness: 0.9 }))
  fill.position.y = 0.12
  g.add(bowl, fill)
  const bm = mat('#3a4b8f', { roughness: 0.45 })
  ;[[0.3, 0.2], [-0.25, 0.35], [0.1, -0.35], [-0.45, -0.15]].forEach(([x, z]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 8), bm); s.position.set(x, 0.24, z); g.add(s) })
  const sm = mat('#e3321f', { roughness: 0.3 })
  ;[[0.5, -0.1], [-0.1, 0.05]].forEach(([x, z]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 8), sm); s.scale.y = 0.6; s.position.set(x, 0.22, z); g.add(s) })
  return g
}

// Disposition : autour du téléphone central, en profondeur.
const LAYOUT = [
  // [forme, x, y, z, échelle, rotation de base]  (desktop)
  [avocado, -5.25, 1.0, -1, 0.85, [0.25, 0.45, 0.2]],
  [egg, 5.3, 1.4, -0.5, 0.8, [1.05, 0.2, -0.15]],
  [salmon, -5.0, -3.0, 0, 0.72, [0.45, 0.7, 0.1]],
  [broccoli, 5.1, -2.5, 0.4, 0.78, [0.1, 0.4, 0.25]],
  [tomato, -6.0, 4.2, -2.5, 0.52, [0.3, 0.1, 0.3]],
  [blueberries, 3.7, -4.7, 0.6, 0.5, [0.6, 0.3, 0.1]],
  [almond, 6.0, 4.3, -2.2, 0.45, [0.5, 0.1, 0.9]],
  [oatBowl, -3.9, -5.0, -1.5, 0.62, [0.75, 0.2, 0.1]],
]
// Mobile : 4 aliments, petits, en bordure, au niveau du téléphone.
const MOBILE = { 0: [-1.8, -1.4, 0.5], 3: [1.85, -2.9, 0.5], 1: [1.75, -0.2, 0.42] }

export default function Food3D({ className = '' }) {
  const host = useRef()
  useEffect(() => {
    const el = host.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = () => el.clientWidth < 760
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    const key = new THREE.DirectionalLight('#fff6ec', 1.6); key.position.set(3, 6, 6); scene.add(key)
    scene.add(new THREE.HemisphereLight('#ffffff', '#e8e2da', 0.5))

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100); camera.position.set(0, 0, 18)
    const root = new THREE.Group(); scene.add(root)
    const items = LAYOUT.map(([make, x, y, z, s, rot], i) => {
      const g = make(); g.scale.setScalar(s); g.rotation.set(...rot)
      const pivot = new THREE.Group(); pivot.add(g); root.add(pivot)
      return { g, pivot, base: new THREE.Vector3(x, y, z), rot, phase: i * 1.3, spin: 0.12 + (i % 3) * 0.06, s }
    })

    const place = () => {
      const sm = small()
      items.forEach((it, i) => {
        // Sur mobile : les aliments se regroupent en haut et en bas du téléphone.
        const m = MOBILE[i]
        it.pos = sm && m ? new THREE.Vector3(m[0], m[1], 0) : it.base
        it.g.scale.setScalar(sm && m ? m[2] : it.s)
        it.pivot.position.copy(it.pos)
        it.pivot.visible = !sm || !!m
      })
    }
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      renderer.setSize(w, h, false); camera.aspect = w / h
      camera.position.z = w < 760 ? 22 : w < 1100 ? 21 : 18
      camera.updateProjectionMatrix(); place()
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(el)

    const ptr = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e) => { ptr.tx = (e.clientX / innerWidth) * 2 - 1; ptr.ty = (e.clientY / innerHeight) * 2 - 1 }
    addEventListener('pointermove', onMove, { passive: true })

    let visible = true, raf, t0 = performance.now(), intro = 0
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop() }); io.observe(el)
    const loop = () => {
      if (!visible) { raf = null; return }
      const t = (performance.now() - t0) / 1000
      intro = Math.min(1, intro + 0.018)
      const ease = 1 - Math.pow(1 - intro, 3)
      ptr.x += (ptr.tx - ptr.x) * 0.05; ptr.y += (ptr.ty - ptr.y) * 0.05
      root.rotation.y = ptr.x * 0.18; root.rotation.x = ptr.y * 0.1
      const sc = Math.min(1, scrollY / (el.clientHeight || 1))
      root.position.y = sc * 3
      items.forEach((it) => {
        const k = reduced ? 1 : ease
        it.pivot.scale.setScalar(k)
        it.pivot.position.set(it.pos.x * (0.6 + 0.4 * k) + ptr.x * it.pos.z * -0.12, it.pos.y + (reduced ? 0 : Math.sin(t * 0.9 + it.phase) * 0.18), it.pos.z)
        if (!reduced) { it.g.rotation.y += it.spin * 0.016; it.g.rotation.x = it.rot[0] + Math.sin(t * 0.5 + it.phase) * 0.2 }
      })
      renderer.render(scene, camera)
      raf = reduced && intro >= 1 ? null : requestAnimationFrame(loop)
      if (reduced && intro >= 1) renderer.render(scene, camera)
    }
    loop()
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove)
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.() })
      pmrem.dispose(); renderer.dispose(); el.removeChild(renderer.domElement)
    }
  }, [])
  return <div ref={host} className={'food3d ' + className} aria-hidden="true" />
}
