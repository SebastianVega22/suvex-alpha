import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Dashboard() {
    const { auth } = usePage().props;
    const roleName = auth.user.role?.name ?? '';

    const modulesByRole = {
        Admin: [
            {
                name: 'Gestión de Hato',
                route: route('users.ganado.index'),
                description: 'Registro y control de todos los animales.',
            },
            {
    name: 'Movimientos de ganado',
    route: route('users.movimientos-ganado.index'),
    description: 'Compras, ventas, traslados, muertes y descartes del hato.',
},
            {
    name: 'Inventario',
    route: route('users.inventario.index'),
    description: 'Control básico de concentrados, medicamentos, pajillas e insumos.',
},
{
    name: 'Salud y Clínica',
    route: route('users.historial-clinico.index'),
    description: 'Historial sanitario, tratamientos y control de retiro de leche.',
},
{
    name: 'Reproducción',
    route: route('users.eventos-reproductivos.index'),
    description: 'Celos, inseminaciones, montas, preñez, partos y secados.',
},
{
    name: 'Movimientos de inventario',
    route: route('users.movimientos-inventario.index'),
    description: 'Entradas, salidas, ajustes y costos de bodega.',
},
            {
                name: 'Producción',
                route: route('users.produccion-leche.index'),
                description: 'Registro diario de leche y control de lactancia.',
            },
            {
                name: 'Configuración de raciones',
                route: route('users.configuracion-raciones.index'),
                description: 'Define reglas de alimentación según lactancia y producción.',
            },
            {
                name: 'Raciones calculadas',
                route: route('users.raciones-calculadas.index'),
                description: 'Consulta la ración sugerida según producción y etapa de lactancia.',
            },
        ],
        Operator: [
            {
                name: 'Gestión de Hato',
                route: route('users.ganado.index'),
                description: 'Consulta y registro básico del ganado.',
            },
            {
    name: 'Salud y Clínica',
    route: route('users.historial-clinico.index'),
    description: 'Registro de eventos sanitarios y tratamientos.',
},
{
    name: 'Reproducción',
    route: route('users.eventos-reproductivos.index'),
    description: 'Celos, inseminaciones, montas, preñez, partos y secados.',
},
            {
                name: 'Producción',
                route: route('users.produccion-leche.index'),
                description: 'Registro de ordeño diario.',
            },
        ],
    };

    const visibleModules = modulesByRole[roleName] ?? [];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard Usuarios
                </h2>
            }
        >
            <Head title="Dashboard Usuarios" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h1 className="mb-2 text-2xl font-bold">
                                Bienvenido, {auth.user.name}
                            </h1>

                            <p className="mb-6">Rol: {roleName}</p>

                            <h3 className="mb-3 text-lg font-semibold">
                                Módulos del sistema
                            </h3>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {visibleModules.map((module) => (
                                    <Link
                                        key={module.name}
                                        href={module.route}
                                        className="rounded-xl border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                    >
                                        <h4 className="text-lg font-semibold">
                                            {module.name}
                                        </h4>

                                        <p className="mt-1 text-sm text-gray-500">
                                            {module.description}
                                        </p>

                                        <span className="mt-3 inline-block text-sm font-semibold text-green-700">
                                            Ir al módulo →
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}