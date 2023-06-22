import React, { createContext, useContext, useState } from 'react'

 const CustomizationContext =  createContext({})

 export const hoodieColorsData = [
    {
      color: "#ececec",
      name: "white",
    },
    {
      color: "#1a5e1a",
      name: "green",
    },
    {
      color: "#00ffff",
      name: "blue",
    },
    {
      color: "#896599",
      name: "mauve",
    },
    {
      color: "#ffa500",
      name: "orange",
    },
    {
      color: "#808080",
      name: "grey",
    },
    {
      color: "#222222",
      name: "black",
    },
    {
      color: "#683434",
      name: "brown",
    },
  ];
  
  export  const cylinder2ColorsData = [
    {
      color: "#ececec",
      name: "white",
    },
    {
      color: "#1a5e1a",
      name: "green",
    },
    {
      color: "#659994",
      name: "blue",
    },
    {
      color: "#896599",
      name: "mauve",
    },
    {
      color: "#ffa500",
      name: "orange",
    },
    {
      color: "#59555b",
      name: "grey",
    },
    {
      color: "#222222",
      name: "black",
    },
    {
      color: "#683434",
      name: "brown",
    },
  ];
  export  const cylinderColorsData = [
    {
      color: "#ececec",
      name: "white",
    },
    {
      color: "#1a5e1a",
      name: "green",
    },
    {
      color: "#659994",
      name: "blue",
    },
    {
      color: "#896599",
      name: "mauve",
    },
    {
      color: "#ffa500",
      name: "orange",
    },
    {
      color: "#59555b",
      name: "grey",
    },
    {
      color: "#222222",
      name: "black",
    },
    {
      color: "#683434",
      name: "brown",
    },
  ];

  export  const torusColorsData = [
    {
      color: "#ececec",
      name: "white",
    },
    {
      color: "#1a5e1a",
      name: "green",
    },
    {
      color: "#659994",
      name: "blue",
    },
    {
      color: "#896599",
      name: "mauve",
    },
    {
      color: "#ffa500",
      name: "orange",
    },
    {
      color: "#59555b",
      name: "grey",
    },
    {
      color: "#222222",
      name: "black",
    },
    {
      color: "#683434",
      name: "brown",
    },
  ];


export const CustomizationProvider = (props) => {
  const [hoodieColors, setHoodieColors] = useState(hoodieColorsData[0]);
  const [cylinderColors, setCylinderColors] = useState(cylinderColorsData[0]);
  const [cylinder2Colors, setCylinder2Colors] = useState(cylinder2ColorsData[0]);
  const [torusColors, setTorusColors] = useState(torusColorsData[0]);
  const [material, setMaterial] = useState('hoodie');
  const [switches, setSwitches] = useState(1); // เปลี่ยนชื่อตัวแปรจาก switchs เป็น switches


  const contextValue = {
    material,
    setMaterial,
    hoodieColors,
    setHoodieColors,
    cylinderColors,
    setCylinderColors,
    cylinder2Colors,
    setCylinder2Colors,
    torusColors,
    setTorusColors,
    switches,
    setSwitches
  };

  return (
    <CustomizationContext.Provider value={contextValue}>
      {props.children}
    </CustomizationContext.Provider>
  );
};

export const useCustomization = () => {
  const context = useContext(CustomizationContext);
  return context;
};

