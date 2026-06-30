import "aframe";
export default function AFrameScene() {
  return (
    <div>
      <h2>Disney VR Scene</h2>
      <a-scene>
        <a-box position="0 1 -3" color="#4CC3D9"></a-box>
        <a-sphere position="2 1 -5" color="#EF2D5E"></a-sphere>
        <a-plane rotation="-90 0 0" width="10" height="10" color="#7BC8A4"></a-plane>
      </a-scene>
    </div>
  );
}