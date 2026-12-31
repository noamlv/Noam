// Noam Studio · Relieve v1. Terreno sintético, sin datos geográficos.
export function montarRelieve(canvas: HTMLCanvasElement, control: HTMLButtonElement, english: boolean) {
    const hero = canvas.parentElement!;
    const ctx = canvas.getContext('webgl2', { alpha: true, antialias: true });
    if (!ctx) return;
    const gl = ctx;
    const play = english ? 'Enable motion' : 'Activar movimiento';
    const pause = english ? 'Pause motion' : 'Pausar movimiento';
    const pref = window.matchMedia('(prefers-reduced-motion: reduce)');
    const signaler = new AbortController();
    const options = { signal: signaler.signal };
    const remove = () => signaler.abort();
    let frozen = pref.matches, initialized = false, failed = false;
    let wake = () => { }, destroy = () => { };
    function stop() {
        failed = true;
        destroy();
        remove();
        control.hidden = true;
        canvas.style.opacity = '0';
    }
    function initialize() {
        if (failed)
            return;
        if (!frozen && !initialized) {
            try {
                boot();
                initialized = true;
            }
            catch {
                stop();
                return;
            }
        }
        control.hidden = false;
        control.textContent = frozen ? play : pause;
        wake();
    }
    function boot() {
        const prog = gl.createProgram();
        if (!prog)
            throw Error('WebGL program');
        const program = prog;
        const buffers: WebGLBuffer[] = [];
        let frame = 0;
        destroy = () => {
            cancelAnimationFrame(frame);
            buffers.forEach(buffer => gl.deleteBuffer(buffer));
            gl.deleteProgram(program);
        };
        function compile(type: number, src: string) {
            const shader = gl.createShader(type);
            if (!shader)
                throw Error('WebGL shader');
            try {
                gl.shaderSource(shader, '#version 300 es\nprecision highp float;\n' + src);
                gl.compileShader(shader);
                if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
                    throw Error('Shader');
                gl.attachShader(program, shader);
            }
            finally {
                gl.deleteShader(shader);
            }
        }
        compile(gl.VERTEX_SHADER, `
 in vec3 pos;uniform vec4 look;out vec3 v;out float depth;
 void main(){
 float a=look.x,t=look.y,phone=1.-smoothstep(.66,1.4,a);
 v=pos;
 float z=pos.z+2.9-1.75*t;
 float pan=2.55*phone+look.z*.83+.56*t;
 float x=(pos.x-pan)*1.86/a+(.095*look.z+.018*t)*z;
 float y=(pos.y-3.7+look.w*.35+.42*t)*1.88+(.44-.61*phone+.09*t-.04*look.w)*z;
 depth=z;
 gl_Position=vec4(x,y,z*.995-.36,z);
 }`);
        compile(gl.FRAGMENT_SHADER, `
 in vec3 v;in float depth;out vec4 frag;uniform vec2 cursor,res;uniform float clock;
 float rand(vec2 a){return fract(52.982*fract(dot(a,vec2(.06711056,.00583715))));}
 float isoline(float h,float weight){
 float d=abs(fract(h-.5)-.5),aa=max(fwidth(h),.0001);
 return (1.-smoothstep(0.,weight*aa,d))*(1.-smoothstep(.34,1.,aa));
 }
 void main(){
 vec2 uv=gl_FragCoord.xy/res;
 vec3 n=normalize(cross(dFdx(v),dFdy(v))); if(n.y<0.)n=-n;
 float lighting=clamp(dot(n,normalize(vec3(-.65,.42,.52))),0.,1.);
 float haze=smoothstep(5.,19.,depth);
 float e=v.y+.012*sin(v.z*3.+v.x);
 float f=isoline(e*17.,1.04), major=isoline(e*3.4,1.28);
 float hot=smoothstep(2.38,4.05,e+.22*cos(v.x*1.2+v.z));
 float glint=exp(-pow(length((uv-cursor)*vec2(res.x/res.y,1.))*4.,2.));
 float sweep=smoothstep(.94,1.,sin(v.z*.87+v.x*.55+clock*.48));
 vec3 light=mix(vec3(.39,.72,.63),vec3(1.,.58,.32),hot);
 vec3 surf=vec3(.019,.084,.083)+light*(.035+.17*lighting+.08*hot);
 vec3 c=surf+light*(.21+.46*lighting+.17*sweep+.32*glint+.1*hot)*(f+.55*major);
 c+=vec3(.96,.51,.23)*(.09*glint+.035*lighting*lighting);
 c=mix(c,vec3(.08,.18,.178),haze*.94);
 c+=(rand(gl_FragCoord.xy)-.5)*.042;
 frag=vec4(c,1.-smoothstep(16.,21.,depth));
 }`);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS))
            throw Error(gl.getProgramInfoLog(program) || "WebGL");
        gl.useProgram(program);
        const loc = (k: string) => gl.getUniformLocation(program, k);
        const L = loc('look'), M = loc('cursor'), S = loc('res'), T = loc('clock');
        const sin = Math.sin, exp = Math.exp;
        function hash(i: number, j: number) { const v = Math.sin(48.91 * i + 72.41 * j) * 1347.37; return v - Math.floor(v); }
        function noise(x: number, z: number) { const i = Math.floor(x), j = Math.floor(z); let u = x - i, v = z - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (1 - v) * ((1 - u) * hash(i, j) + u * hash(i + 1, j)) + v * ((1 - u) * hash(i, j + 1) + u * hash(i + 1, j + 1)) - .5; }
        function height(x: number, z: number) {
            const d = x - 2.97 - .73 * sin(.83 * z) - .35 * sin(1.91 * z + x * .34), y = .38 + .15 * sin(x + z);
            const a = exp(-.39 * d * d) * (1.55 + 1.55 * exp(-.18 * (z - 5.25) ** 2) + .46 * sin(1.25 * z));
            const b = exp(-.33 * (x + .68 * z - 1.4 + sin(z)) ** 2) * (1.16 + .66 * sin(.9 * z + 1.3));
            const c = exp(-.28 * (z - 10.3 - 1.1 * sin(x)) ** 2) * (1.1 + .75 * sin(x * 1.4)) + 1.38 * exp(-.37 * (z - 1.2 - .53 * x) ** 2);
            const n = 1.09 * noise(x * .65, z * .77) + .42 * noise(x * 1.8, z * 1.5) + .17 * noise(3.3 * x, 3.45 * z) + .055 * noise(7 * x, 6.3 * z);
            return y + Math.max(a, b, c) + .23 * (a + b + c - Math.max(a, b, c)) + n + .42 * exp(-.16 * (z - 5.2) ** 2);
        }
        const X = 320, Z = 225, A = new Float32Array((X + 1) * (Z + 1) * 3), B = new Uint32Array(X * Z * 6);
        let k = 0, b = 0;
        for (let j = 0; j <= Z; j++) {
            const z = -1.5 + 20.1 * j / Z;
            for (let i = 0; i <= X; i++) {
                const x = (i / X - .5) * (13 + z * 1.97) + 1.6;
                A[k++] = x;
                A[k++] = height(x, z);
                A[k++] = z;
                if (i < X && j < Z) {
                    const r = i + j * (X + 1);
                    B.set([r, r + 1, r + X + 1, r + 1, r + X + 2, r + X + 1], b);
                    b += 6;
                }
            }
        }
        function buffer(t: number, d: Float32Array<ArrayBuffer> | Uint32Array<ArrayBuffer>) {
            const buf = gl.createBuffer();
            if (!buf)
                throw Error('WebGL buffer');
            buffers.push(buf);
            gl.bindBuffer(t, buf);
            gl.bufferData(t, d, gl.STATIC_DRAW);
        }
        buffer(gl.ARRAY_BUFFER, A);
        buffer(gl.ELEMENT_ARRAY_BUFFER, B);
        const attr = gl.getAttribLocation(program, 'pos');
        gl.enableVertexAttribArray(attr);
        gl.vertexAttribPointer(attr, 3, gl.FLOAT, false, 0, 0);
        gl.enable(gl.DEPTH_TEST);
        let mx = .72, my = .54, x = .72, y = .54, visible = false, last = 0, clock = 0, progress = 0;
        function draw(now: number) {
            frame = 0;
            if (failed || !visible || document.hidden || signaler.signal.aborted)
                return;
            if (!frozen) {
                if (now - last < 32) {
                    wake();
                    return;
                }
                clock += Math.min(now - last, 66) * .001;
                x += (mx - x) * .115;
                y += (my - y) * .115;
                progress = Math.min(1, Math.max(0, scrollY / Math.max(hero.offsetHeight, 1)));
            }
            last = now;
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            gl.uniform2f(S, canvas.width, canvas.height);
            gl.uniform4f(L, canvas.width / canvas.height, progress, (x - .72) * 2, (y - .54) * 2);
            gl.uniform2f(M, x, y);
            gl.uniform1f(T, clock);
            gl.drawElements(gl.TRIANGLES, B.length, gl.UNSIGNED_INT, 0);
            canvas.style.opacity = '1';
            if (!frozen)
                wake();
        }
        wake = () => {
            if (!failed && !frame && visible && !document.hidden && !signaler.signal.aborted)
                frame = requestAnimationFrame(draw);
        };
        function resize() {
            const { clientWidth: w, clientHeight: h } = canvas;
            if (!w || !h)
                return;
            const ratio = Math.min(devicePixelRatio || 1, 1.6, 1500 / w, 1380 / h);
            canvas.width = Math.max(1, Math.floor(w * ratio));
            canvas.height = Math.max(1, Math.floor(h * ratio));
            gl.viewport(0, 0, canvas.width, canvas.height);
            wake();
        }
        const ro = new ResizeObserver(resize);
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
        const dispose = destroy;
        destroy = () => { ro.disconnect(); io.disconnect(); dispose(); };
        ro.observe(canvas);
        io.observe(hero);
        hero.addEventListener('pointermove', e => {
            if (frozen || e.pointerType === 'touch')
                return;
            const rect = canvas.getBoundingClientRect();
            mx = (e.clientX - rect.left) / rect.width;
            my = 1 - (e.clientY - rect.top) / rect.height;
        }, options);
        document.addEventListener('visibilitychange', wake, options);
        resize();
    }
    canvas.addEventListener('webglcontextlost', stop, options);
    pref.addEventListener('change', () => { frozen = pref.matches; initialize(); }, options);
    control.addEventListener('click', () => { frozen = !frozen; initialize(); }, options);
    initialize();
    return () => { remove(); destroy(); control.hidden = true; canvas.style.opacity = '0'; };
}
