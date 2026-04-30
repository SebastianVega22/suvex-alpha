import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ historiales = [] }) {
    const { auth, flash } = usePage().props;

    const tipoLabel = {
        vacuna: 'Vacuna',
        enfermedad: 'Enfermedad',
        tratamiento: 'Tratamiento',
        revision: 'Revisión',
        mastitis: 'Mastitis',
        parto_complicado: 'Parto complicado',
        otro: 'Otro',
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Salud y Clínica
                    </h2>

                    <Link
                        href={route('users.historial-clinico.create')}
                        className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                    >
                        Nuevo evento
                    </Link>
                </div>
            }
        >
            <Head title="Salud y Clínica" />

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
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Evento</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Diagnóstico</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Producto</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Retiro leche</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Responsable</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {historiales.length > 0 ? (
                                        historiales.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.fecha_inicio}
                                                </td>

                                                <td className="px-6 py-4 text-sm">
                                                    <div className="font-semibold text-gray-900">
                                                        {item.ganado?.codigo}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {item.ganado?.nombre || 'Sin nombre'}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {tipoLabel[item.tipo_evento] ?? item.tipo_evento}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.diagnostico || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.inventario?.nombre || '-'}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {item.requiere_retiro ? (
                                                        <div className="space-y-1">
                                                            <span
                                                                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                                    item.retiro_activo
                                                                        ? 'bg-red-100 text-red-700'
                                                                        : 'bg-gray-100 text-gray-700'
                                                                }`}
                                                            >
                                                                {item.retiro_activo ? 'Retiro activo' : 'Retiro finalizado'}
                                                            </span>
                                                            <div className="text-xs text-gray-500">
                                                                Hasta: {item.fecha_fin_retiro || '-'}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                                            Sin retiro
                                                        </span>
                                                    )}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.responsable || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <Link
                                                        href={route('users.historial-clinico.edit', item.id)}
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
                                                No hay eventos clínicos registrados.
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