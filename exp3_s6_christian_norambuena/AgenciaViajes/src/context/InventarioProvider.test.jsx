
import { renderHook, act } from '@testing-library/react'
import InventarioProvider from './InventarioProvider'
import { useInventario } from '../hooks/useInventario'

function iniciarInventario() {
    return renderHook(() => useInventario(), {
        wrapper: InventarioProvider
    })
}

test('carga los servicios iniciales', () => {
    const { result } = iniciarInventario()

    expect(result.current.servicios).toHaveLength(12)
    expect(result.current.reservas).toEqual([])
})

test('permite agregar un nuevo servicio', () => {
    const { result } = iniciarInventario()

    const nuevoServicio = {
        nombre: 'Hotel de prueba',
        proveedor: 'Proveedor de prueba',
        tipo: 'Hotel',
        destino: 'Santiago',
        fecha: '2027-01-15',
        precio: 50000,
        stock: 10
    }

    act(() => {
        result.current.agregarServicio(nuevoServicio)
    })

    expect(result.current.servicios).toHaveLength(13)

    expect(result.current.servicios[12]).toMatchObject(nuevoServicio)

    expect(result.current.servicios[12].id).toBeDefined()
})

test('agrega una reserva y disminuye el stock', () => {
    const { result } = iniciarInventario()

    act(() => {
        result.current.agregarReserva('v1')
    })

    expect(result.current.reservas).toHaveLength(1)
    expect(result.current.reservas[0].cantidad).toBe(1)

    const servicio = result.current.servicios.find(
        s => s.id === 'v1'
    )

    expect(servicio.stock).toBe(9)
})

test('aumenta la cantidad de una reserva existente', () => {
    const { result } = iniciarInventario()

    act(() => {
        result.current.agregarReserva('v1')
    })

    act(() => {
        result.current.agregarReserva('v1')
    })

    expect(result.current.reservas).toHaveLength(1)
    expect(result.current.reservas[0].cantidad).toBe(2)

    expect(result.current.servicios.find(
        s => s.id === 'v1'
    ).stock).toBe(8)
})

test('disminuye una reserva y recupera el stock', () => {
    const { result } = iniciarInventario()

    act(() => {
        result.current.agregarReserva('v1')
    })

    act(() => {
        result.current.agregarReserva('v1')
    })

    act(() => {
        result.current.disminuirReserva('v1')
    })

    expect(result.current.reservas[0].cantidad).toBe(1)

    expect(result.current.servicios.find(
        s => s.id === 'v1'
    ).stock).toBe(9)
})

test('elimina una reserva cuando su cantidad llega a cero', () => {
    const { result } = iniciarInventario()

    act(() => {
        result.current.agregarReserva('v1')
    })

    act(() => {
        result.current.disminuirReserva('v1')
    })

    expect(result.current.reservas).toHaveLength(0)

    expect(result.current.servicios.find(
        s => s.id === 'v1'
    ).stock).toBe(10)
})

test('no permite reservar un servicio inexistente', () => {
    const { result } = iniciarInventario()

    act(() => {
        result.current.agregarReserva('inexistente')
    })

    expect(result.current.reservas).toHaveLength(0)
})

test('no permite disminuir una reserva inexistente', () => {
    const { result } = iniciarInventario()

    act(() => {
        result.current.disminuirReserva('inexistente')
    })

    expect(result.current.reservas).toHaveLength(0)
})
