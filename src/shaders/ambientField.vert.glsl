varying vec2 vUv;
varying vec3 vNormal;
uniform float uTime;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);

  vec3 displaced = position;
  displaced.z += sin(position.x * 3.0 + uTime * 1.4) * 0.08;
  displaced.y += cos(position.y * 2.5 + uTime * 1.1) * 0.06;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
