

import React, { useRef, useState } from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import * as THREE from "three"
import { useCustomization } from './Customization'
 

const Shirt = (props)  => {
  const { nodes, materials } = useGLTF('../../../public/models/shirt.gltf')
  const {material,hoodieColors,cylinderColors,cylinder2Colors,torusColors,switches,setSwitches} = useCustomization();

  

  const hoodieTexture = useTexture({
  //  map: './textures/2.jpg',
    displacementMap: '../../../public/textures/2.jpg',
    normalMap: '../../../public/textures/6.jpg',
    roughnessMap: '../../../public/textures/4.png',
    aoMap: '../../../public/textures/2.jpg',
  })

 // hoodieTexture.map.repeat.set(4,4);
  hoodieTexture.displacementMap.repeat.set(4,4);
  hoodieTexture.normalMap.repeat.set(4,4);
  hoodieTexture.roughnessMap.repeat.set(4,4);
  hoodieTexture.aoMap.repeat.set(4,4);

 // hoodieTexture.map.wrapS = 
  //hoodieTexture.map.wrapT = 
  hoodieTexture.displacementMap.wrapS = 
  hoodieTexture.displacementMap.wrapT = 
  hoodieTexture.normalMap.wrapS = 
  hoodieTexture.normalMap.wrapT = 
  hoodieTexture.roughnessMap.wrapS = 
  hoodieTexture.roughnessMap.wrapT = 
  hoodieTexture.aoMap.wrapS = 
  hoodieTexture.aoMap.wrapT = 

  THREE.RepeatWrapping

  const cylinderTexture = useTexture({
   // map: './textures/1.jpg',
    displacementMap: '../../../public/textures/2.jpg',
    normalMap: '../../../public/textures/6.jpg',
    roughnessMap: '../../../public/textures/4.png',
    aoMap: '../../../public/textures/2.jpg',
  })

  //cylinderTexture.map.repeat.set(4,4);
  cylinderTexture.displacementMap.repeat.set(4,4);
  cylinderTexture.normalMap.repeat.set(4,4);
  cylinderTexture.roughnessMap.repeat.set(4,4);
  cylinderTexture.aoMap.repeat.set(4,4);

  //cylinderTexture.map.wrapS = 
  //cylinderTexture.map.wrapT = 
  cylinderTexture.displacementMap.wrapS = 
  cylinderTexture.displacementMap.wrapT = 
  cylinderTexture.normalMap.wrapS = 
  cylinderTexture.normalMap.wrapT = 
  cylinderTexture.roughnessMap.wrapS = 
  cylinderTexture.roughnessMap.wrapT = 
  cylinderTexture.aoMap.wrapS = 
  cylinderTexture.aoMap.wrapT = 

  THREE.RepeatWrapping


  const torusTexture = useTexture({
   // map: './textures/5.jpg',
    displacementMap: '../../../public/textures/2.jpg',
    normalMap: '../../../public/textures/6.jpg',
    roughnessMap: '../../../public/textures/4.png',
    aoMap: '../../../public/textures/2.jpg',
  })

 // torusTexture.map.repeat.set(4,4);
  torusTexture.displacementMap.repeat.set(4,4);
  torusTexture.normalMap.repeat.set(4,4);
  torusTexture.roughnessMap.repeat.set(4,4);
  torusTexture.aoMap.repeat.set(4,4);

  //torusTexture.map.wrapS = 
  //torusTexture.map.wrapT = 
  torusTexture.displacementMap.wrapS = 
  torusTexture.displacementMap.wrapT = 
  torusTexture.normalMap.wrapS = 
  torusTexture.normalMap.wrapT = 
  torusTexture.roughnessMap.wrapS = 
  torusTexture.roughnessMap.wrapT = 
  torusTexture.aoMap.wrapS = 
  torusTexture.aoMap.wrapT = 

  THREE.RepeatWrapping
  
  const cylinder2Texture = useTexture({
   // map: './textures/3.jpg',
    displacementMap: '../../../public/textures/2.jpg',
    normalMap: '../../../public/textures/6.jpg',
    roughnessMap: '../../../public/textures/4.png',
    aoMap: '../../../public/textures/2.jpg',
  })

  //cylinder2Texture.map.repeat.set(4,4);
  cylinder2Texture.displacementMap.repeat.set(4,4);
  cylinder2Texture.normalMap.repeat.set(4,4);
  cylinder2Texture.roughnessMap.repeat.set(4,4);
  cylinder2Texture.aoMap.repeat.set(4,4);

 // cylinder2Texture.map.wrapS = 
 // cylinder2Texture.map.wrapT = 
  cylinder2Texture.displacementMap.wrapS = 
  cylinder2Texture.displacementMap.wrapT = 
  cylinder2Texture.normalMap.wrapS = 
  cylinder2Texture.normalMap.wrapT = 
  cylinder2Texture.roughnessMap.wrapS = 
  cylinder2Texture.roughnessMap.wrapT = 
  cylinder2Texture.aoMap.wrapS = 
  cylinder2Texture.aoMap.wrapT = 

  THREE.RepeatWrapping

  

  
  return (

    <group {...props} dispose={null} >
      <mesh geometry={nodes.Tshirt.geometry} material={nodes.Tshirt.material} position={[0.247, -8.652, -0.616]} scale={[0.55, 0.55, 0.248]}  visible={switches === 2}  >
      <meshStandardMaterial {...hoodieTexture} color={hoodieColors.color}/>
      </mesh>
      
      <group position={[-2.236, 110.428, 94.28]}>
        <group position={[29.621, 6.464, -2.171]} rotation={[0.025, 0, 0]} scale={[1, 0.934, 0.999]}>
          <mesh geometry={nodes.Cylinder_3.geometry} material={nodes.Cylinder_3.material} position={[-0.73, -92.779, 20.202]} rotation={[0, -0.035, 0]} scale={[0.168, 0.186, 0.168]} visible={switches === 1} >
            <meshStandardMaterial {...(material === "cylinder"  ? cylinder2Texture : cylinderTexture)} color={cylinder2Colors.color}/>
            
          </mesh>
          <mesh geometry={nodes.Subdiv_4.geometry} material={nodes.Subdiv_4.material} position={[2.801, 17.174, 5.196]} rotation={[2.881, 0.034, 0.009]} scale={[-0.68, -1.688, -0.682]} visible={switches === 1} >
          <meshStandardMaterial {...(material === "cylinder2"  ? cylinderTexture : cylinderTexture)} color={cylinderColors.color}/>
          </mesh>
        </group>
        <group position={[-29.605, -0.234, -1.411]}>
          <mesh geometry={nodes.Cylinder.geometry} material={nodes.Cylinder.material} position={[-2.672, 17.407, 5.759]} rotation={[-0.26, -0.034, -0.009]} scale={[0.682, 1.688, 0.682]} visible={switches === 1} >
          <meshStandardMaterial {...(material === "cylinder"  ? cylinderTexture : cylinderTexture)} color={cylinderColors.color}/>
          </mesh>
          <mesh geometry={nodes.Cylinder_2.geometry} material={nodes.Cylinder_2.material} position={[-0.255, -92.545, 20.999]} rotation={[0, -0.035, 0]} scale={[0.168, 0.186, 0.168]} visible={switches === 1} >
          <meshStandardMaterial {...(material === "cylinder2"  ? cylinder2Texture : cylinderTexture)}  color={cylinder2Colors.color}/>
          </mesh>
        </group>
        <mesh geometry={nodes.Torus.geometry} material={nodes.Torus.material} position={[-30.926, 88.373, -33.511]} rotation={[0.158, -0.243, 0.006]} scale={0.588} visible={switches === 1} >
        <meshStandardMaterial {...(material === "Torus"  ? torusTexture : cylinderTexture)} color={torusColors.color}/>
        </mesh>
        <mesh geometry={nodes.Torus_2.geometry} material={nodes.Torus_2.material} position={[33.946, 88.248, -30.517]} rotation={[-3.004, -0.242, -0.01]} scale={[-0.59, -0.588, -0.588]} visible={switches === 1} >
        <meshStandardMaterial {...(material === "Torus"  ? torusTexture : cylinderTexture)} color={torusColors.color}/>
        </mesh>
      </group>
      <mesh geometry={nodes.base.geometry} material={nodes.base.material} position={[7.92, 54.859, -0.293]} rotation={[0, -0.033, 0]} scale={[1, 1, 0.999]} visible={switches === 1} >
      <meshStandardMaterial {...hoodieTexture} color={hoodieColors.color}/>
      </mesh>
    </group>
  )
}

useGLTF.preload('/hoodie.gltf')
export default Shirt