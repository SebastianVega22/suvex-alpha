import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ eventos = [] }) {
    const { auth, flash } = usePage().props;

    const tipoLabel = {
        celo: 'Celo',
        inseminacion: 'Inseminación',
        monta: 'Monta',
        palpacion: 'Palpación',
        diagnostico_prenez: 'Diagnóstico preñez',
        aborto: 'Aborto',
        parto: 'Parto',
        secado: 'Secado',
    };

    const resultadoLabel = {
        pendiente: 'Pendiente',
        prenada: 'Preñada',
        vacia: 'Vacía',
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Reproducción e Inseminación
                    </h2>

                    <Link
                        href={route('users.eventos-reproductivos.create')}
                        className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                    >
                        Nuevo evento
                    </Link>
                </div>
            }
        >
            <Head title="Reproducción e Inseminación" />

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
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Resultado</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Pajilla</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Próxima revisión</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Parto probable</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Secado probable</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {eventos.length > 0 ? (
                                        eventos.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.fecha_evento}
                                                </td>

                                                <td className="px-6 py-4 text-sm">
                                                    <div className="font-semibold text-gray-900">
                                                        {item.ganado?.codigo}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {item.ganado?.nombre || 'Sin nombre'} · {item.ganado?.estado_reproductivo || '-'}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {tipoLabel[item.tipo_evento] ?? item.tipo_evento}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {resultadoLabel[item.resultado] ?? item.resultado}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.inventario?.nombre || '-'}
                                                    {item.cantidad_pajillas_usadas ? (
                                                        <div className="text-xs text-gray-500">
                                                            Usadas: {item.cantidad_pajillas_usadas}
                                                        </div>
                                                    ) : null}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.fecha_proxima_revision || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.fecha_probable_parto || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.fecha_probable_secado || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <Link
                                                        href={route('users.eventos-reproductivos.edit', item.id)}
                                                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                    >
                                                        Editar
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="9" className="px-6 py-10 text-center text-sm text-gray-500">
                                                No hay eventos reproductivos registrados.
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