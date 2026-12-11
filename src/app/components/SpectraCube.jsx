'use client'
import { useEffect, useRef, useState } from 'react'

const VERTEX_SHADER = `#version 300 es
  precision highp float;
  in vec2 a_position;
  out vec2 v_uv;

  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `#version 300 es
  precision highp float;

  in vec2 v_uv;
  out vec4 fragColor;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform mat3 u_rotation;
  uniform sampler2D u_textTex;
  uniform float u_dispersion;
  uniform float u_aspectText;

  const float CUBE_HALF = 0.78;
  const float BEVEL_WIDTH = 0.032;

  vec2 intersectBox(vec3 ro, vec3 rd, vec3 boxSize) {
    vec3 m = 1.0 / rd;
    vec3 n = m * ro;
    vec3 k = abs(m) * boxSize;
    vec3 t1 = -n - k;
    vec3 t2 = -n + k;
    float tNear = max(max(t1.x, t1.y), t1.z);
    float tFar  = min(min(t2.x, t2.y), t2.z);
    return vec2(tNear, tFar);
  }

  vec3 getBoxNormal(vec3 p, vec3 boxSize, float bevel) {
    vec3 s = sign(p);
    vec3 a = abs(p);
    vec3 d = a - (boxSize - vec3(bevel));
    vec3 edgeZone = max(d, 0.0);
    if (length(edgeZone) > 0.0001) {
      return normalize(s * edgeZone);
    }
    vec3 distToFace = boxSize - a;
    if (distToFace.x < distToFace.y && distToFace.x < distToFace.z) {
      return vec3(s.x, 0.0, 0.0);
    } else if (distToFace.y < distToFace.z) {
      return vec3(0.0, s.y, 0.0);
    } else {
      return vec3(0.0, 0.0, s.z);
    }
  }

  vec3 sampleTypography(vec2 uv) {
    vec2 textUV = uv * vec2(0.54, 0.54 * u_aspectText) + 0.5;
    if (textUV.x < 0.0 || textUV.x > 1.0 || textUV.y < 0.0 || textUV.y > 1.0) {
      return vec3(0.0);
    }
    return texture(u_textTex, textUV).rgb;
  }

  vec3 spectralColor(float t) {
    vec3 c0 = vec3(0.090, 0.184, 0.576);
    vec3 c1 = vec3(0.157, 0.518, 0.902);
    vec3 c2 = vec3(0.502, 0.792, 0.937);
    vec3 c3 = vec3(0.950, 0.975, 1.000);
    vec3 c4 = vec3(0.886, 0.780, 0.455);
    vec3 c5 = vec3(0.788, 0.443, 0.129);
    vec3 c6 = vec3(0.537, 0.212, 0.082);

    if (t < 0.16) return mix(c0, c1, t / 0.16);
    if (t < 0.33) return mix(c1, c2, (t - 0.16) / 0.17);
    if (t < 0.50) return mix(c2, c3, (t - 0.33) / 0.17);
    if (t < 0.67) return mix(c3, c4, (t - 0.50) / 0.17);
    if (t < 0.84) return mix(c4, c5, (t - 0.67) / 0.17);
    return mix(c5, c6, (t - 0.84) / 0.16);
  }

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);

    vec3 roWorld = vec3(0.0, 0.0, 3.05);
    vec3 rdWorld = normalize(vec3(uv, -1.55));

    mat3 invRot = transpose(u_rotation);
    vec3 ro = invRot * roWorld;
    vec3 rd = normalize(invRot * rdWorld);

    vec3 boxSize = vec3(CUBE_HALF);
    vec2 hit = intersectBox(ro, rd, boxSize);

    // Fondo integrado con el footer (#00293e)
    vec3 bgCol = vec3(0.0, 0.161, 0.243);

    if (hit.x > hit.y || hit.y < 0.0) {
      float grain = (hash12(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.012;
      fragColor = vec4(bgCol + grain, 1.0);
      return;
    }

    float tEnter = max(hit.x, 0.0);
    vec3 pEnter = ro + rd * tEnter;
    vec3 nEnter = getBoxNormal(pEnter, boxSize, BEVEL_WIDTH);

    float cosTheta = clamp(dot(-rd, nEnter), 0.0, 1.0);
    float fresnel = pow(1.0 - cosTheta, 3.8);

    vec3 edgeDist = boxSize - abs(pEnter);
    float maxEdge2 = max(min(edgeDist.x, edgeDist.y), min(max(edgeDist.x, edgeDist.y), edgeDist.z));
    float ridgeFactor = 1.0 - smoothstep(0.0, 0.045, maxEdge2);

    vec3 accumColor = vec3(0.0);
    vec3 weightSum = vec3(0.0);
    const int SAMPLES = 9;

    for (int i = 0; i < SAMPLES; i++) {
      float t = float(i) / float(SAMPLES - 1);
      float centeredT = (t - 0.5) * 2.0;

      float ior = 1.54 - centeredT * 0.14 * u_dispersion;
      float eta = 1.0 / ior;

      vec3 rdIn = refract(rd, nEnter, eta);
      if (length(rdIn) < 0.001) {
        rdIn = reflect(rd, nEnter);
      }
      rdIn = normalize(rdIn);

      vec2 hitInside = intersectBox(pEnter + rdIn * 0.002, rdIn, boxSize);
      float tExit = max(hitInside.y, 0.0);
      vec3 pExit = pEnter + rdIn * tExit;
      vec3 nExit = getBoxNormal(pExit, boxSize, BEVEL_WIDTH * 0.85);

      vec3 rdOut = refract(rdIn, -nExit, ior * 0.96);
      bool tir = false;
      if (length(rdOut) < 0.001) {
        rdOut = reflect(rdIn, -nExit);
        tir = true;
      }
      rdOut = normalize(rdOut);

      vec3 pExitWorld = u_rotation * pExit;
      vec3 rdOutWorld = normalize(u_rotation * rdOut);

      float planeZ = -0.32;
      float denom = rdOutWorld.z;
      vec2 samplePos;

      if (abs(denom) > 0.05) {
        float tPlane = (planeZ - pExitWorld.z) / denom;
        tPlane = clamp(tPlane, -1.8, 2.2);
        vec3 hitPlane = pExitWorld + rdOutWorld * tPlane;
        samplePos = hitPlane.xy;
      } else {
        samplePos = pExitWorld.xy + rdOutWorld.xy * 0.65;
      }

      vec3 nExitWorld = u_rotation * nExit;
      samplePos += nExitWorld.xy * (centeredT * 0.11 * u_dispersion);

      vec3 texVal = sampleTypography(samplePos);
      if (tir) {
        texVal *= 0.72;
      }

      vec3 sCol = spectralColor(t);
      float coreBoost = exp(-pow(centeredT * 1.65, 2.0)) * 0.65 + 0.35;
      accumColor += texVal * sCol * coreBoost;
      weightSum += sCol * coreBoost;

      float rimGlow = pow(ridgeFactor, 2.2) * (0.35 + 0.65 * abs(dot(nExitWorld, vec3(0.55, 0.65, 0.5))));
      accumColor += sCol * rimGlow * 0.16 * u_dispersion;
    }

    vec3 glassColor = accumColor / max(weightSum * 0.42, vec3(0.001));

    vec3 lightDir1 = normalize(vec3(0.65, 0.85, 0.75));
    vec3 lightDir2 = normalize(vec3(-0.8, -0.5, 0.6));
    vec3 halfVec1 = normalize(lightDir1 - rd);
    vec3 halfVec2 = normalize(lightDir2 - rd);

    float spec1 = pow(max(dot(nEnter, halfVec1), 0.0), 90.0);
    float spec2 = pow(max(dot(nEnter, halfVec2), 0.0), 60.0);

    vec3 edgeHighlight = vec3(0.75, 0.88, 0.98) * ridgeFactor * (0.28 + fresnel * 0.65);
    edgeHighlight += vec3(0.95, 0.98, 1.0) * (spec1 * 0.75 + spec2 * 0.35) * (0.3 + ridgeFactor * 1.4);

    float glassBodyTint = fresnel * 0.08 + ridgeFactor * 0.04;
    vec3 finalColor = bgCol + glassColor + edgeHighlight + vec3(0.18, 0.25, 0.35) * glassBodyTint;

    finalColor = (finalColor * (2.51 * finalColor + 0.03)) / (finalColor * (2.43 * finalColor + 0.59) + 0.14);

    float grain = (hash12(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.014;
    finalColor += grain;

    fragColor = vec4(clamp(finalColor, 0.0, 1.0), 1.0);
  }
`

function compileShader (gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('Error compilando shader:', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function multiplyMat3 (a, b) {
  const out = new Float32Array(9)
  for (let col = 0; col < 3; col++) {
    for (let row = 0; row < 3; row++) {
      out[col * 3 + row] =
        a[0 * 3 + row] * b[col * 3 + 0] +
        a[1 * 3 + row] * b[col * 3 + 1] +
        a[2 * 3 + row] * b[col * 3 + 2]
    }
  }
  return out
}

const rotXMat = (a) => {
  const c = Math.cos(a)
  const s = Math.sin(a)
  return new Float32Array([1, 0, 0, 0, c, s, 0, -s, c])
}

const rotYMat = (a) => {
  const c = Math.cos(a)
  const s = Math.sin(a)
  return new Float32Array([c, 0, -s, 0, 1, 0, s, 0, c])
}

const rotZMat = (a) => {
  const c = Math.cos(a)
  const s = Math.sin(a)
  return new Float32Array([c, s, 0, -s, c, 0, 0, 0, 1])
}

export default function SpectraCube ({ text = 'Daniel', dispersion = 1.15 }) {
  const canvasRef = useRef(null)
  const [unsupported, setUnsupported] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl2', {
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance'
    })

    if (!gl) {
      setUnsupported(true)
      return
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vs || !fs) return

    const program = gl.createProgram()
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Error enlazando programa:', gl.getProgramInfoLog(program))
      return
    }
    gl.useProgram(program)

    const quadBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const posLoc = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uResolutionLoc = gl.getUniformLocation(program, 'u_resolution')
    const uTimeLoc = gl.getUniformLocation(program, 'u_time')
    const uRotationLoc = gl.getUniformLocation(program, 'u_rotation')
    const uTextTexLoc = gl.getUniformLocation(program, 'u_textTex')
    const uDispersionLoc = gl.getUniformLocation(program, 'u_dispersion')
    const uAspectTextLoc = gl.getUniformLocation(program, 'u_aspectText')

    const textCanvas = document.createElement('canvas')
    textCanvas.width = 2048
    textCanvas.height = 1024
    const tCtx = textCanvas.getContext('2d')

    const textTexture = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, textTexture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    const cleanWord = (text || 'Daniel').trim() || 'Daniel'
    tCtx.fillStyle = '#000000'
    tCtx.fillRect(0, 0, textCanvas.width, textCanvas.height)

    let fontSize = 370
    if (cleanWord.length > 6) {
      fontSize = Math.max(175, Math.floor(370 * (6.2 / cleanWord.length)))
    }
    tCtx.font = `900 ${fontSize}px "Archivo Black", "Inter", system-ui, sans-serif`
    tCtx.fillStyle = '#FFFFFF'
    tCtx.textAlign = 'center'
    tCtx.textBaseline = 'middle'
    tCtx.fillText(cleanWord, textCanvas.width / 2, textCanvas.height / 2 + 12)

    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.uniform1i(uTextTexLoc, 0)
    gl.uniform1f(uAspectTextLoc, textCanvas.width / textCanvas.height)

    let rotX = 0.56
    let rotY = -0.68
    const rotZ = 0.36
    let velX = 0.0
    let velY = 0.0
    let isDragging = false
    let lastPointerX = 0
    let lastPointerY = 0
    let targetCursorX = 0
    let targetCursorY = 0
    let smoothCursorX = 0
    let smoothCursorY = 0

    const onPointerDown = (e) => {
      isDragging = true
      lastPointerX = e.clientX
      lastPointerY = e.clientY
      velX = 0
      velY = 0
      canvas.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e) => {
      targetCursorX = (e.clientX / window.innerWidth) * 2 - 1
      targetCursorY = (e.clientY / window.innerHeight) * 2 - 1

      if (!isDragging) return
      const dx = e.clientX - lastPointerX
      const dy = e.clientY - lastPointerY
      lastPointerX = e.clientX
      lastPointerY = e.clientY

      const sensitivity = 0.0065
      velY = dx * sensitivity
      velX = -dy * sensitivity
      rotY += velY
      rotX += velX
    }

    const onPointerUp = (e) => {
      if (isDragging) {
        isDragging = false
        try { canvas.releasePointerCapture(e.pointerId) } catch (_) {}
      }
    }

    const onPointerCancel = () => {
      isDragging = false
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerCancel)

    const resizeCanvas = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.max(1, Math.floor(rect.width * dpr))
      const height = Math.max(1, Math.floor(rect.height * dpr))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
    }

    const resizeObserver = new ResizeObserver(resizeCanvas)
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }
    resizeCanvas()

    let animationFrameId
    const startTime = performance.now()

    const render = (now) => {
      const elapsedSeconds = (now - startTime) * 0.001

      if (!isDragging) {
        rotX += velX
        rotY += velY
        velX *= 0.94
        velY *= 0.94
      }

      smoothCursorX += (targetCursorX - smoothCursorX) * 0.075
      smoothCursorY += (targetCursorY - smoothCursorY) * 0.075

      const parallaxPitch = smoothCursorY * 0.34
      const parallaxYaw = smoothCursorX * 0.42
      const parallaxRoll = smoothCursorX * -0.10

      const mZ = rotZMat(rotZ + parallaxRoll)
      const mY = rotYMat(rotY + parallaxYaw)
      const mX = rotXMat(rotX + parallaxPitch)
      const finalRotation = multiplyMat3(mZ, multiplyMat3(mY, mX))

      gl.uniform2f(uResolutionLoc, canvas.width, canvas.height)
      gl.uniform1f(uTimeLoc, elapsedSeconds)
      gl.uniformMatrix3fv(uRotationLoc, false, finalRotation)
      gl.uniform1f(uDispersionLoc, dispersion)
      gl.drawArrays(gl.TRIANGLES, 0, 6)

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationFrameId)
      resizeObserver.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerCancel)
      gl.deleteTexture(textTexture)
      gl.deleteBuffer(quadBuffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [text, dispersion])

  if (unsupported) {
    return (
      <div className='cube-fallback'>
        <span>{text}</span>
      </div>
    )
  }

  return (
    <canvas
      ref={canvasRef}
      className='spectra-cube-canvas'
      aria-label={`Cubo óptico 3D interactivo con el nombre ${text}`}
    />
  )
}
