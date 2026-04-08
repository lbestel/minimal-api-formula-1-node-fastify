import fastify from "fastify";
import cors from '@fastify/cors'

const server = fastify({})

server.register(cors, {
    origin: '*'
})

const teams = [
    { id: 1, name: 'McLaren', base: 'Woking, Reino Unido' },
    { id: 2, name: 'Mercedes', base: 'Brackley, Reino Unido' },
    { id: 3, name: 'Ferrari', base: 'Maranello, Itália' },
    { id: 4, name: 'Red Bull Racing', base: 'Milton Keynes, Reino Unido' },
    { id: 5, name: 'Aston Martin', base: 'Silverstone, Reino Unido' },
    { id: 6, name: 'Alpine', base: 'Enstone, Reino Unido' },
    { id: 7, name: 'Williams', base: 'Grove, Reino Unido' },
    { id: 8, name: 'Haas', base: 'Kannapolis, Estados Unidos' },
    { id: 9, name: 'Racing Bulls', base: 'Faenza, Itália' },
    { id: 10, name: 'Audi', base: 'Hinwil, Suíça' },
    { id: 11, name: 'Cadillac', base: 'Estados Unidos' }
];

const drivers = [
    { id: 1, name: 'Max Verstappen', team: 'Red Bull Racing' },
    { id: 2, name: 'Lewis Hamilton', team: 'Ferrari' },
    { id: 3, name: 'George Russel', team: 'Mercedes' },
    { id: 4, name: 'Oscar Piastri', team: 'McLaren' },
    { id: 5, name: 'Gabriel Bortoletto', team: 'Audi' }
]

server.get('/teams', async (request, response) => {
    response.type('application/json').code(200)

    return { teams }
})

server.get('/drivers', async (request, response) => {
    response.type('application/json').code(200)

    return { drivers }
})

interface DriverParams {
    id: string,
}

server.get<{ Params: DriverParams }>('/drivers/:id', async (request, response) => {
    const id = parseInt(request.params.id)
    const driver = drivers.find(d => d.id === id)

    if (!driver) {
        response.type('application/json').code(404)

        return { message: 'Driver not found' }
    } else {
        response.type('application/json').code(200)


        return { driver }
    }
})

server.listen({ port: 3333 }, () => {
    console.log('Servidor inicializado!')
})
