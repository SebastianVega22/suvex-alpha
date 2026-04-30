import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';

export default function Index({ raciones = [] }) {
    const { auth, flash } = usePage().props;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Raciones calculadas
                </h2>
            }
        >
            <Head title="Raciones calculadas" />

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
                                            Litros
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Días en leche
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Concentrado
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Forraje
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Suplemento
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Regla usada
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Observación técnica
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {raciones.length > 0 ? (
                                        raciones.map((item) => (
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

                                                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                                    {item.litros_total}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.dias_en_leche ?? '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.kg_concentrado} kg
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.kg_forraje} kg
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.kg_suplemento} kg
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.configuracion_racion?.nombre || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.observacion_tecnica || '-'}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="9"
                                                className="px-6 py-10 text-center text-sm text-gray-500"
                                            >
                                                No hay raciones calculadas registradas.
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