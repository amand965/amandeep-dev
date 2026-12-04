uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;

varying vec2 vUv;
varying vec3 vNormal;

void main() {
  float wave = 0.5 + 0.5 * sin(vUv.x * 6.28318 + uTime * 0.8 + vUv.y * 3.14159);
  float rim = pow(1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0), 2.0);
  vec3 color = mix(uColorA, uColorB, wave) + vec3(0.15, 0.12, 0.08) * rim;

  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
