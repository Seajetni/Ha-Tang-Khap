import { proxy } from "valtio";

const state = proxy({
    intro:true,
    color: '#000',
    isLogoTexture: true,
    isFullTexture: false,
    logoDecal: '../../public/threejs.png',
    fullDecal: '../../public/threejs.png',
});

export default state
