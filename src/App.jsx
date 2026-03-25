import 'aframe'

export default function App() {
  return (
    <a-scene
      embedded
      style={{ width: "100vw", height: "100vh" }}
    >
      {/* Assets */}
      <a-assets>
        <img id="pano" src="/classroom.jpeg" />
      </a-assets>

      {/* 360 Panorama */}
      <a-sky
        src="#pano"
        rotation="0 -90 0"
      ></a-sky>

      {/* Camera */}
      <a-entity
        camera
        position="0 1.6 0"
        look-controls
      ></a-entity>
    </a-scene>
  )
}