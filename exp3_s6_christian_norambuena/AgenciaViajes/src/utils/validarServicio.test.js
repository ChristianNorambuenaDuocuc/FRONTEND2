
import { validarServicio } from './validarServicio'

const servicioValido = {
    nombre: 'Vuelo a Santiago',
    proveedor: 'LATAM',
    tipo: 'Vuelo',
    stock: 10,
    destino: 'Santiago',
    fecha: '2027-01-15',
    precio: 50000
}

test('valida correctamente un servicio', () => {
    expect(validarServicio(servicioValido)).toEqual({})
})

test('detecta un nombre vacío', () => {
    const servicio = { ...servicioValido, nombre: '' }

    expect(validarServicio(servicio).nombre)
        .toBe('El nombre es obligatorio')
})

test('detecta un proveedor vacío', () => {
    const servicio = { ...servicioValido, proveedor: '' }

    expect(validarServicio(servicio).proveedor)
        .toBe('El proveedor es obligatorio')
})

test('detecta un tipo incorrecto', () => {
    const servicio = { ...servicioValido, tipo: 'Auto' }

    expect(validarServicio(servicio).tipo)
        .toBe('El tipo contiene caracteres no permitidos')
})

test('detecta un stock incorrecto', () => {
    const servicio = { ...servicioValido, stock: 0 }

    expect(validarServicio(servicio).stock)
        .toBe('Ingresa una cantidad entera mayor que cero')
})

test('detecta un precio incorrecto', () => {
    const servicio = { ...servicioValido, precio: -100 }

    expect(validarServicio(servicio).precio)
        .toBe('Ingresa un precio entero mayor que cero')
})

test('detecta una fecha incorrecta', () => {
    const servicio = { ...servicioValido, fecha: '' }

    expect(validarServicio(servicio).fecha)
        .toBe('Ingresa una fecha válida')
})

test('detecta un destino incorrecto', () => {
    const servicio = { ...servicioValido, destino: '' }

    expect(validarServicio(servicio).destino)
        .toBe('Ingresa un destino válido')
})
