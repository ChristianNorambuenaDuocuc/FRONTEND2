
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import InventarioProvider from '../context/InventarioProvider'
import Inventario from './Inventario'
import { http, HttpResponse } from 'msw'
import { server } from '../test/setup'

function renderizarInventario() {
    return render(
        <MemoryRouter>
            <InventarioProvider>
                <Inventario />
            </InventarioProvider>
        </MemoryRouter>
    )
}

test('muestra el catálogo de vuelos y hoteles', async () => {
    renderizarInventario()

    expect(
        screen.getByText('Catálogo de vuelos y hoteles')
    ).toBeInTheDocument()

    expect(
        await screen.findByRole('option', { name: 'Vuelo' }, { timeout: 4000 })
    ).toBeInTheDocument()
})

test('obtiene las categorías desde la API REST', async () => {
    renderizarInventario()

    expect(
        await screen.findByRole('option', { name: 'Hotel' }, { timeout: 4000 })
    ).toBeInTheDocument()

    expect(
        screen.getByRole('option', { name: 'Vuelo' })
    ).toBeInTheDocument()
})

test('permite filtrar los servicios por hotel', async () => {
    renderizarInventario()

    await screen.findByRole('option', { name: 'Hotel' }, { timeout: 4000 })

    fireEvent.change(
        screen.getByLabelText('Filtrar por tipo:'),
        { target: { value: 'Hotel' } }
    )

    expect(screen.getByText('Hotel Lago Azul')).toBeInTheDocument()

    expect(
        screen.queryByText('Santiago - Buenos Aires')
    ).not.toBeInTheDocument()
})

test('muestra un error cuando falla la API REST', async () => {
    server.use(
        http.get('/api/categorias', () => {
            return new HttpResponse(null, { status: 500 })
        })
    )

    renderizarInventario()

    expect(
        await screen.findByText('No se pudieron cargar las categorías')
    ).toBeInTheDocument()
})
