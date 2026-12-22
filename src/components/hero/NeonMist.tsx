import { useEffect, useRef } from "react";

const vertex = `
  attribute vec2 position;
  varying vec2 uv;
  void main() {
    uv = position * vec2(.5, -.5) + .5;
    gl_Position = vec4(position, 0., 1.);
  }
`;

const fragment = `
  precision highp float;
  varying vec2 uv;
  uniform float time;
  uniform float aspect;
  uniform sampler2D noiseField;

  // Each octave adds smaller eddies to the larger plumes.
  float turbulence(vec2 p) {
    float sum = 0.;
    float amplitude = .63;
    for (int i = 0; i < 5; i++) {
      vec2 f = fract(p);
      vec2 cell = floor(p) + f * f * (3. - 2. * f);
      sum += amplitude * (texture2D(noiseField, (cell + .5) / 256.).r * 2. - 1.);
      p = mat2(1.68, 1.18, -1.18, 1.68) * p + vec2(15., 72.);
      amplitude *= .54;
    }
    return sum;
  }

  void main() {
    float y = uv.y;
    vec2 p = vec2((uv.x - .5) * aspect + 4.5, y * 3.4);
    // Slow crosswind, rising wisps, then fine detail carried by both.
    float f = turbulence(p + vec2(5. - .082*time, 2. + .12*time));
    float g = turbulence(p + vec2(7.4 + .054*time, f + .18*time));
    float d = turbulence(p + vec2(1.4*g - .03*time, .9*f + .23*time));
    float edge = smoothstep(0., .24, y) * (1. - smoothstep(.68, 1., y));
    float density = y + (.13*f + .14*g + .105*d + .055*cos(uv.x*7.)) * edge;

    float hue = smoothstep(.17, .85, uv.x + .12*g);
    vec3 shadow = mix(vec3(101,30,98), vec3(36,68,139), hue);
    vec3 glow = mix(vec3(255,119,194), vec3(104,215,255), hue);
    vec3 rgb = (mix(shadow, glow, smoothstep(.32,.69,density)) + 16.*d) / 255.;
    rgb = mix(rgb, vec3(1.), smoothstep(.49,.95,density));
    float alpha = smoothstep(.02,.7,density) * smoothstep(0.,.2,y);
    gl_FragColor = vec4(rgb * alpha, alpha);
  }
`;

function createMist(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  // Seeded noise keeps the first frame consistent across visits.
  let seed = 807;
  const field = new Uint8Array(256 * 256);
  for (let i = 0; i < field.length; i++) {
    seed = Math.imul(seed, 1664525) + 1013904223;
    field[i] = seed >>> 24;
  }
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 256, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, field);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const time = gl.getUniformLocation(program, "time");
  const aspect = gl.getUniformLocation(program, "aspect");
  return {
    draw(seconds: number) {
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    resize(width: number, height: number) {
      gl.viewport(0, 0, width, height);
      gl.uniform1f(aspect, Math.max(5, 1.8 * width / height));
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}

export function NeonMist() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let mist: ReturnType<typeof createMist>;
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let visible = false;

    const resize = () => {
      if (!mist || !canvas.clientHeight) return;
      const scale = Math.min(1, 1200 / canvas.clientWidth, 220 / canvas.clientHeight);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      mist.resize(canvas.width, canvas.height);
    };
    const tick = (now: number) => {
      if (!last || now - last >= 32) {
        if (last) elapsed += Math.min(now - last, 100) / 1000;
        last = now;
        mist?.draw(elapsed);
        canvas.style.background = "none";
      }
      frame = requestAnimationFrame(tick);
    };
    const pause = () => {
      cancelAnimationFrame(frame);
      frame = last = 0;
    };
    const update = () => {
      if (!visible || document.hidden) return pause();
      if (frame) return;
      if (!mist) {
        const gl = canvas.getContext("webgl", { antialias: false, depth: false });
        if (!gl || !(mist = createMist(gl))) return;
        resize();
      }
      frame = requestAnimationFrame(tick);
    };
    const lost = (event: Event) => {
      event.preventDefault();
      pause();
      mist = undefined;
      canvas.style.removeProperty("background");
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const size = new ResizeObserver(resize);
    size.observe(canvas);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", update);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", update);
    return () => {
      pause();
      observer.disconnect();
      size.disconnect();
      document.removeEventListener("visibilitychange", update);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", update);
      mist?.dispose();
    };
  }, []);
  return <canvas className="hero-track__mist" ref={ref} aria-hidden="true" />;
}
