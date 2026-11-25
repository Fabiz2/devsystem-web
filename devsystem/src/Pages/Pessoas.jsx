import React from 'react'
import "../Style/pessoas.scss"
import axios from 'axios';
import { useState, useEffect } from 'react';

export default function Pessoas() {
  const [pessoas, setPessoas] = useState([])
  const [pagina, setPagina] = useState(1)

  useEffect (() => {
    axios.get("http://localhost:3000/pessoas").then((res) => {
      setPessoas(res.data)
      console.log(res.data)
    })
  }, [])

  //configuração da pagina
  const itensPorPagina = 4

  //calcula o indice inicial dos registros da pagina atual
  const inicio = (pagina - 1) * itensPorPagina

  //calcula o indice final dos registros da pagina atual
  const fim = inicio + itensPorPagina

  //separa os registros exibidos na pagina atual
  const pessoasPagina = pessoas.slice(inicio, fim)

  //calcula a quantidade total de paginas
  const totalPagina = Math.ceil(pessoas.length / itensPorPagina)

  return (
    <main className="container pessoas">
        <h1>Lista de Pessoas</h1>
        
        <table>
            <thead>
               <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Telefone</th>
               </tr>
            </thead>
            <tbody>
                {pessoasPagina.map(({id, nome, telefone, email}) => (
                  <tr>
                    <td>{id}</td>
                    <td>{nome}</td>
                    <td>{email}</td>
                    <td>{telefone}</td> 
                  </tr>
                ))}
            </tbody>
            
        </table>
        
        <section>
          <button>Anterior</button>

          <span>
            {" "}
            {pagina} de {totalPagina} {" "}
          </span>

          <button>Proximo</button>
        </section>
        
    </main>
)
}
