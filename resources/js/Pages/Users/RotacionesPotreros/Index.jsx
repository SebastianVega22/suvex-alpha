import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ rotaciones = [] }) {
    const { flash } = usePage().props;

    return (
        <AppLayout
            title="Rotación de potreros"
            header={(
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">Praderas · Rotación de potreros</h2>

                    <Link
                        href={route('users.rotaciones-potreros.create')}
                        className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                    >
                        Nueva rotación
                    </Link>
                </div>
            )}
        >
            <Head title="Rotación de potreros" />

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
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Entrada</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Salida</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Lote</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Animales</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Estado</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {rotaciones.length > 0 ? (
                                        rotaciones.map((item) => {
                                            const estado = item.fecha_salida ? 'Cerrada' : 'Activa';

                                            return (
                                                <tr key={item.id}>
                                                    <td className="px-6 py-4 text-sm">
                                                        <div className="font-semibold text-gray-900">{item.potrero?.nombre || '-'}</div>
                                                        <div className="text-xs text-gray-500">Estado potrero: {item.potrero?.estado || '-'}</div>
                                                    </td>

                                                    <td className="px-6 py-4 text-sm text-gray-700">{item.fecha_entrada}</td>

                                                    <td className="px-6 py-4 text-sm text-gray-700">{item.fecha_salida || '-'}</td>

                                                    <td className="px-6 py-4 text-sm text-gray-700">{item.lote_nombre}</td>

                                                    <td className="px-6 py-4 text-sm text-gray-700">{item.cantidad_animales}</td>

                                                    <td className="px-6 py-4 text-sm">
                                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${estado === 'Activa' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                                                            {estado}
                                                        </span>
                                                    </td>

                                                    <td className="px-6 py-4 text-right">
                                                        <Link
                                                            href={route('users.rotaciones-potreros.edit', item.id)}
                                                            className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                        >
                                                            Editar
                                                        </Link>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="px-6 py-10 text-center text-sm text-gray-500">
                                                No hay rotaciones registradas.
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
