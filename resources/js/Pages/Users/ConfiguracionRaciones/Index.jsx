import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ configuraciones = [] }) {
    const { auth, flash } = usePage().props;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Configuración de raciones
                    </h2>

                    <Link
                        href={route('users.configuracion-raciones.create')}
                        className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                    >
                        Nueva configuración
                    </Link>
                </div>
            }
        >
            <Head title="Configuración de raciones" />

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
                                            Nombre
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Días lactancia
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Litros
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Condición corporal
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Concentrado
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Forraje
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Estado
                                        </th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {configuraciones.length > 0 ? (
                                        configuraciones.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                    {item.nombre}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.dias_lactancia_min ?? '-'} - {item.dias_lactancia_max ?? '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.litros_min ?? '-'} - {item.litros_max ?? '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.condicion_corporal || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.kg_concentrado} kg
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.kg_forraje} kg
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                            item.activa
                                                                ? 'bg-green-100 text-green-700'
                                                                : 'bg-red-100 text-red-700'
                                                        }`}
                                                    >
                                                        {item.activa ? 'Activa' : 'Inactiva'}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <Link
                                                        href={route('users.configuracion-raciones.edit', item.id)}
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
                                                No hay configuraciones de ración.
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