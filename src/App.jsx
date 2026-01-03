import { useState } from 'react'
import './App.css'

function App() {
  // 1. Estados (States): Onde guardamos os dados que mudam na tela
  const [searchTerm, setSearchTerm] = useState('') // O texto que o usuário digita
  const [movie, setMovie] = useState(null) // O objeto com os dados do filme (começa vazio/nulo)

  const apiKey = 'a2bd0cbd'

  // 2. Função de Busca (Assíncrona)
  const handleSearch = async () => {
    // Se o usuário não digitou nada, não faz nada
    if (searchTerm === '') {
        alert("Digite algum nome!")
        return
    }

    try {
      // AWAIT significa "espere essa promessa se resolver antes de ir pra próxima linha"
      // Estamos usando o parâmetro 't=' para buscar pelo Título (Title)
      const response = await fetch(`https://www.omdbapi.com/?t=${searchTerm}&apikey=${apiKey}`)
      
      // Transforma a resposta "bruta" em JSON legível
      const data = await response.json()

      // A API retorna "Response: 'True'" se achou, ou "False" se não achou
      if (data.Response === 'True') {
        setMovie(data) // Atualiza o estado do filme, fazendo a tela redesenhar
      } else {
        alert('Filme não encontrado! Tente o nome em inglês.')
        setMovie(null)
      }
    } catch (error) {
      console.error("Erro ao buscar:", error)
    }
  }

  return (
    <div className="App">
      <h1>🎬 Buscador de Filmes</h1>
      
      <div className="search-box">
        <input 
          type="text" 
          placeholder="Nome do filme (ex: Shrek)" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} // Atualiza o estado a cada letra digitada
        />
        <button onClick={handleSearch}>Buscar</button>
      </div>

      {/* 3. Renderização Condicional: Só mostra essa div se 'movie' existir (não for null) */}
      {movie && (
        <div className="movie-card">
          <img src={movie.Poster} alt={movie.Title} />
          <div className="movie-info">
            <h2>{movie.Title}</h2>
            <p><strong>Ano:</strong> {movie.Year}</p>
            <p><strong>Diretor:</strong> {movie.Director}</p>
            <p><strong>Nota IMDB:</strong> ⭐ {movie.imdbRating}</p>
            <p className="plot"><em>{movie.Plot}</em></p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App