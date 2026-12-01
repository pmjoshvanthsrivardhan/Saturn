'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Generates a soft circular star sprite texture so WebGL points
 * render as crisp glowing pinpoints instead of squares.
 */
function createStarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')!
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.2, 'rgba(255,255,255,0.85)')
  grad.addColorStop(0.45, 'rgba(255,255,255,0.22)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 64, 64)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

/**
 * Generates a soft radial nebula cloud texture.
 */
function createNebulaTexture(innerColor: string, midColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, innerColor)
  grad.addColorStop(0.45, midColor)
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 256)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

/**
 * Generates a high-resolution procedural Saturn atmospheric surface texture
 * with realistic equatorial cloud belts, subtle turbulence, and polar shading.
 */
function createSaturnSurfaceTexture(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const w = 1024
  const h = 512
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!

  const bumpCanvas = document.createElement('canvas')
  bumpCanvas.width = w
  bumpCanvas.height = h
  const bCtx = bumpCanvas.getContext('2d')!

  // Base latitude gradient mimicking Cassini observations of Saturn
  const latGrad = ctx.createLinearGradient(0, 0, 0, h)
  latGrad.addColorStop(0.0, '#4c4a46')  // North polar hexagon region
  latGrad.addColorStop(0.1, '#7a6f5b')
  latGrad.addColorStop(0.2, '#b9a27b')
  latGrad.addColorStop(0.3, '#cfb88f')
  latGrad.addColorStop(0.38, '#e3cfa3')
  latGrad.addColorStop(0.46, '#f0deb6') // Bright equatorial zone
  latGrad.addColorStop(0.52, '#e8d2a2')
  latGrad.addColorStop(0.58, '#c5aa7c')
  latGrad.addColorStop(0.68, '#d8be90')
  latGrad.addColorStop(0.78, '#ae946a')
  latGrad.addColorStop(0.88, '#7e715c')
  latGrad.addColorStop(1.0, '#474542')  // South polar cap
  ctx.fillStyle = latGrad
  ctx.fillRect(0, 0, w, h)

  bCtx.fillStyle = '#808080'
  bCtx.fillRect(0, 0, w, h)

  // Fine atmospheric zonal bands & subtle wavy turbulence
  for (let y = 0; y < h; y++) {
    const ny = y / h
    const bandWave =
      Math.sin(ny * 42) * 0.5 +
      Math.sin(ny * 105) * 0.3 +
      Math.cos(ny * 230) * 0.2

    const alpha = Math.abs(bandWave) * 0.09
    ctx.fillStyle = bandWave > 0 ? `rgba(255, 240, 210, ${alpha})` : `rgba(85, 62, 34, ${alpha})`
    ctx.fillRect(0, y, w, 1)

    const bVal = Math.floor(128 + bandWave * 28)
    bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`
    bCtx.fillRect(0, y, w, 1)
  }

  // Subtle zonal wind streaks
  for (let i = 0; i < 140; i++) {
    const sy = Math.random() * h
    const sx = Math.random() * w
    const sw = 80 + Math.random() * 260
    const sh = 1 + Math.random() * 3
    const light = Math.random() > 0.45
    ctx.fillStyle = light ? 'rgba(255,244,218,0.06)' : 'rgba(95,70,40,0.07)'
    ctx.fillRect(sx, sy, sw, sh)
    if (sx + sw > w) {
      ctx.fillRect(sx - w, sy, sw, sh)
    }
  }

  const map = new THREE.CanvasTexture(canvas)
  map.wrapS = THREE.RepeatWrapping
  map.colorSpace = THREE.SRGBColorSpace
  map.needsUpdate = true

  const bumpMap = new THREE.CanvasTexture(bumpCanvas)
  bumpMap.wrapS = THREE.RepeatWrapping
  bumpMap.needsUpdate = true

  return { map, bumpMap }
}

/**
 * Generates a realistic radial ring texture with C-ring, B-ring,
 * Cassini Division, A-ring, Encke Gap, and F-ring striations.
 */
function createSaturnRingTexture(): THREE.CanvasTexture {
  const w = 1024
  const h = 16
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!

  for (let x = 0; x < w; x++) {
    const t = x / (w - 1) // 0 = inner edge, 1 = outer edge
    let alpha = 0
    let r = 212
    let g = 184
    let b = 138

    const fineRipple =
      0.85 +
      0.1 * Math.sin(t * 260) +
      0.05 * Math.cos(t * 590)

    if (t < 0.05) {
      // Inner fade
      alpha = (t / 0.05) * 0.14
      r = 140; g = 122; b = 98
    } else if (t < 0.22) {
      // C Ring (faint, smoky)
      alpha = 0.16 + 0.08 * Math.sin(t * 95)
      r = 160; g = 140; b = 114
    } else if (t < 0.56) {
      // B Ring (bright, dense, golden-ivory)
      const band = 0.72 + 0.24 * Math.sin(t * 70)
      alpha = Math.min(0.95, band * fineRipple)
      r = 236; g = 205; b = 158
    } else if (t < 0.635) {
      // Cassini Division (iconic dark gap)
      alpha = 0.035
      r = 90; g = 78; b = 64
    } else if (t < 0.87) {
      // A Ring
      alpha = 0.64 * fineRipple
      r = 214; g = 188; b = 148
      // Encke Gap inside A Ring
      if (t > 0.795 && t < 0.812) {
        alpha = 0.05
      }
    } else if (t > 0.91 && t < 0.935) {
      // Narrow F Ring
      alpha = 0.36
      r = 230; g = 202; b = 158
    } else {
      alpha = Math.max(0, 0.1 * (1 - (t - 0.87) / 0.13))
    }

    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
    ctx.fillRect(x, 0, 1, h)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

export default function RealisticSpaceCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationId = 0
    let renderer: THREE.WebGLRenderer | null = null

    try {
      const scene = new THREE.Scene()
      scene.background = new THREE.Color('#000003')
      scene.fog = new THREE.FogExp2('#000005', 0.0045)

      const width = window.innerWidth
      const height = window.innerHeight
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 300)
      camera.position.set(0, 1.1, 11.5)

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      })
      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.15
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      container.appendChild(renderer.domElement)

      // ── Lighting (dramatic NASA-style solar rim + subtle cosmic fill) ──
      const ambient = new THREE.AmbientLight('#161b2e', 0.38)
      scene.add(ambient)

      const sunLight = new THREE.DirectionalLight('#fff2da', 3.4)
      sunLight.position.set(11, 7, 5)
      sunLight.castShadow = true
      sunLight.shadow.mapSize.set(1024, 1024)
      scene.add(sunLight)

      // Subtle cool rim light on dark side
      const rimLight = new THREE.DirectionalLight('#4f6bff', 0.55)
      rimLight.position.set(-10, -4, -8)
      scene.add(rimLight)

      // ── 1. Multi-layer 3D Starfield (5,500 stars) ──
      const starTexture = createStarTexture()

      const makeStarLayer = (count: number, minR: number, maxR: number, size: number) => {
        const positions = new Float32Array(count * 3)
        const colors = new Float32Array(count * 3)
        const starColors = [
          new THREE.Color('#ffffff'),
          new THREE.Color('#d8e6ff'),
          new THREE.Color('#fff2dc'),
          new THREE.Color('#ffdca8'),
        ]

        for (let i = 0; i < count; i++) {
          const r = minR + Math.random() * (maxR - minR)
          const theta = Math.random() * Math.PI * 2
          const phi = Math.acos(2 * Math.random() - 1)
          positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
          positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
          positions[i * 3 + 2] = r * Math.cos(phi)

          const c = starColors[i % starColors.length]
          const brightness = 0.55 + Math.random() * 0.45
          colors[i * 3] = c.r * brightness
          colors[i * 3 + 1] = c.g * brightness
          colors[i * 3 + 2] = c.b * brightness
        }

        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

        const mat = new THREE.PointsMaterial({
          size,
          map: starTexture,
          vertexColors: true,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          sizeAttenuation: true,
        })

        return { points: new THREE.Points(geo, mat), geo, mat }
      }

      const farStars = makeStarLayer(4200, 45, 160, 0.34)
      const nearStars = makeStarLayer(1300, 14, 48, 0.22)
      scene.add(farStars.points)
      scene.add(nearStars.points)

      // ── 2. Subtle Deep Space Nebula Clouds ──
      const nebulaTex1 = createNebulaTexture('rgba(90, 80, 210, 0.28)', 'rgba(30, 45, 110, 0.08)')
      const nebulaTex2 = createNebulaTexture('rgba(220, 145, 70, 0.2)', 'rgba(80, 45, 25, 0.06)')

      const nebulae: THREE.Sprite[] = []
      const nebulaConfigs = [
        { tex: nebulaTex1, pos: [-26, 14, -65], scale: [75, 42, 1], op: 0.22 },
        { tex: nebulaTex1, pos: [28, -16, -70], scale: [80, 48, 1], op: 0.18 },
        { tex: nebulaTex2, pos: [14, 10, -55], scale: [55, 36, 1], op: 0.18 },
      ]
      for (const cfg of nebulaConfigs) {
        const mat = new THREE.SpriteMaterial({
          map: cfg.tex,
          transparent: true,
          opacity: cfg.op,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
        const sprite = new THREE.Sprite(mat)
        sprite.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2])
        sprite.scale.set(cfg.scale[0], cfg.scale[1], cfg.scale[2])
        scene.add(sprite)
        nebulae.push(sprite)
      }

      // ── 3. Realistic 3D Saturn Group ──
      const saturnGroup = new THREE.Group()
      // Position Saturn majestically in frame (scales down gracefully on small screens)
      const isMobile = width < 768
      const baseScale = isMobile ? 0.66 : 1.0
      saturnGroup.scale.setScalar(baseScale)
      saturnGroup.position.set(0, 0.25, 0)
      saturnGroup.rotation.z = -0.22 // Classic planetary axial tilt
      scene.add(saturnGroup)

      // Planet sphere
      const { map: planetMap, bumpMap: planetBump } = createSaturnSurfaceTexture()
      const planetGeo = new THREE.SphereGeometry(2.05, 96, 96)
      const planetMat = new THREE.MeshStandardMaterial({
        map: planetMap,
        bumpMap: planetBump,
        bumpScale: 0.018,
        roughness: 0.82,
        metalness: 0.04,
      })
      const planetMesh = new THREE.Mesh(planetGeo, planetMat)
      planetMesh.castShadow = true
      planetMesh.receiveShadow = true
      saturnGroup.add(planetMesh)

      // Atmospheric Fresnel Rim Glow Shader
      const atmoGeo = new THREE.SphereGeometry(2.14, 64, 64)
      const atmoMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          sunDir: { value: new THREE.Vector3(11, 7, 5).normalize() },
        },
        vertexShader: `
          varying vec3 vNormalWorld;
          varying vec3 vViewDir;
          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vNormalWorld = normalize(mat3(modelMatrix) * normal);
            vViewDir = normalize(cameraPosition - worldPos.xyz);
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
        fragmentShader: `
          uniform vec3 sunDir;
          varying vec3 vNormalWorld;
          varying vec3 vViewDir;
          void main() {
            float rim = pow(clamp(0.72 - dot(vNormalWorld, -vViewDir), 0.0, 1.0), 3.4);
            float sunFactor = smoothstep(-0.35, 0.75, dot(vNormalWorld, sunDir));
            vec3 warmGlow = vec3(1.0, 0.76, 0.42);
            vec3 coolGlow = vec3(0.28, 0.38, 0.75);
            vec3 col = mix(coolGlow * 0.22, warmGlow, sunFactor);
            gl_FragColor = vec4(col, rim * (0.28 + 0.62 * sunFactor));
          }
        `,
      })
      const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat)
      saturnGroup.add(atmoMesh)

      // Planetary Rings (radial UV remapped)
      const innerR = 2.55
      const outerR = 4.95
      const ringGeo = new THREE.RingGeometry(innerR, outerR, 180, 4)
      const posAttr = ringGeo.attributes.position
      const uvAttr = ringGeo.attributes.uv
      const v3 = new THREE.Vector3()
      for (let i = 0; i < posAttr.count; i++) {
        v3.fromBufferAttribute(posAttr, i)
        const rad = v3.length()
        const u = (rad - innerR) / (outerR - innerR)
        uvAttr.setXY(i, u, 0.5)
      }
      ringGeo.attributes.uv.needsUpdate = true

      const ringTex = createSaturnRingTexture()
      const ringMat = new THREE.MeshStandardMaterial({
        map: ringTex,
        transparent: true,
        side: THREE.DoubleSide,
        roughness: 0.72,
        metalness: 0.08,
        alphaTest: 0.01,
      })
      const ringMesh = new THREE.Mesh(ringGeo, ringMat)
      ringMesh.rotation.x = Math.PI * 0.415
      ringMesh.receiveShadow = true
      saturnGroup.add(ringMesh)

      // ── Mouse Parallax & Scroll Choreography ──
      let targetMouseX = 0
      let targetMouseY = 0
      let currentMouseX = 0
      let currentMouseY = 0
      let scrollProgress = 0

      const onMouseMove = (e: MouseEvent) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2
      }
      const onScroll = () => {
        const maxScroll = Math.max(1, window.innerHeight * 2.2)
        scrollProgress = Math.min(1, window.scrollY / maxScroll)
      }

      window.addEventListener('mousemove', onMouseMove, { passive: true })
      window.addEventListener('scroll', onScroll, { passive: true })

      const onResize = () => {
        if (!renderer) return
        const w = window.innerWidth
        const h = window.innerHeight
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
        const mobile = w < 768
        saturnGroup.scale.setScalar(mobile ? 0.66 : 1.0)
      }
      window.addEventListener('resize', onResize)

      const clock = new THREE.Clock()

      const animate = () => {
        animationId = requestAnimationFrame(animate)
        const elapsed = clock.getElapsedTime()

        // Smooth mouse & scroll interpolation
        currentMouseX += (targetMouseX - currentMouseX) * 0.04
        currentMouseY += (targetMouseY - currentMouseY) * 0.04

        // Slow majestic planetary rotation
        planetMesh.rotation.y = elapsed * 0.045
        ringMesh.rotation.z = elapsed * 0.008

        // Starfield slow galactic drift
        farStars.points.rotation.y = elapsed * 0.006
        farStars.points.rotation.x = elapsed * 0.002
        nearStars.points.rotation.y = elapsed * 0.011

        // Apple-style scroll transition: Saturn glides deeper & slightly right as user scrolls
        saturnGroup.position.y = 0.25 + scrollProgress * 2.6
        saturnGroup.position.x = scrollProgress * 2.4
        saturnGroup.position.z = -scrollProgress * 4.5

        // Smooth camera parallax
        camera.position.x = currentMouseX * 0.55
        camera.position.y = 1.1 - currentMouseY * 0.35 - scrollProgress * 0.4
        camera.lookAt(0, 0.15, 0)

        renderer!.render(scene, camera)
      }

      animate()

      return () => {
        cancelAnimationFrame(animationId)
        window.removeEventListener('mousemove', onMouseMove)
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onResize)

        planetGeo.dispose()
        planetMat.dispose()
        planetMap.dispose()
        planetBump.dispose()
        atmoGeo.dispose()
        atmoMat.dispose()
        ringGeo.dispose()
        ringMat.dispose()
        ringTex.dispose()
        farStars.geo.dispose()
        farStars.mat.dispose()
        nearStars.geo.dispose()
        nearStars.mat.dispose()
        starTexture.dispose()
        nebulaTex1.dispose()
        nebulaTex2.dispose()
        nebulae.forEach((n) => n.material.dispose())

        if (renderer) {
          renderer.dispose()
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement)
          }
        }
      }
    } catch (err) {
      console.error('[RealisticSpaceCanvas] WebGL init failed:', err)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none bg-black"
      aria-hidden="true"
    />
  )
}
