// src/App.tsx
import "./App.css";

export default function App() {
  return (
    <div className="card">
      <img
        src="https://cdn-icons-png.flaticon.com/512/4792/4792950.png"
        alt="Foto de perfil"
        className="profile-img"
        width="150px"
      />

      <h2>Maria Silva</h2>
      <p>Desenvolvedora Front-end apaixonada por React e CSS.</p>

      <button className="btn">Seguir</button>

      <table>
        <tr>
          <td>Nome</td>
          <td>Profissão</td>
          <td>Idade</td>
          <td>Sexo</td>
        </tr>
        <tr>
          <td>Edilson</td>
          <td>Desenvolvedor</td>
          <td>30</td>
          <td>Masculino</td>
        </tr>
      </table>
    </div>
  );
}
