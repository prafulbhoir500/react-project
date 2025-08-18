import { RouterProvider } from "react-router-dom"
import AppRoutes from "./routes/AppRoutes"
import './App.css'
import { SessionProvider } from "./context/SessionContext"

function App() {


  return (
    <>
      <div className='bg-slate-900 h-screen'>
        <div className='flex justify-center items-center h-screen'>
          <SessionProvider>
            <RouterProvider router={AppRoutes} />
          </SessionProvider>
        </div>
      </div>
    </>
  )
}

export default App
