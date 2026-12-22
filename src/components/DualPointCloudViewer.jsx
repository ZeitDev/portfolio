import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader';
import { FaHandPointer, FaMobileAlt } from 'react-icons/fa';
import * as THREE from 'three';

function PointCloud({ url, targetUrl }) {
  const rawGeometry = useLoader(PLYLoader, url);
  const rawTargetGeometry = useLoader(PLYLoader, targetUrl);

  const geometry = useMemo(() => {
    // Clone to prevent mutating cached instances when both viewers load same URL
    const geo = rawGeometry.clone();
    
    // Compute center of Ground Truth to use as alignment anchor
    rawTargetGeometry.computeBoundingBox();
    const center = new THREE.Vector3();
    rawTargetGeometry.boundingBox.getCenter(center);
    
    // Shift this geometry using the Target's exact center so they align 1:1
    geo.translate(-center.x, -center.y, -center.z);
    
    return geo;
  }, [rawGeometry, rawTargetGeometry]);

  return (
    <points geometry={geometry} rotation={[Math.PI - Math.PI / 32, Math.PI / 10, 0]} position={[0, 0.015, 0]}>
      <pointsMaterial size={0.001} vertexColors={geometry.hasAttribute('color')} sizeAttenuation={true} />
    </points>
  );
}

function MasterCamera({ camRef, cameraZ }) {
  const controlsRef = useRef();
  const { camera } = useThree();

  useFrame(() => {
    if (controlsRef.current) {
      camRef.current.position.copy(camera.position);
      camRef.current.rotation.copy(camera.rotation);
      camRef.current.target.copy(controlsRef.current.target);
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, cameraZ]} fov={50} near={0.001} far={1000} />
      <OrbitControls 
        ref={controlsRef}
        makeDefault 
        enableDamping 
        dampingFactor={0.05} 
        zoomSpeed={0.3} 
      />
    </>
  );
}

function SlaveCamera({ camRef, cameraZ }) {
  const { camera } = useThree();

  useFrame(() => {
    camera.position.copy(camRef.current.position);
    camera.rotation.copy(camRef.current.rotation);
  });

  return (
    <PerspectiveCamera makeDefault position={[0, 0, cameraZ]} fov={50} near={0.001} far={1000} />
  );
}

export default function DualPointCloudViewer({ leftUrl, rightUrl, cameraZ = 2 }) {
  const camRef = useRef({
    position: new THREE.Vector3(0, 0, cameraZ),
    rotation: new THREE.Euler(),
    target: new THREE.Vector3(0, 0, 0)
  });

  return (
    <div className="w-full flex flex-col gap-4 relative">
      <div className="hidden max-md:portrait:flex items-center justify-center p-3 bg-indigo-900/50 text-indigo-200 text-sm rounded-xl border border-indigo-500/30 font-medium text-center">
        <FaMobileAlt className="mr-3 text-2xl flex-shrink-0 animate-bounce text-indigo-400" />
        <span>For the best side-by-side experience, please rotate your device to landscape mode.</span>
      </div>

      <div className="flex flex-col landscape:flex-row md:flex-row gap-4 w-full h-[800px] landscape:h-[400px] md:h-[500px]">
        {/* Left Viewer (Master) */}
        <div className="relative w-full h-full landscape:w-1/2 md:w-1/2 bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-xl group">
          <div className="absolute top-4 left-4 z-10 bg-gray-800/80 px-4 py-2 rounded-lg border border-cyan-500/50 backdrop-blur-md">
            <h3 className="text-cyan-400 font-bold text-sm tracking-widest uppercase">Prediction</h3>
          </div>
          <div className="absolute inset-0">
            <Canvas>
              <color attach="background" args={['#111827']} />
              <ambientLight intensity={1} />
              <MasterCamera camRef={camRef} cameraZ={cameraZ} />
              <React.Suspense fallback={null}>
                <PointCloud url={leftUrl} targetUrl={rightUrl} />
              </React.Suspense>
            </Canvas>
          </div>
          <div className="absolute top-4 right-4 z-10 pointer-events-none flex items-center gap-2 bg-gray-800/80 text-gray-300 px-4 py-2 rounded-full border border-gray-600 shadow-xl backdrop-blur-md transition-opacity duration-300 opacity-100 group-hover:opacity-0">
            <FaHandPointer className="text-cyan-400 text-sm animate-pulse" />
            <span className="text-xs font-semibold uppercase">Interact Here</span>
          </div>
        </div>

        {/* Right Viewer (Slave) */}
        <div className="relative w-full h-full landscape:w-1/2 md:w-1/2 bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-xl">
          <div className="absolute top-4 left-4 z-10 bg-gray-800/80 px-4 py-2 rounded-lg border border-emerald-500/50 backdrop-blur-md">
            <h3 className="text-emerald-400 font-bold text-sm tracking-widest uppercase">Target</h3>
          </div>
          <div className="absolute inset-0">
            <Canvas>
              <color attach="background" args={['#111827']} />
              <ambientLight intensity={1} />
              <SlaveCamera camRef={camRef} cameraZ={cameraZ} />
              <React.Suspense fallback={null}>
                <PointCloud url={rightUrl} targetUrl={rightUrl} />
              </React.Suspense>
            </Canvas>
          </div>
          {/* <div className="absolute bottom-4 right-4 z-10 pointer-events-none flex items-center gap-2 bg-gray-800/80 text-gray-300 px-3 py-2 rounded-full border border-gray-600 shadow-xl backdrop-blur-md">
            <FaSyncAlt className="text-emerald-400 text-sm animate-spin-slow" />
            <span className="text-xs font-semibold tracking-wider uppercase">Synced</span>
          </div> */}
        </div>
      </div>
    </div>
  );
}
