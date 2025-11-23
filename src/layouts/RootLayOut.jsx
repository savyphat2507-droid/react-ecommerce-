import { Outlet } from "react-router-dom"
import TopBar from "../components/Topbar"
import Header from "../components/Header"
import Footers from "../components/Footers"
function RootsLayOut() {
  return (
      <>
        <TopBar />
        <Header />
        <main className="min-h-screen">
            <Outlet />
        </main>
      
        <Footers/>
      </>
  )
}

export default RootsLayOut