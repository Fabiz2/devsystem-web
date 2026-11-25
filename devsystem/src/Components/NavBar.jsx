import React from 'react'
import { Link } from 'react-router-dom'
import "../Style/Abstracts/NavBar.scss"

export default function NavBar() {
    const logado = sessionStorage.getItem("logado")

    function sair(){
        sessionStorage.removeItem("logado")

        window.location.replace("/")
    }
    return (
        <nav>
            <section className='container'>
                <Link to="/">Login</Link>
                <Link to="/sobre">Sobre</Link>

                {logado == "true" && (
                    <>
                        <button onClick={sair} className="btn-sair">
                            Sair
                        </button>
                    </>
                )}
            </section>
        </nav>
    )
}
