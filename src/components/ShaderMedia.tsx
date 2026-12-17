import { useEffect, useRef } from 'react'

/**
 * Generative "video" panels rendered with WebGL. Each `visual` is a different
 * animated scene tied to a research theme:
 *   0 aurora (hero)  1 contour map  2 volatility lines
 *   3 city lights + corridor  4 fiscal bars  5 perspective grid
 * If `video` is given, a real <video> is used instead.
 */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`

const FRAG = `
precision highp float;
uniform vec2 r; uniform float t; uniform vec2 m; uniform int mode; uniform float seed;

float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+17.1;a*=.5;}return v;}

void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);
  vec3 col=vec3(0.);
  float T=t+seed*10.;

  if(mode==0){
    vec2 q=p*1.3;
    float w=fbm(q*1.4+vec2(T*.04,-T*.03));
    float n=fbm(q*1.6+w*1.8+vec2(-T*.05,T*.02));
    vec2 mm=(m-.5)*vec2(r.x/min(r.x,r.y),r.y/min(r.x,r.y));
    float d=length(p-mm);
    vec3 a=vec3(.015,.012,.02), b=vec3(.10,.09,.28), c=vec3(.92,.42,.20), e=vec3(.98,.88,.74);
    float lift=smoothstep(.9,-.6,p.y)*.22;
    n+=lift;
    col=mix(a,b,smoothstep(.22,.52,n));
    col=mix(col,c,smoothstep(.48,.72,n)*.9);
    col=mix(col,e,smoothstep(.66,.86,n)*.7);
    float k=n*18.; float f=fract(k);
    col+=vec3(1.)*smoothstep(.04,.0,min(f,1.-f))*.035;
    col+=c*.28*exp(-d*2.4);
    col*=.9+.35*smoothstep(1.2,.0,length(p-vec2(0.,-.45)));
  } else if(mode==1){
    float h=fbm(p*1.8+vec2(T*.015,seed));
    float k=h*16.;
    float f=fract(k);
    float line=smoothstep(.07,.0,min(f,1.-f));
    float band=step(abs(floor(k)-8.),.5);
    vec3 bg=vec3(.035,.045,.04);
    col=bg+vec3(.10,.12,.10)*h;
    col+=line*mix(vec3(.55,.60,.54),vec3(.98,.55,.25),band)*(.55+.45*band);
    vec2 tr=vec2(sin(T*.21)*.55,cos(T*.17)*.32);
    float dd=length(p-tr);
    col+=vec3(1.,.62,.3)*(smoothstep(.018,.0,dd)+.25*exp(-dd*14.));
    float ring=fract(T*.4);
    col+=vec3(1.,.62,.3)*smoothstep(.006,.0,abs(dd-ring*.25))*(1.-ring)*.8;
  } else if(mode==2){
    col=vec3(.03,.03,.05);
    for(int i=0;i<28;i++){
      float fi=float(i);
      float y0=-.5+fi*.037;
      float env=exp(-p.x*p.x*5.);
      float off=(fbm(vec2(p.x*2.6+T*.12,fi*.53+seed))-.45)*.32*env;
      float l=smoothstep(.0035,.0,abs(p.y-(y0+off)));
      float acc=step(abs(fi-17.),.5);
      col+=l*mix(vec3(.62,.64,.78),vec3(.98,.55,.25),acc)*(.55+.45*acc);
    }
  } else if(mode==3){
    col=vec3(.02,.025,.04);
    vec2 g=p*30.;
    vec2 id=floor(g); vec2 gv=fract(g)-.5;
    float dens=fbm(id*.07+seed+3.);
    float h=hash(id+seed);
    float on=step(.5,dens)*step(.35,h);
    float tw=.55+.45*sin(T*1.7+h*30.);
    col+=vec3(1.,.82,.55)*smoothstep(.16,.0,length(gv))*on*tw*(.4+dens);
    float ry=.22*sin(p.x*2.1+.6+seed)-.05;
    float road=smoothstep(.006,.0,abs(p.y-ry));
    col+=vec3(.35,.38,.5)*road;
    float dash=smoothstep(.35,.0,abs(fract(p.x*3.-T*.35)-.5)-.2);
    col+=vec3(.45,1.,.7)*road*dash*1.2;
    col+=vec3(.2,.6,.4)*smoothstep(.09,.0,abs(p.y-ry))*.12;
  } else if(mode==4){
    col=vec3(.04,.035,.03);
    float n=26.;
    float x=uv.x*n; float id=floor(x); float fx=fract(x);
    float hgt=.12+.72*fbm(vec2(id*.31+seed,T*.12));
    float bar=step(.16,fx)*step(fx,.84)*step(uv.y,hgt);
    float acc=step(abs(id-mod(floor(T*.5),n)),.5);
    col=mix(col,mix(vec3(.30,.27,.24),vec3(.98,.62,.28),acc),bar);
    col+=vec3(.95,.9,.85)*step(.16,fx)*step(fx,.84)*smoothstep(.004,.0,abs(uv.y-hgt))*.8;
    col+=smoothstep(.0015,.0,abs(fract(uv.y*8.)))*.12;
  } else {
    col=vec3(.02,.02,.035);
    vec2 q=p; q.y+=.08;
    if(q.y<0.){
      float z=.35/(-q.y);
      vec2 g=vec2(q.x*z,z+T*.5+seed);
      vec2 l=abs(fract(g)-.5);
      float line=smoothstep(.47,.5,max(l.x,l.y));
      float fade=exp(-z*.18);
      col+=line*fade*vec3(.55,.5,.95);
      col+=step(.93,hash(floor(g)+seed))*fade*vec3(.98,.62,.3)*.5;
    }
    col+=vec3(.45,.3,.8)*exp(-abs(q.y)*14.)*.55;
    col+=vec3(.9,.5,.3)*exp(-length(q*vec2(1.,4.))*3.)*.25;
  }

  col+=(hash(gl_FragCoord.xy+fract(t)*100.)-.5)*.045;
  col*=1.-.35*pow(length(uv-.5)*1.25,2.);
  gl_FragColor=vec4(col,1.);
}`

type Props = {
  visual: number
  seed?: number
  video?: string
  interactive?: boolean
  className?: string
  /** Render the canvas at a fixed viewport size and let the parent clip it. */
  viewportSized?: boolean
}

export default function ShaderMedia({ visual, seed = 0, video, interactive, className, viewportSized }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const state = useRef({ visual, seed })
  state.current = { visual, seed }

  useEffect(() => {
    if (video) return
    const canvas = canvasRef.current!
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' })
    if (!gl) return

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s))
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const u = {
      r: gl.getUniformLocation(prog, 'r'),
      t: gl.getUniformLocation(prog, 't'),
      m: gl.getUniformLocation(prog, 'm'),
      mode: gl.getUniformLocation(prog, 'mode'),
      seed: gl.getUniformLocation(prog, 'seed'),
    }

    const mouse = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 }
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect()
      mouse.tx = (e.clientX - b.left) / b.width
      mouse.ty = 1 - (e.clientY - b.top) / b.height
    }
    if (interactive) window.addEventListener('pointermove', onMove, { passive: true })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, visual === 0 ? 1.25 : 1.5)
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr))
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let visible = false
    const start = performance.now()
    const frame = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      gl.uniform2f(u.r, canvas.width, canvas.height)
      gl.uniform1f(u.t, reduce ? 4 : (now - start) / 1000)
      gl.uniform2f(u.m, mouse.x, mouse.y)
      gl.uniform1i(u.mode, state.current.visual)
      gl.uniform1f(u.seed, state.current.seed)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (visible && !reduce) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(frame)
    }, { rootMargin: '100px' })
    io.observe(canvas)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [video, interactive, visual === 0])

  if (video) {
    return <video className={className} src={video} autoPlay muted loop playsInline />
  }
  return <canvas ref={canvasRef} className={`${className ?? ''} ${viewportSized ? 'vp-canvas' : ''}`} aria-hidden="true" />
}
