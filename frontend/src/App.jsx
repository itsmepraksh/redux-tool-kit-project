import { useEffect } from "react"
import Nav from "./components/Nav"
import AppRoutes from "./routes/AppRoutes"
import { asynccurrentuser } from "./store/actions/userActions"
import { useDispatch } from "react-redux"

const App = () => {

  const dispatch = useDispatch()
  
  useEffect(()=>{
    dispatch(asynccurrentuser())
  },[])

  return (
    <div className="bg-zinc-800 text-white"> 
      <Nav/>
      <AppRoutes/>
 
    </div>
  )
}

export default App