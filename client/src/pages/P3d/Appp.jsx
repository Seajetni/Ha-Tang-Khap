import Canvas from "../../canvas"
import Customizer from "./Customizer"
import Home from "./Home"

function Appp() {
  return (
    <div>
      <main className="app Transition-all
      ease-in">
        <Home />
        <Canvas/>
        <Customizer/>
      </main>
    </div>
  )
}

export default Appp
