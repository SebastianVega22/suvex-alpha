import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ potreros = [] }) {
    const { flash } = usePage().props;

    const estadoClass = {
        disponible: 'bg-green-100 text-green-700',
        ocupado: 'bg-amber-100 text-amber-700',
        descanso: 'bg-blue-100 text-blue-700',
        mantenimiento: 'bg-gray-100 text-gray-700',
    };

    return (
        <AppLayout
            title="Potreros"
            header={(
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">Praderas · Potreros</h2>

                    <Link
                        href={route('users.potreros.create')}
                        className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                    >
                        Nuevo potrero
                    </Link>
                </div>
            )}
        >
            <Head title="Potreros" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-6">
                    {flash?.success && (
                        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {flash.success}
                        </div>
                    )}

                    <div className="overflow-hidden rounded-2xl bg-white shadow">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Potrero</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Área (ha)</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Estado</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Descanso</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Fechas clave</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {potreros.length > 0 ? (
                                        potreros.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-6 py-4 text-sm">
                                                    <div className="font-semibold text-gray-900">{item.nombre}</div>
                                                    <div className="text-xs text-gray-500">{item.activo ? 'Activo' : 'Inactivo'}</div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">{item.area_hectareas}</td>

                                                <td className="px-6 py-4 text-sm">
                                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${estadoClass[item.estado] ?? estadoClass.mantenimiento}`}>
                                                        {item.estado}
                                                    </span>

                                                    {item.estado_sugerido !== item.estado && (
                                                        <div className="mt-2 text-xs text-green-700">
                                                            Sugerido: {item.estado_sugerido}
                                                        </div>
                                                    )}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    <div>Actual: {item.dias_descanso_actual} días</div>
                                                    <div>Objetivo: {item.dias_descanso_objetivo} días</div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    <div>Última ocupación: {item.fecha_ultima_ocupacion || '-'}</div>
                                                    <div>Último descanso: {item.fecha_ultimo_descanso || '-'}</div>
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <Link
                                                        href={route('users.potreros.edit', item.id)}
                                                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                    >
                                                        Editar
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="px-6 py-10 text-center text-sm text-gray-500">
                                                No hay potreros registrados.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
