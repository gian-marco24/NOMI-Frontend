import Navbar from "../features/shared/ui/Navbar"
import { AppRouter } from "./AppRouter"
import { Toaster } from "react-hot-toast"

function App() {

  return (
    <>
      <Navbar />
      <AppRouter />
      <Toaster />
    </>
  )
}

export default App
