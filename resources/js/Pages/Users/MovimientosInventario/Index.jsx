import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ movimientos = [] }) {
    const { auth, flash } = usePage().props;

    const tipoLabel = {
        entrada: 'Entrada',
        salida: 'Salida',
        ajuste: 'Ajuste',
    };

    const tipoClass = {
        entrada: 'bg-green-100 text-green-700',
        salida: 'bg-red-100 text-red-700',
        ajuste: 'bg-yellow-100 text-yellow-700',
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Movimientos de inventario
                    </h2>

                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href={route('users.inventario.index')}
                            className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                        >
                            Ver inventario
                        </Link>

                        <Link
                            href={route('users.movimientos-inventario.ajuste.create')}
                            className="rounded-xl border border-yellow-700 px-4 py-2 text-sm font-semibold text-yellow-700 hover:bg-yellow-50"
                        >
                            Ajustar stock
                        </Link>

                        <Link
                            href={route('users.movimientos-inventario.entrada.create')}
                            className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                        >
                            Registrar entrada
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Movimientos de inventario" />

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
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Fecha
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Producto
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Tipo
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Cantidad
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Stock anterior
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Stock nuevo
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Costo total
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Responsable
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Descripción
                                        </th>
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
                                                        {item.inventario?.nombre}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {item.inventario?.tipo} · {item.inventario?.unidad_medida}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                            tipoClass[item.tipo] ?? 'bg-gray-100 text-gray-700'
                                                        }`}
                                                    >
                                                        {tipoLabel[item.tipo] ?? item.tipo}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                                    {item.cantidad}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.stock_anterior}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.stock_nuevo}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.costo_total ? `$${item.costo_total}` : '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.responsable || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.descripcion || '-'}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="9"
                                                className="px-6 py-10 text-center text-sm text-gray-500"
                                            >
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