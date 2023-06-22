import { Canvas } from '@react-three/fiber'
import React from 'react'
import Experience from '../../../../components/3d/Hoodie/Experience'
import './Models.scss'
import { CustomizationProvider } from '../../../../components/3d/Hoodie/Customization'
import Config from '../../../../components/3d/Hoodie/Config'




function Models ()  {
  return (
    <CustomizationProvider>
    <div className="models">
    <Canvas>
      <color attach="background" args={['#fff']} />
      <fog attach="fog" args={['#101010', 1000, 1000]} />
      <Experience/>
    </Canvas>
    <Config/>
    </div>
    </CustomizationProvider>
  )
}

export default Models