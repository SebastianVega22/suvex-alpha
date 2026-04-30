import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ movimientos = [] }) {
    const { auth, flash } = usePage().props;

    const tipoLabel = {
        compra: 'Compra',
        venta: 'Venta',
        traslado: 'Traslado',
        muerte: 'Muerte',
        descarte: 'Descarte',
        otro: 'Otro',
    };

    const tipoClass = {
        compra: 'bg-green-100 text-green-700',
        venta: 'bg-blue-100 text-blue-700',
        traslado: 'bg-yellow-100 text-yellow-700',
        muerte: 'bg-red-100 text-red-700',
        descarte: 'bg-gray-100 text-gray-700',
        otro: 'bg-gray-100 text-gray-700',
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Movimientos de ganado
                    </h2>

                    <Link
                        href={route('users.movimientos-ganado.create')}
                        className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                    >
                        Nuevo movimiento
                    </Link>
                </div>
            }
        >
            <Head title="Movimientos de ganado" />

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
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Fecha</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Animal</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Movimiento</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Motivo</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Valor</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Destino / Origen</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Responsable</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {movimientos.length > 0 ? (
                                        movimientos.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.fecha_movimiento}
                                                </td>

                                                <td className="px-6 py-4 text-sm">
                                                    <div className="font-semibold text-gray-900">
                                                        {item.ganado?.codigo}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {item.ganado?.nombre || 'Sin nombre'} · {item.ganado?.estado || '-'}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tipoClass[item.tipo_movimiento] ?? tipoClass.otro}`}>
                                                        {tipoLabel[item.tipo_movimiento] ?? item.tipo_movimiento}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.motivo || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.valor ? `$${item.valor}` : '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.destino_origen || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.responsable || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <Link
                                                        href={route('users.movimientos-ganado.edit', item.id)}
                                                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                    >
                                                        Editar
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="px-6 py-10 text-center text-sm text-gray-500">
                                                No hay movimientos registrados.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}