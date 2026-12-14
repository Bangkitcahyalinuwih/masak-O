import { useEffect, useRef, type RefObject } from 'react';

interface SplashCursorProps {
  containerRef: RefObject<HTMLElement | null>;
  simResolution?: number;
  dyeResolution?: number;
  densityDissipation?: number;
  velocityDissipation?: number;
  curl?: number;
  splatRadius?: number;
  splatForce?: number;
}

/** Curated Masak'O warm culinary fluid palette (Merah Berry, Coral, Warm Orange, Golden Amber) */
const BRAND_FLUID_COLORS: [number, number, number][] = [
  [0.85, 0.22, 0.35], // #D9385A Merah Berry
  [0.92, 0.34, 0.45], // #EB5773 Berry Coral
  [0.99, 0.49, 0.08], // #FD7E14 Oranye Hangat
  [1.0, 0.66, 0.30], // #FFA94D Golden Amber
];

/**
 * Authentic React Bits-style WebGL Navier-Stokes Fluid Splash Cursor:
 * Scoped strictly to Hero, tuned to Masak'O Berry + Warm Amber palette,
 * bursts smoothly on click, pauses automatically when Hero is offscreen,
 * and respects prefers-reduced-motion.
 */
export function SplashCursor({
  containerRef,
  simResolution = 128,
  dyeResolution = 768,
  densityDissipation = 3.2,
  velocityDissipation = 2.1,
  curl = 14,
  splatRadius = 0.22,
  splatForce = 5600,
}: SplashCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const params: WebGLContextAttributes = {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      preserveDrawingBuffer: false,
    };

    const gl2 = canvas.getContext('webgl2', params) as WebGL2RenderingContext | null;
    const isWebGL2 = Boolean(gl2);
    const gl = (gl2 ??
      canvas.getContext('webgl', params) ??
      canvas.getContext('experimental-webgl', params)) as WebGLRenderingContext | null;

    if (!gl) return;

    let halfFloatTexType: number;
    let supportLinearFiltering = false;

    if (isWebGL2 && gl2) {
      gl2.getExtension('EXT_color_buffer_float');
      supportLinearFiltering = Boolean(gl2.getExtension('OES_texture_float_linear'));
      halfFloatTexType = gl2.HALF_FLOAT;
    } else {
      const halfFloat = gl.getExtension('OES_texture_half_float');
      supportLinearFiltering = Boolean(gl.getExtension('OES_texture_half_float_linear'));
      if (!halfFloat) return;
      halfFloatTexType = halfFloat.HALF_FLOAT_OES;
    }

    gl.clearColor(0, 0, 0, 0);

    const supportRenderTextureFormat = (internalFormat: number, format: number, type: number) => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);

      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(texture);
      return status === gl.FRAMEBUFFER_COMPLETE;
    };

    const getSupportedFormat = (internalFormat: number, format: number, type: number) => {
      if (!supportRenderTextureFormat(internalFormat, format, type)) {
        if (isWebGL2 && gl2) {
          if (internalFormat === gl2.R16F) {
            return getSupportedFormat(gl2.RG16F, gl2.RG, type);
          }
          if (internalFormat === gl2.RG16F) {
            return getSupportedFormat(gl2.RGBA16F, gl2.RGBA, type);
          }
        }
        return null;
      }
      return { internalFormat, format };
    };

    const formatRGBA =
      isWebGL2 && gl2
        ? getSupportedFormat(gl2.RGBA16F, gl2.RGBA, halfFloatTexType)
        : getSupportedFormat(gl.RGBA, gl.RGBA, halfFloatTexType);
    const formatRG =
      isWebGL2 && gl2
        ? getSupportedFormat(gl2.RG16F, gl2.RG, halfFloatTexType)
        : formatRGBA;
    const formatR =
      isWebGL2 && gl2
        ? getSupportedFormat(gl2.R16F, gl2.RED, halfFloatTexType)
        : formatRGBA;

    if (!formatRGBA || !formatRG || !formatR) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Shader creation failed');
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const createProgram = (vertSrc: string, fragSrc: string) => {
      const program = gl.createProgram();
      if (!program) throw new Error('Program creation failed');
      const v = compileShader(gl.VERTEX_SHADER, vertSrc);
      const f = compileShader(gl.FRAGMENT_SHADER, fragSrc);
      gl.attachShader(program, v);
      gl.attachShader(program, f);
      gl.linkProgram(program);

      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(program, i);
        if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
      }
      return { program, uniforms };
    };

    const baseVertexShader = `
      precision highp float;
      attribute vec2 aPosition;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform vec2 texelSize;
      void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const clearShader = createProgram(
      baseVertexShader,
      `
      precision mediump float;
      varying highp vec2 vUv;
      uniform sampler2D uTexture;
      uniform float value;
      void main () {
        gl_FragColor = value * texture2D(uTexture, vUv);
      }
    `
    );

    const displayShader = createProgram(
      baseVertexShader,
      `
      precision highp float;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uTexture;
      uniform vec2 texelSize;
      void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;
        vec3 lc = texture2D(uTexture, vL).rgb;
        vec3 rc = texture2D(uTexture, vR).rgb;
        vec3 tc = texture2D(uTexture, vT).rgb;
        vec3 bc = texture2D(uTexture, vB).rgb;
        float dx = length(rc) - length(lc);
        float dy = length(tc) - length(bc);
        vec3 n = normalize(vec3(dx, dy, length(texelSize)));
        vec3 l = vec3(0.0, 0.0, 1.0);
        float diffuse = clamp(dot(n, l) + 0.72, 0.72, 1.0);
        c *= diffuse;
        float a = max(c.r, max(c.g, c.b));
        gl_FragColor = vec4(c, a);
      }
    `
    );

    const splatShader = createProgram(
      baseVertexShader,
      `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;
      void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
      }
    `
    );

    const advectionShader = createProgram(
      baseVertexShader,
      `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform vec2 dyeTexelSize;
      uniform float dt;
      uniform float dissipation;
      vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
        vec2 st = uv / tsize - 0.5;
        vec2 iuv = floor(st);
        vec2 fuv = fract(st);
        vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
        vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
        vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
        vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
        return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
      }
      void main () {
        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
        vec4 result = ${supportLinearFiltering ? 'texture2D(uSource, coord)' : 'bilerp(uSource, coord, dyeTexelSize)'};
        float decay = 1.0 + dissipation * dt;
        gl_FragColor = result / decay;
      }
    `
    );

    const divergenceShader = createProgram(
      baseVertexShader,
      `
      precision mediump float;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture2D(uVelocity, vL).x;
        float R = texture2D(uVelocity, vR).x;
        float T = texture2D(uVelocity, vT).y;
        float B = texture2D(uVelocity, vB).y;
        vec2 C = texture2D(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }
        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
      }
    `
    );

    const curlShader = createProgram(
      baseVertexShader,
      `
      precision mediump float;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }
    `
    );

    const vorticityShader = createProgram(
      baseVertexShader,
      `
      precision highp float;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;
      void main () {
        float L = texture2D(uCurl, vL).x;
        float R = texture2D(uCurl, vR).x;
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;
        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity += force * dt;
        velocity = min(max(velocity, -1000.0), 1000.0);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `
    );

    const pressureShader = createProgram(
      baseVertexShader,
      `
      precision mediump float;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;
      void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
      }
    `
    );

    const gradientSubtractShader = createProgram(
      baseVertexShader,
      `
      precision mediump float;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `
    );

    // Full-screen quad
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    const elemBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elemBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    interface FBO {
      texture: WebGLTexture | null;
      fbo: WebGLFramebuffer | null;
      width: number;
      height: number;
      texelSizeX: number;
      texelSizeY: number;
      attach: (id: number) => number;
    }

    interface DoubleFBO {
      width: number;
      height: number;
      texelSizeX: number;
      texelSizeY: number;
      read: FBO;
      write: FBO;
      swap: () => void;
    }

    const createFBO = (
      w: number,
      h: number,
      internalFormat: number,
      format: number,
      type: number,
      filter: number
    ): FBO => {
      gl.activeTexture(gl.TEXTURE0);
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);

      return {
        texture,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1 / w,
        texelSizeY: 1 / h,
        attach(id: number) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          return id;
        },
      };
    };

    const createDoubleFBO = (
      w: number,
      h: number,
      internalFormat: number,
      format: number,
      type: number,
      filter: number
    ): DoubleFBO => {
      let fbo1 = createFBO(w, h, internalFormat, format, type, filter);
      let fbo2 = createFBO(w, h, internalFormat, format, type, filter);
      return {
        width: w,
        height: h,
        texelSizeX: fbo1.texelSizeX,
        texelSizeY: fbo1.texelSizeY,
        get read() {
          return fbo1;
        },
        set read(v) {
          fbo1 = v;
        },
        get write() {
          return fbo2;
        },
        set write(v) {
          fbo2 = v;
        },
        swap() {
          const temp = fbo1;
          fbo1 = fbo2;
          fbo2 = temp;
        },
      };
    };

    const blit = (target: FBO | null) => {
      if (target == null) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      } else {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const getResolution = (resolution: number) => {
      let aspectRatio = gl.drawingBufferWidth / Math.max(1, gl.drawingBufferHeight);
      if (aspectRatio < 1) aspectRatio = 1 / aspectRatio;
      const min = Math.round(resolution);
      const max = Math.round(resolution * aspectRatio);
      return gl.drawingBufferWidth > gl.drawingBufferHeight
        ? { width: max, height: min }
        : { width: min, height: max };
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(container.clientWidth * dpr));
      const h = Math.max(1, Math.floor(container.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        return true;
      }
      return false;
    };

    resizeCanvas();

    const filtering = supportLinearFiltering ? gl.LINEAR : gl.NEAREST;
    let simRes = getResolution(simResolution);
    let dyeRes = getResolution(dyeResolution);

    let dye = createDoubleFBO(
      dyeRes.width,
      dyeRes.height,
      formatRGBA.internalFormat,
      formatRGBA.format,
      halfFloatTexType,
      filtering
    );
    let velocity = createDoubleFBO(
      simRes.width,
      simRes.height,
      formatRG.internalFormat,
      formatRG.format,
      halfFloatTexType,
      filtering
    );
    let divergence = createFBO(
      simRes.width,
      simRes.height,
      formatR.internalFormat,
      formatR.format,
      halfFloatTexType,
      gl.NEAREST
    );
    let curlFBO = createFBO(
      simRes.width,
      simRes.height,
      formatR.internalFormat,
      formatR.format,
      halfFloatTexType,
      gl.NEAREST
    );
    let pressure = createDoubleFBO(
      simRes.width,
      simRes.height,
      formatR.internalFormat,
      formatR.format,
      halfFloatTexType,
      gl.NEAREST
    );

    let colorPhase = 0;
    const nextBrandColor = (boost = 0.28) => {
      colorPhase = (colorPhase + 0.085) % BRAND_FLUID_COLORS.length;
      const i0 = Math.floor(colorPhase);
      const i1 = (i0 + 1) % BRAND_FLUID_COLORS.length;
      const frac = colorPhase - i0;
      const c0 = BRAND_FLUID_COLORS[i0];
      const c1 = BRAND_FLUID_COLORS[i1];
      return {
        r: (c0[0] + (c1[0] - c0[0]) * frac) * boost,
        g: (c0[1] + (c1[1] - c0[1]) * frac) * boost,
        b: (c0[2] + (c1[2] - c0[2]) * frac) * boost,
      };
    };

    const correctRadius = (r: number) => {
      const aspectRatio = canvas.width / Math.max(1, canvas.height);
      return aspectRatio > 1 ? r * aspectRatio : r;
    };

    const splat = (
      x: number,
      y: number,
      dx: number,
      dy: number,
      color: { r: number; g: number; b: number }
    ) => {
      gl.useProgram(splatShader.program);
      gl.uniform1i(splatShader.uniforms.uTarget, velocity.read.attach(0));
      gl.uniform1f(splatShader.uniforms.aspectRatio, canvas.width / Math.max(1, canvas.height));
      gl.uniform2f(splatShader.uniforms.point, x, y);
      gl.uniform3f(splatShader.uniforms.color, dx, dy, 0);
      gl.uniform1f(splatShader.uniforms.radius, correctRadius(splatRadius / 100));
      blit(velocity.write);
      velocity.swap();

      gl.uniform1i(splatShader.uniforms.uTarget, dye.read.attach(0));
      gl.uniform3f(splatShader.uniforms.color, color.r, color.g, color.b);
      blit(dye.write);
      dye.swap();
    };

    const pointer = {
      x: 0,
      y: 0,
      prevX: 0,
      prevY: 0,
      dx: 0,
      dy: 0,
      moved: false,
      initialized: false,
      color: nextBrandColor(0.28),
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        pointer.initialized = false;
        return;
      }

      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);

      if (!pointer.initialized) {
        pointer.prevX = nx;
        pointer.prevY = ny;
        pointer.x = nx;
        pointer.y = ny;
        pointer.initialized = true;
        return;
      }

      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = nx;
      pointer.y = ny;

      const aspect = canvas.width / Math.max(1, canvas.height);
      const rawDx = (nx - pointer.prevX) * (aspect < 1 ? aspect : 1);
      const rawDy = (ny - pointer.prevY) * (aspect > 1 ? 1 / aspect : 1);

      if (Math.abs(rawDx) > 0 || Math.abs(rawDy) > 0) {
        pointer.dx = rawDx;
        pointer.dy = rawDy;
        pointer.moved = true;
        pointer.color = nextBrandColor(0.26);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        return;
      }
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);
      // Radial click splash burst in Masak'O Berry + Amber tones
      for (let k = 0; k < 5; k++) {
        const angle = (k / 5) * Math.PI * 2 + Math.random() * 0.4;
        const speed = 220 + Math.random() * 140;
        splat(nx, ny, Math.cos(angle) * speed, Math.sin(angle) * speed, nextBrandColor(0.36));
      }
    };

    let isVisible = true;
    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '80px' }
    );
    obs.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let lastTime = performance.now();
    let rafId = 0;

    const step = (dt: number) => {
      gl.disable(gl.BLEND);

      // Curl
      gl.useProgram(curlShader.program);
      gl.uniform2f(curlShader.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(curlShader.uniforms.uVelocity, velocity.read.attach(0));
      blit(curlFBO);

      // Vorticity
      gl.useProgram(vorticityShader.program);
      gl.uniform2f(vorticityShader.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(vorticityShader.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(vorticityShader.uniforms.uCurl, curlFBO.attach(1));
      gl.uniform1f(vorticityShader.uniforms.curl, curl);
      gl.uniform1f(vorticityShader.uniforms.dt, dt);
      blit(velocity.write);
      velocity.swap();

      // Divergence
      gl.useProgram(divergenceShader.program);
      gl.uniform2f(divergenceShader.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(divergenceShader.uniforms.uVelocity, velocity.read.attach(0));
      blit(divergence);

      // Clear pressure
      gl.useProgram(clearShader.program);
      gl.uniform1i(clearShader.uniforms.uTexture, pressure.read.attach(0));
      gl.uniform1f(clearShader.uniforms.value, 0.8);
      blit(pressure.write);
      pressure.swap();

      // Pressure solver
      gl.useProgram(pressureShader.program);
      gl.uniform2f(pressureShader.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(pressureShader.uniforms.uDivergence, divergence.attach(0));
      for (let i = 0; i < 16; i++) {
        gl.uniform1i(pressureShader.uniforms.uPressure, pressure.read.attach(1));
        blit(pressure.write);
        pressure.swap();
      }

      // Gradient subtract
      gl.useProgram(gradientSubtractShader.program);
      gl.uniform2f(
        gradientSubtractShader.uniforms.texelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
      gl.uniform1i(gradientSubtractShader.uniforms.uPressure, pressure.read.attach(0));
      gl.uniform1i(gradientSubtractShader.uniforms.uVelocity, velocity.read.attach(1));
      blit(velocity.write);
      velocity.swap();

      // Advect velocity
      gl.useProgram(advectionShader.program);
      gl.uniform2f(advectionShader.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform2f(advectionShader.uniforms.dyeTexelSize, velocity.texelSizeX, velocity.texelSizeY);
      const velId = velocity.read.attach(0);
      gl.uniform1i(advectionShader.uniforms.uVelocity, velId);
      gl.uniform1i(advectionShader.uniforms.uSource, velId);
      gl.uniform1f(advectionShader.uniforms.dt, dt);
      gl.uniform1f(advectionShader.uniforms.dissipation, velocityDissipation);
      blit(velocity.write);
      velocity.swap();

      // Advect dye
      gl.uniform2f(advectionShader.uniforms.dyeTexelSize, dye.texelSizeX, dye.texelSizeY);
      gl.uniform1i(advectionShader.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(advectionShader.uniforms.uSource, dye.read.attach(1));
      gl.uniform1f(advectionShader.uniforms.dissipation, densityDissipation);
      blit(dye.write);
      dye.swap();
    };

    const render = () => {
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.BLEND);
      gl.useProgram(displayShader.program);
      gl.uniform2f(displayShader.uniforms.texelSize, 1 / canvas.width, 1 / canvas.height);
      gl.uniform1i(displayShader.uniforms.uTexture, dye.read.attach(0));
      blit(null);
    };

    const update = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.0167);
      lastTime = now;

      if (isVisible) {
        if (resizeCanvas()) {
          simRes = getResolution(simResolution);
          dyeRes = getResolution(dyeResolution);
          dye = createDoubleFBO(
            dyeRes.width,
            dyeRes.height,
            formatRGBA.internalFormat,
            formatRGBA.format,
            halfFloatTexType,
            filtering
          );
          velocity = createDoubleFBO(
            simRes.width,
            simRes.height,
            formatRG.internalFormat,
            formatRG.format,
            halfFloatTexType,
            filtering
          );
          divergence = createFBO(
            simRes.width,
            simRes.height,
            formatR.internalFormat,
            formatR.format,
            halfFloatTexType,
            gl.NEAREST
          );
          curlFBO = createFBO(
            simRes.width,
            simRes.height,
            formatR.internalFormat,
            formatR.format,
            halfFloatTexType,
            gl.NEAREST
          );
          pressure = createDoubleFBO(
            simRes.width,
            simRes.height,
            formatR.internalFormat,
            formatR.format,
            halfFloatTexType,
            gl.NEAREST
          );
        }

        if (pointer.moved) {
          pointer.moved = false;
          splat(
            pointer.x,
            pointer.y,
            pointer.dx * splatForce,
            pointer.dy * splatForce,
            pointer.color
          );
        }

        step(dt);
        render();
      }

      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [
    containerRef,
    curl,
    densityDissipation,
    dyeResolution,
    simResolution,
    splatForce,
    splatRadius,
    velocityDissipation,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4] h-full w-full mix-blend-screen"
    />
  );
}
