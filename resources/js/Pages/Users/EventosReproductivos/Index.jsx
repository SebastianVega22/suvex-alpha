import AppLayout from '@/Layouts/AppLayout';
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

    const tipoClass = {
        celo: 'bg-yellow-100 text-yellow-700',
        inseminacion: 'bg-blue-100 text-blue-700',
        monta: 'bg-indigo-100 text-indigo-700',
        palpacion: 'bg-purple-100 text-purple-700',
        diagnostico_prenez: 'bg-pink-100 text-pink-700',
        aborto: 'bg-red-100 text-red-700',
        parto: 'bg-green-100 text-green-700',
        secado: 'bg-gray-100 text-gray-700',
    };

    const resultadoClass = {
        pendiente: 'bg-yellow-100 text-yellow-700',
        prenada: 'bg-green-100 text-green-700',
        vacia: 'bg-gray-100 text-gray-700',
    };

    const renderDetalle = (item) => {
        if (item.tipo_evento === 'parto') {
            return (
                <div className="space-y-1">
                    <div className="font-semibold text-gray-900">
                        Cría: {item.cria_codigo || '-'}
                    </div>

                    <div className="text-xs text-gray-500">
                        Sexo: {item.cria_sexo || '-'} · {item.cria_viva ? 'Viva' : 'No viva'}
                    </div>

                    <div className="text-xs text-gray-500">
                        Parto: {item.tipo_parto || '-'}
                        {item.parto_complicado ? ' · complicado' : ''}
                    </div>

                    {item.cria_peso_kg && (
                        <div className="text-xs text-gray-500">
                            Peso cría: {item.cria_peso_kg} kg
                        </div>
                    )}
                </div>
            );
        }

        if (item.tipo_evento === 'inseminacion') {
            return (
                <div className="space-y-1">
                    <div className="font-semibold text-gray-900">
                        {item.inventario?.nombre || 'Sin pajilla'}
                    </div>

                    <div className="text-xs text-gray-500">
                        Pajillas usadas: {item.cantidad_pajillas_usadas || '-'}
                    </div>

                    <div className="text-xs text-gray-500">
                        Método: Inseminación artificial
                    </div>
                </div>
            );
        }

        if (item.tipo_evento === 'monta') {
            return (
                <div className="space-y-1">
                    <div className="font-semibold text-gray-900">
                        Toro: {item.toro_nombre || '-'}
                    </div>

                    <div className="text-xs text-gray-500">
                        Método: Monta natural
                    </div>
                </div>
            );
        }

        if (item.tipo_evento === 'diagnostico_prenez') {
            return (
                <div className="space-y-1">
                    <div className="font-semibold text-gray-900">
                        Diagnóstico: {resultadoLabel[item.resultado] ?? item.resultado}
                    </div>

                    <div className="text-xs text-gray-500">
                        {item.observaciones || item.observacion_celo || 'Sin observaciones'}
                    </div>
                </div>
            );
        }

        return (
            <div className="text-sm text-gray-700">
                {item.observaciones || item.observacion_celo || '-'}
            </div>
        );
    };

    return (
        <AppLayout
            user={auth.user}
            header={
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">
                            Reproducción e Inseminación
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Historial de celos, servicios, preñez, partos, secados y crías.
                        </p>
                    </div>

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
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Fecha
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Animal
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Evento
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Resultado
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Detalle
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Próxima revisión
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Parto probable
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Secado probable
                                        </th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">
                                            Acciones
                                        </th>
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
                                                        {item.ganado?.codigo || '-'}
                                                    </div>

                                                    <div className="text-xs text-gray-500">
                                                        {item.ganado?.nombre || 'Sin nombre'} · {item.ganado?.estado_reproductivo || '-'}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                            tipoClass[item.tipo_evento] ?? 'bg-gray-100 text-gray-700'
                                                        }`}
                                                    >
                                                        {tipoLabel[item.tipo_evento] ?? item.tipo_evento}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                            resultadoClass[item.resultado] ?? 'bg-gray-100 text-gray-700'
                                                        }`}
                                                    >
                                                        {resultadoLabel[item.resultado] ?? item.resultado ?? '-'}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {renderDetalle(item)}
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
                                            <td
                                                colSpan="9"
                                                className="px-6 py-10 text-center text-sm text-gray-500"
                                            >
                                                No hay eventos reproductivos registrados.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm text-blue-800">
                        <b>Nota:</b> los eventos tipo parto actualizan la hoja de vida del animal:
                        último parto, número de partos, estado reproductivo y creación automática de la cría si tiene código.
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
