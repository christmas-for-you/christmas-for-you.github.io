import * as THREE from 'three';
import { mulberry32, TAU } from './utils.js';

// Sample the outline by arc length, and the interior by area. Each triangle
// joins a short segment of the curve to the center of the heart.
function heartSampler(random) {
  const steps = 512;
  const edge = [], length = [0], area = [0];
  for (let i = 0; i <= steps; i++) {
    const t = TAU * i / steps;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
    const p = new THREE.Vector2(x * .326, (y + 2.5) * .326);
    edge.push(p);
    if (!i) continue;
    const prev = edge[i-1];
    length.push(length[i-1] + prev.distanceTo(p));
    area.push(area[i-1] + Math.abs(prev.cross(p)));
  }
  return (inside) => {
    const table = inside ? area : length;
    const value = random() * table[steps];
    let lo = 0, hi = steps;
    while (hi - lo > 1) {
      const mid = (hi + lo) >> 1;
      if (table[mid] < value) lo = mid;
      else hi = mid;
    }
    return edge[lo].clone().lerp(edge[hi], (value - table[lo]) / (table[hi] - table[lo]));
  };
}

export function createStarHeart(scene) {
  const random = mulberry32(241225);
  const sample = heartSampler(random);
  const count = 25000;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const layer = random();
    const inside = layer < .53;
    const radius = inside ? Math.sqrt(random())
      : layer < .87 ? 1 - .16 * random() ** 3 : 1 + .22 * random() ** 2;
    const p = sample(inside).multiplyScalar(radius);
    const z = (2 * random() - 1) * (inside ? 1.55 * Math.sqrt(1 - radius * radius) : .32);
    positions.set([p.x, p.y, z], i * 3);
    seeds.set([radius, random(), random()], i * 3);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('seed', new THREE.BufferAttribute(seeds, 3));
  const uniforms = {
    time: { value: 0 }, reprise: { value: 0 }, amount: { value: 0 }, motion: { value: 1 },
    scale: { value: 1 }, density: { value: 1 },
  };

  // Shade the landscape before drawing the luminous dust. Leave the UI alone.
  const twilight = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, depthTest: false,
    vertexShader: `
      varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float amount;
      void main(){
        float glow = exp(-14. * dot(vUv - .5, vUv - .5));
        gl_FragColor = vec4(mix(vec3(.003,.003,.025), vec3(.044,.003,.052), glow),
                            amount * (.87 + .105 * glow));
      }
    `,
  }));
  const dust = new THREE.Points(geometry, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 seed;
      uniform float time, reprise, amount, motion, scale, density;
      varying vec3 tint;
      varying float alpha, glint;
      void main(){
        float r = seed.x;
        float phase = fract(time * 1.15 - .09 * r);
        float pulse = exp(-pow(abs(phase - .21) * 14., 2.))
                    + .48 * exp(-pow(abs(phase - .43) * 18., 2.));
        float a = 6.283185 * seed.y;
        float halo = smoothstep(.99, 1.12, r);
        // Before the vocal onset the stars have no heart-shaped coordinates.
        float opening = 1. - pow(1. - clamp(time * 4., 0., 1.), 3.);
        float angle = a + motion * time * .32;
        float radius = mix(6., 1.3, amount) * sqrt(seed.z);
        vec3 cloud = vec3(radius * cos(angle), radius * sin(angle), sin(a*17.) * 1.2);
        float accent = exp(-pow(abs(time - .25) * 9., 2.))
                     + exp(-pow(abs(reprise - .1) * 7., 2.));
        float wave = exp(-pow(abs(r - (time - .25)*1.55) * 6., 2.))
                   + exp(-pow(abs(r - reprise*1.4) * 6., 2.));
        float peak = smoothstep(5.7, 7.7, reprise);
        vec3 p = position * (1. + .045 * motion * accent);
        p *= 1. + motion * (.049 + halo * .102) * pulse;
        p.xy += motion * (.025 + halo * .22) * vec2(sin(time*1.8+a),cos(time*1.6+a));
        float turn = .11 * motion * sin(time * .78);
        p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
        float spread = (1. - amount) * motion;
        p += spread * vec3(7.*cos(a), 6.*sin(a), 4.*(seed.z-.5)) * (.4 + seed.y);
        p = mix(cloud, p, opening);
        p.y += 7.2 + .07 * motion * sin(time * 1.5);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        float shimmer = .5 + .5 * sin(time * (2.1 + seed.y*3.) + seed.z * 50.);
        glint = step(.96 - .045 * peak, seed.z) * pow(shimmer, 9.) * motion;
        float size = 1.6 + 2.8 * seed.z + glint * 9.;
        gl_PointSize = clamp(size * scale * density * 19. / max(1., -mv.z), 1.2, 24.);
        tint = mix(vec3(1.,.012,.135),vec3(1.,.19,.45), seed.y);
        tint += vec3(.36,.58,.52) * glint;
        tint += motion * vec3(.1,.27,.28) * (wave + .38 * peak);
        float rim = smoothstep(.78, .99, r);
        alpha = amount * (.32 + rim*.26) * (1. - halo*.53)
              * (.82 + motion * (.49 * shimmer + .41 * pulse));
        alpha *= 1. + motion * (.38 * accent + .32 * wave);
        float hush = 1. - .44 * smoothstep(-.3, 0., time);
        float star = step(.92, fract(seed.y * 357.)) * (.16 + .24 * shimmer);
        alpha = mix(amount * star * hush, alpha, opening * opening);
        tint = mix(vec3(.94,.75,1.), tint, opening);
      }
    `,
    fragmentShader: `
      varying vec3 tint;
      varying float alpha, glint;
      void main(){
        vec2 p = abs(gl_PointCoord * 2. - 1.);
        float d = dot(p,p);
        float star = exp(-min(p.x,p.y)*22.) * max(0., 1.-d);
        float light = exp(-6.*d) + .11*exp(-2.*d) + glint*star;
        gl_FragColor = vec4(tint, light * alpha);
      }
    `,
  }));
  twilight.frustumCulled = dust.frustumCulled = false;
  twilight.renderOrder = 500;
  dust.renderOrder = 501;
  twilight.visible = dust.visible = false;
  scene.add(twilight, dust);

  return {
    setQuality(tier) {
      const n = tier === 'high' ? count : tier === 'medium' ? 20000 : 15000;
      geometry.setDrawRange(0, n);
      uniforms.density.value = Math.sqrt(count / n);
    },
    update(amount, time, reprise, motion, height) {
      twilight.visible = dust.visible = amount > .001;
      uniforms.amount.value = amount;
      uniforms.time.value = time;
      uniforms.reprise.value = reprise;
      uniforms.motion.value = motion;
      uniforms.scale.value = height / 760;
    },
  };
}
