import { useEffect, useState } from 'react'

export default function Cardapio() {
  const [pratos, setPratos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function carregarPratos() {
      try {
        const response = await fetch(
          'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood',
          { signal: controller.signal },
        )
        const dados = await response.json()

        setPratos(Array.isArray(dados.meals) ? dados.meals : [])
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Deu ruim na busca:', error)
          setErro('Não foi possível carregar os pratos no momento.')
        }
      } finally {
        setCarregando(false)
      }
    }

    carregarPratos()

    return () => controller.abort()
  }, [])

  if (carregando) {
    return (
      <main className="page shell">
        <h2 className="loading">Buscando pratos...</h2>
      </main>
    )
  }

  return (
    <main className="page shell">
      <header className="hero-card">
        <p className="eyebrow">The Meal DB</p>
        <h1>Cardápio de frutos do mar</h1>
        <p className="subtitle">
          Uma lista simples de pratos carregada direto da API pública.
        </p>
      </header>

      {erro ? (
        <p className="error-message" role="alert">
          {erro}
        </p>
      ) : null}

      {!erro && pratos.length === 0 ? (
        <p className="empty-state">Nenhum prato encontrado.</p>
      ) : null}

      <section className="pratos" aria-label="Lista de pratos">
        {pratos.map((prato) => (
          <article key={prato.idMeal} className="prato">
            <img src={prato.strMealThumb} alt={prato.strMeal} />
            <div>
              <h3>{prato.strMeal}</h3>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}