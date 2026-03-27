// Basic fragment shader for particles
uniform vec3 uColor;
uniform float uOpacity;

varying vec3 vPosition;

void main() {
  // Create circular particles
  float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
  float strength = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
  
  gl_FragColor = vec4(uColor, strength * uOpacity);
}
