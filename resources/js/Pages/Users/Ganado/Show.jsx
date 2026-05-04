import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Show({
    animal,
    historial_reproductivo = [],
    historial_clinico = [],
    producciones_recientes = [],
}) {
    const { auth } = usePage().props;

    const calcularDiasEnLeche = (fechaParto) => {
        if (!fechaParto) return '-';

        const parto = new Date(`${fechaParto}T00:00:00`);
        const hoy = new Date();

        const diffMs = hoy - parto;
        const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        return dias >= 0 ? `${dias} días` : '-';
    };

    const labelCategoria = {
        ternera: 'Ternera',
        ternero: 'Ternero',
        novilla: 'Novilla',
        novillo: 'Novillo',
        vaca_produccion: 'Vaca en producción',
        vaca_seca: 'Vaca seca',
        toro: 'Toro',
    };

    const labelEstadoReproductivo = {
        vacia: 'Vacía',
        servida: 'Servida',
        prenada: 'Preñada',
        lactando: 'Lactando',
        seca: 'Seca',
    };

    const tipoEventoLabel = {
        celo: 'Celo',
        inseminacion: 'Inseminación',
        monta: 'Monta',
        palpacion: 'Palpación',
        diagnostico_prenez: 'Diagnóstico preñez',
        aborto: 'Aborto',
        parto: 'Parto',
        secado: 'Secado',
    };

    return (
        <AppLayout
            user={auth.user}
            header={
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">
                            Hoja de vida del animal
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Resumen productivo, reproductivo, sanitario y genealógico.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href={route('users.ganado.edit', animal.id)}
                            className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                        >
                            Editar animal
                        </Link>

                        <Link
                            href={route('users.ganado.index')}
                            className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                        >
                            Volver
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={`Animal ${animal.codigo}`} />

            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-6 px-6">

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <div className="rounded-2xl bg-white p-6 shadow">
                            <div className="flex justify-center">
                                {animal.foto_url ? (
                                    <img
                                        src={animal.foto_url}
                                        alt={animal.codigo}
                                        className="h-56 w-56 rounded-2xl border object-cover"
                                    />
                                ) : (
                                    <div className="flex h-56 w-56 items-center justify-center rounded-2xl border bg-gray-50 text-gray-400">
                                        Sin foto
                                    </div>
                                )}
                            </div>

                            <div className="mt-5 text-center">
                                <h1 className="text-2xl font-bold text-gray-900">
                                    {animal.codigo}
                                </h1>
                                <p className="mt-1 text-gray-500">
                                    {animal.nombre || 'Sin nombre'}
                                </p>

                                <div className="mt-4 flex flex-wrap justify-center gap-2">
                                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                        {labelCategoria[animal.categoria] ?? animal.categoria ?? 'Sin categoría'}
                                    </span>

                                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                        {animal.estado ?? '-'}
                                    </span>

                                    <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                                        {labelEstadoReproductivo[animal.estado_reproductivo] ?? animal.estado_reproductivo ?? 'Sin estado rep.'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-white p-6 shadow lg:col-span-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Datos generales
                            </h3>

                            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                                <Info label="Nombre" value={animal.nombre || '-'} />
                                <Info label="Sexo" value={animal.sexo || '-'} />
                                <Info label="Especie" value={animal.especie || '-'} />
                                <Info label="Raza" value={animal.raza || '-'} />
                                <Info label="Color" value={animal.color || '-'} />
                                <Info label="Origen" value={animal.origen || '-'} />
                                <Info label="Fecha ingreso" value={animal.fecha_ingreso || '-'} />
                                <Info label="Edad" value={animal.edad_meses ? `${animal.edad_meses} meses` : '-'} />
                                <Info label="Peso" value={animal.peso_kg ? `${animal.peso_kg} kg` : '-'} />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
                        <KpiCard
                            title="Último parto"
                            value={animal.fecha_parto || '-'}
                            description="Fecha registrada del parto más reciente."
                        />

                        <KpiCard
                            title="Número de partos"
                            value={animal.numero_partos ?? 0}
                            description="Resumen acumulado en la hoja de vida."
                        />

                        <KpiCard
                            title="Días en leche"
                            value={calcularDiasEnLeche(animal.fecha_parto)}
                            description="Desde el último parto hasta hoy."
                        />

                        <KpiCard
                            title="Condición corporal"
                            value={animal.condicion_corporal || '-'}
                            description="Referencia nutricional/productiva."
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <div className="rounded-2xl bg-white p-6 shadow">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Genealogía
                            </h3>

                            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Info
                                    label="Madre"
                                    value={animal.madre ? `${animal.madre.codigo}${animal.madre.nombre ? ` - ${animal.madre.nombre}` : ''}` : '-'}
                                />

                                <Info
                                    label="Padre"
                                    value={animal.padre ? `${animal.padre.codigo}${animal.padre.nombre ? ` - ${animal.padre.nombre}` : ''}` : '-'}
                                />
                            </div>
                        </div>

                        <div className="rounded-2xl bg-white p-6 shadow">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Estado productivo/reproductivo
                            </h3>

                            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Info
                                    label="Estado reproductivo"
                                    value={labelEstadoReproductivo[animal.estado_reproductivo] ?? animal.estado_reproductivo ?? '-'}
                                />
                                <Info
                                    label="Categoría"
                                    value={labelCategoria[animal.categoria] ?? animal.categoria ?? '-'}
                                />
                                <Info
                                    label="Estado general"
                                    value={animal.estado || '-'}
                                />
                                <Info
                                    label="Activo"
                                    value={animal.activo ? 'Sí' : 'No'}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Historial reproductivo reciente
                            </h3>

                            <Link
                                href={route('users.eventos-reproductivos.create')}
                                className="text-sm font-semibold text-green-700 hover:text-green-800"
                            >
                                Registrar evento
                            </Link>
                        </div>

                        <div className="mt-5 overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Fecha</th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Evento</th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Resultado</th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Detalle</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {historial_reproductivo.length > 0 ? (
                                        historial_reproductivo.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-4 py-3 text-sm text-gray-700">
                                                    {item.fecha_evento || '-'}
                                                </td>

                                                <td className="px-4 py-3 text-sm text-gray-700">
                                                    {tipoEventoLabel[item.tipo_evento] ?? item.tipo_evento}
                                                </td>

                                                <td className="px-4 py-3 text-sm text-gray-700">
                                                    {item.resultado || '-'}
                                                </td>

                                                <td className="px-4 py-3 text-sm text-gray-700">
                                                    {item.tipo_evento === 'parto' ? (
                                                        <div>
                                                            <div>Cría: {item.cria_codigo || '-'}</div>
                                                            <div className="text-xs text-gray-500">
                                                                {item.cria_sexo || '-'} · {item.cria_viva ? 'Viva' : 'No viva'} · {item.tipo_parto || '-'}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        item.observaciones || item.observacion_celo || '-'
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="px-4 py-8 text-center text-sm text-gray-500">
                                                No hay historial reproductivo registrado.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <div className="rounded-2xl bg-white p-6 shadow">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Eventos clínicos recientes
                            </h3>

                            <div className="mt-5 space-y-3">
                                {historial_clinico.length > 0 ? (
                                    historial_clinico.map((item) => (
                                        <div key={item.id} className="rounded-xl border p-4">
                                            <div className="flex items-center justify-between gap-4">
                                                <p className="font-semibold text-gray-900">
                                                    {item.tipo_evento}
                                                </p>
                                                <span className="text-xs text-gray-500">
                                                    {item.fecha_inicio}
                                                </span>
                                            </div>

                                            <p className="mt-1 text-sm text-gray-600">
                                                {item.diagnostico || item.tratamiento || 'Sin detalle'}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        No hay eventos clínicos recientes.
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="rounded-2xl bg-white p-6 shadow">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Producción reciente
                            </h3>

                            <div className="mt-5 space-y-3">
                                {producciones_recientes.length > 0 ? (
                                    producciones_recientes.map((item) => (
                                        <div key={item.id} className="rounded-xl border p-4">
                                            <div className="flex items-center justify-between gap-4">
                                                <p className="font-semibold text-gray-900">
                                                    {item.litros_total} litros
                                                </p>
                                                <span className="text-xs text-gray-500">
                                                    {item.fecha}
                                                </span>
                                            </div>

                                            <p className="mt-1 text-sm text-gray-600">
                                                AM: {item.litros_manana ?? 0} · PM: {item.litros_tarde ?? 0}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        No hay producción reciente registrada.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Observaciones
                        </h3>

                        <p className="mt-3 text-gray-700">
                            {animal.notas || 'Sin observaciones'}
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

function Info({ label, value }) {
    return (
        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-xs font-semibold uppercase text-gray-500">
                {label}
            </p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
                {value}
            </p>
        </div>
    );
}

function KpiCard({ title, value, description }) {
    return (
        <div className="rounded-2xl bg-white p-5 shadow">
            <p className="text-sm font-semibold text-gray-500">
                {title}
            </p>
            <p className="mt-2 text-2xl font-bold text-gray-900">
                {value}
            </p>
            <p className="mt-2 text-xs text-gray-500">
                {description}
            </p>
        </div>
    );
}
