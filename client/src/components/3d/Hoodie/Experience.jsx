import { MeshReflectorMaterial, PresentationControls, Stage } from '@react-three/drei'
import React, { Suspense } from 'react'
import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import Shirt from './Shirt'

const Experience = () => {

  return (
    <PresentationControls speed={2} global zoom={1} polar={[-0.01, Math.PI / 0]}>
    <Stage environment={null} intensity={0.3} contactShadow={false} >
    <Suspense >
    <Shirt/>
    </Suspense>
    </Stage>

    </PresentationControls>
  )
}

export default Experience