import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader';
import { FaHandPointer } from 'react-icons/fa';

function PointCloud({ url }) {
  const geometry = useLoader(PLYLoader, url);
  
  // Perfectly center the geometry's origin natively
  useMemo(() => {
    geometry.computeBoundingBox();
    geometry.center();
  }, [geometry]);

  return (
    <points 
      geometry={geometry} 
      rotation={[Math.PI, 0, 0]}
      position={[0, 0.015, 0]}
    >
      <pointsMaterial 
        size={0.001} 
        vertexColors={geometry.hasAttribute('color')} 
        sizeAttenuation={true} 
      />
    </points>
  );
}

export default function PointCloudViewer({ url, cameraZ = 2 }) {
  return (
    <div className="relative w-full h-full min-h-[450px] bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-xl">
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, cameraZ], fov: 50, near: 0.001, far: 1000 }}>
          <color attach="background" args={['#111827']} />
          <ambientLight intensity={1} />
          <OrbitControls 
            makeDefault 
            enableDamping 
            dampingFactor={0.05} 
            zoomSpeed={0.3} 
            //target={[0, 0.15, 0]}
          />
          <React.Suspense fallback={null}>
            <PointCloud url={url} />
          </React.Suspense>
        </Canvas>
      </div>
      
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10">
        <span className="text-gray-500 animate-pulse">Loading Pointcloud...</span>
      </div>

      {/* Interactive Hint Indicator */}
      <div className="absolute bottom-4 right-4 z-10 pointer-events-none flex items-center gap-2 bg-gray-800/80 text-gray-300 px-3 py-2 rounded-full border border-gray-600 shadow-xl backdrop-blur-md animate-pulse">
        <FaHandPointer className="text-cyan-400 text-sm" />
        <span className="text-xs font-semibold tracking-wider uppercase">Interactive</span>
      </div>
    </div>
  );
}
