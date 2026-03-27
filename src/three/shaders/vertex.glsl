// Basic vertex shader for particles
varying vec3 vPosition;

void main() {
  vPosition = position;
  
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = 3.0 * (1.0 / -mvPosition.z);
  gl_Position = projectionMatrix * mvPosition;
}
