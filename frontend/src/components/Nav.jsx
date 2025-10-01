import { NavLink } from "react-router-dom"

 

const Nav = () => {
  return (
    <nav className="flex justify-center items-center gap-x-5 py-10 bg-zinc-900  ">
        <NavLink  to="/">Home</NavLink>
        <NavLink  to="/products">Products</NavLink>
        <NavLink  to="/carts">Carts</NavLink>
        <NavLink  to="/login">Login</NavLink>
    </nav>
  )
}

export default Nav