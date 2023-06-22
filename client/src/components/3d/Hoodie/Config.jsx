import React, { useState } from 'react'
import { cylinder2ColorsData, cylinderColorsData, hoodieColorsData, torusColorsData, useCustomization } from './Customization';





const Config = () => {
  const {material,
    hoodieColors,
    setHoodieColors,
    cylinderColors,
    setCylinderColors,
    cylinder2Colors,
    setCylinder2Colors,
    torusColors,
    setTorusColors,
    handleClick,
    switches,
    setSwitches
} = useCustomization();
  


  return (
    
    <div className='config'>
            <div className="con__sections">
        <div className="con__section__titles">Style</div>
        <div className="con__section__values">
          <div
            className={`item ${switches === 1 ? "item--active" : ""}`}
            onClick={() => setSwitches(1)}
          >
            <div className="item__label_1">Hoodie</div>
          </div>
          <div
            className={`item ${switches === 2 ? "item--active" : ""}`}
            onClick={() => setSwitches(2)}
          >
            <div className="item__label_1">Hoodie v2</div>
          </div>
        </div>
      </div>
      <div className="con_secion">
        <div className="con_section_title">สีเสื้อ</div>
        <div className="con_section_values">
          {hoodieColorsData.map((item,index) => (
            <div key={index} className={`item ${item.color === hoodieColors.color ? "item--active" : ""}`} 
            onClick={() => setHoodieColors(item)}>
            <div className="item_dot"  style={{
              backgroundColor: item.color,
            }}/>
            {item.name}                 
            </div>
          ))
            }
        </div>
      </div>
      <div className="con_secion">
        <div className="con_section_title"> สีเชือก</div>
        <div className="con_section_values">
          {cylinderColorsData.map((item,index) => (
            <div key={index} className={`item ${item.color === cylinderColors.color ? "item--active" : ""}`} 
            onClick={() => setCylinderColors(item)}>
            <div className="item_dot"  style={{
              backgroundColor: item.color,
            }}/>
            {item.name}                 
            </div>
          ))
            }
        </div>
      </div>
      <div className="con_secion">
        <div className="con_section_title">สีปลายเชือก</div>
        <div className="con_section_values">
          {cylinder2ColorsData.map((item,index) => (
            <div key={index} className={`item ${item.color === cylinder2Colors.color ? "item--active" : ""}`} 
            onClick={() => setCylinder2Colors(item)}>
            <div className="item_dot"  style={{
              backgroundColor: item.color,
            }}/>
            {item.name}                 
            </div>
          ))
            }
        </div>
      </div>
      <div className="con_secion">
        <div className="con_section_title">สีรูที่เชือกออก</div>
        <div className="con_section_values">
          {torusColorsData.map((item,index) => (
            <div key={index} className={`item ${item.color === torusColors.color ? "item--active" : ""}`} 
            onClick={() => setTorusColors(item)}>
            <div className="item_dot"  style={{
              backgroundColor: item.color,
            }}/>
            {item.name}                 
            </div>
          ))
            }
        </div>
      </div>

    </div>
    
  )
}

export default Config;





  

