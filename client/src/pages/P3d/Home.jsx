import React from 'react';
import { motion,AnimatePresence } from 'framer-motion';
import { useSnapshot } from 'valtio';
import { 
    headContainerAnimation,
    headTextAnimation,
    headContentAnimation,
    slideAnimation
 } from '../../config/motion' ;

 import state from '../../store';
 import CustonButtom from '../../components/CustomButtom';
import { CustomButton } from '../../components';


const Home = () => {
    const snap = useSnapshot(state)
  return (
    <AnimatePresence>
        
        {snap.intro && (
            <motion.div className='home p-12' {...slideAnimation('left')}>
                <motion.header {...slideAnimation('down')}>
                </motion.header>
                <motion.div className='home-content' {...headContainerAnimation}>
                    <h1 className='head-text '>
                        Design <br  className='xl:block hidden'/>  You Want!
                    </h1>
                </motion.div>
                <motion.div
                {...headContentAnimation}
                className='flex flex-col gap-5'>
                    <p className='max-wmd font-normal text-gray-650 text-base '>
                        ออกเเบบเลย Let Do it!
                    </p>

                    <CustomButton
                        type="filled"
                        title="Customize It"
                        handleClick = {() => state.intro =false}
                        customStyles = "w-fix px-4 py-2.5 font-bold text-sm"
                    />
                </motion.div>
            </motion.div>
        )}
    </AnimatePresence>
  )
}

export default Home
