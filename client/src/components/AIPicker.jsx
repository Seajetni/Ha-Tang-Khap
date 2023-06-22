import React from 'react'
import CustomButtom from './CustomButtom'

const AIPicker = ({ prompt, setPrompt, generatingImg, handleSubmit }) => {
  return (
    <div className='aipicker-container'>
      <textarea placeholder='ผม คือ Bob ต้องการลายเเบบไหน' rows={5} value={prompt} onChange={(e) => setPrompt (e.target.value)} className='aipicker-textarea'/>
      <div className='flex flex-wrap gap-3'>
        {generatingImg ? ( <CustomButtom type="outline" title="Asking AI..." customStyles="text-xs" /> ) : (
          <>
          <CustomButtom type="outline" title=" Logo" handleClick={() => handleSubmit ('logo')}  customStyles="text-xs"/>
          <CustomButtom type="filled" title=" Shirt pattern" handleClick={() => handleSubmit ('full')}   customStyles="text-xs"/>
          </>
        )}
      </div>
    </div>
  )
}

export default AIPicker