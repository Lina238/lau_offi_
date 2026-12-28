import { Suspense, forwardRef, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, useAnimations } from '@react-three/drei'
import { EffectComposer } from '@react-three/postprocessing'
import * as THREE from 'three'
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { SketchEffect } from './SketchEffect'

useGLTF.preload('/models/dragon.glb')

const Sketch = forwardRef(function Sketch({ strength }, ref) {
  const effect = useMemo(() => new SketchEffect({ strength }), [strength])
  return <primitive ref={ref} object={effect} dispose={null} />
})

function toonRamp(steps) {
  const data = new Uint8Array(steps.length * 4)
  steps.forEach((v, i) => data.set([v, v, v, 255], i * 4))
  const tex = new THREE.DataTexture(data, steps.length, 1, THREE.RGBAFormat)
  tex.minFilter = tex.magFilter = THREE.NearestFilter
  tex.needsUpdate = true
  return tex
}
const RAMP = toonRamp([95, 175, 255])

function Dragon({ variant, ...props }) {
  const group = useRef()
  const { scene, animations } = useGLTF('/models/dragon.glb')
  const model = useMemo(() => cloneSkinned(scene), [scene])
  const { actions, mixer } = useAnimations(animations, group)

  const look = variant === 'fire'
    ? { body: '#e0482a', emissive: '#5a0d00', eyes: [6, 3.2, 0.6], ink: '#2a0905' }
    : { body: '#4f8dff', emissive: '#041a4a', eyes: [0.8, 3.5, 6], ink: '#06122e' }

  useEffect(() => {
    model.traverse((o) => {
      if (!o.isMesh) return
      o.frustumCulled = false
      const old = o.material
      if (old.name === 'EYES') {
        o.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(...look.eyes), toneMapped: false, transparent: true, map: old.map })
      } else {
        o.material = new THREE.MeshToonMaterial({
          color: look.body,
          emissive: look.emissive,
          gradientMap: RAMP,
          normalMap: old.normalMap,
          normalScale: new THREE.Vector2(1.4, 1.4),
          side: THREE.DoubleSide,
        })
      }
    })
  }, [model])

  useEffect(() => {
    const a = actions[Object.keys(actions)[0]]
    if (!a) return
    a.reset().play()
    a.time = variant === 'fire' ? 0 : a.getClip().duration * 0.45
    mixer.timeScale = 0.9
  }, [actions, mixer, variant])

  return (
    <group ref={group} {...props}>
      <primitive object={model} />
    </group>
  )
}

function Particles({ side, count = 140 }) {
  const ref = useRef()
  const { pos, spd } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos.set([side * (0.5 + Math.random() * 7), (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4], i * 3)
      spd[i] = 0.3 + Math.random() * 0.8
    }
    return { pos, spd }
  }, [count, side])
  useFrame((_, d) => {
    const p = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      let y = p.getY(i) + (side < 0 ? spd[i] : -spd[i] * 0.6) * d
      if (y > 4.5) y = -4.5
      if (y < -4.5) y = 4.5
      p.setY(i, y)
      p.setX(i, p.getX(i) + Math.sin(y * 2 + i) * 0.003)
    }
    p.needsUpdate = true
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={side < 0 ? 0.07 : 0.06}
        color={side < 0 ? '#ffb347' : '#e8f4ff'}
        transparent
        opacity={0.9}
        depthWrite={false}
        toneMapped={false}
      />
    </points>
  )
}

export default function Hero3D({ debug }) {
  const wrap = useRef()
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])
  const narrow = typeof window !== 'undefined' && window.innerWidth < 760
  const gap = narrow ? 0.95 : 1.75
  return (
    <div ref={wrap} className="hero-canvas">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.3, 9], fov: narrow ? 52 : 36, near: 1, far: 40 }}
        gl={{ alpha: true, antialias: true, premultipliedAlpha: false }}
      >
        <ambientLight intensity={0.7} />
        <hemisphereLight args={['#fff4ea', '#3a2440', 0.7]} />
        <directionalLight position={[0, 6, 4]} intensity={2.6} color="#fff6ee" />
        <directionalLight position={[-6, 1, 2]} intensity={1.6} color="#ffb070" />
        <directionalLight position={[6, 1, 2]} intensity={1.6} color="#9cc8ff" />
        <Suspense fallback={null}>
          {/* squelette : Y en haut, tête vers +Z, ~27 d'envergure -> échelle 0.2 */}
          <Dragon variant="fire" scale={narrow ? 0.17 : 0.27} position={[-gap, narrow ? 0.1 : -0.45, 0]} rotation={[0, Math.PI / 2 - 0.5, 0]} />
          <Dragon variant="ice" scale={narrow ? 0.17 : 0.27} position={[gap, narrow ? 0.1 : -0.45, 0]} rotation={[0, -Math.PI / 2 + 0.5, 0]} />
        </Suspense>
        <Particles side={-1} count={narrow ? 70 : 140} />
        <Particles side={1} count={narrow ? 70 : 140} />
        <EffectComposer multisampling={0} disableNormalPass>
          <Sketch strength={3} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
