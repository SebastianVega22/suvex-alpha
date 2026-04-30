import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ producciones = [] }) {
    const { auth, flash } = usePage().props;

    const etapaLabel = {
        inicio: 'Inicio',
        pico: 'Pico',
        media: 'Media',
        tardia: 'Tardía',
        seca: 'Seca',
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Producción de leche
                    </h2>

                    <Link
                        href={route('users.produccion-leche.create')}
                        className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                    >
                        Registrar producción
                    </Link>
                </div>
            }
        >
            <Head title="Producción de leche" />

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
                                            Animal
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            AM
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            PM
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Total
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Días en leche
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Etapa
                                        </th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {producciones.length > 0 ? (
                                        producciones.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.fecha}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-800">
                                                    <div className="font-semibold">
                                                        {item.ganado?.codigo}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {item.ganado?.nombre || 'Sin nombre'}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.litros_am}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.litros_pm}
                                                </td>

                                                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                                    {item.litros_total}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.dias_en_leche ?? '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.etapa_lactancia
                                                        ? etapaLabel[item.etapa_lactancia] ?? item.etapa_lactancia
                                                        : '-'}
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <Link
                                                        href={route('users.produccion-leche.edit', item.id)}
                                                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                    >
                                                        Editar
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="8"
                                                className="px-6 py-10 text-center text-sm text-gray-500"
                                            >
                                                No hay registros de producción.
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