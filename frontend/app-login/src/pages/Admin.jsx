import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

export default function Admin() {
  const navigate = useNavigate()

  useEffect(() => {
    const usuario = localStorage.getItem("usuario")

    if (!usuario) {
      navigate("/")
    }
  }, [])

  const logout = () => {
    localStorage.removeItem("usuario")
    navigate("/")
  }

    return (
      <div className="container">
        <h2>Área Administrativa</h2>
        <button onClick={logout}>Sair</button>
      </div>
    )

}