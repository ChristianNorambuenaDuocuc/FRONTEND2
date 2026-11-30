
import { render, screen, fireEvent, within } from '@testing-library/react'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { http, HttpResponse } from 'msw'
import { server } from '../test/setup'
import Destinos from './Destinos'

function renderizarDestinos() {
    const client = new ApolloClient({
        link: new HttpLink({ uri: '/graphql' }),
        cache: new InMemoryCache()
    })

    return render(
        <ApolloProvider client={client}>
            <Destinos />
        </ApolloProvider>
    )
}

test('muestra el mensaje de carga inicial', () => {
    renderizarDestinos()

    expect(
        screen.getByText('Cargando destinos...')
    ).toBeInTheDocument()
})

test('obtiene los destinos mediante REST', async () => {
    renderizarDestinos()

    expect(
        await screen.findByText(/Puerto Varas/, {}, { timeout: 5000 })
    ).toBeInTheDocument()

    expect(
        screen.getByText(/Buenos Aires/)
    ).toBeInTheDocument()
})

test('obtiene vuelos y hoteles mediante GraphQL', async () => {
    renderizarDestinos()

    const titulo = await screen.findByRole(
        'heading',
        { name: /Puerto Varas/ },
        { timeout: 5000 }
    )

    const tarjeta = titulo.parentElement

    fireEvent.click(
        within(tarjeta).getByRole('button', {
            name: 'Ver vuelos y hoteles'
        })
    )

    expect(
        await screen.findByText(/Hotel Lago Azul/, {}, { timeout: 5000 })
    ).toBeInTheDocument()

    expect(
        screen.getByText(/Santiago - Puerto Montt/)
    ).toBeInTheDocument()
}, 15000)

test('muestra un error cuando falla la API de destinos', async () => {
    server.use(
        http.get('/api/destinos', () => {
            return new HttpResponse(null, { status: 500 })
        })
    )

    renderizarDestinos()

    expect(
        await screen.findByText('Error al obtener los destinos')
    ).toBeInTheDocument()
})
