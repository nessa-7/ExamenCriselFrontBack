import { useState, useEffect } from "react";

//http//localhost:3000/api/aves
function Modos() {
  const [modos, setModos] = useState([]);

    const [nombre, setNombre] = useState("");
    const [otros_detalles, setDetalles] = useState("");

    useEffect(() => {
        getModos();
    }, []);

    async function getModos() {
        await fetch("http://localhost:3000/api/modos", {
            method: "GET",
            headers: {
            "Content-Type": "application/json",
        },
    }).then((response) => response.json())
    .then(data => setModos(data));
    
    }

     async function guardarModo(event) {
        event.preventDefault();
        await fetch("http://localhost:3000/api/modos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ nombre, otros_detalles }),
        });
    }

    async function Eliminar(num_pago){
        await fetch(`http://localhost:3000/api/modos/${num_pago}`,{
            method: "DELETE",
        }).then((respuesta) => respuesta.json)
        getModos()
    }

    return (
        <div>
            <h1>Crear Modos</h1>
            <form onSubmit={guardarModo}>
                <input type="text" placeholder="Nombre" onChange={(event)=> setNombre(event.target.value)} />
                <input type="text" placeholder="Detalles" onChange={(event)=> setDetalles(event.target.value)} />
                <button type="submit">Crear</button>
            </form>
            <h1>Listar Modos</h1>
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Detalles</th>
                    </tr>
                </thead>
                <tbody>
                    {modos.map((modo) => (
                        <tr key={modo.num_pago}>
                            <td>{modo.nombre}</td>
                            <td>{modo.otros_detalles}</td>
                            <td>
                                    <button onClick={()=>Eliminar(modo.num_pago)}>Eliminar</button>
                                </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default Modos;