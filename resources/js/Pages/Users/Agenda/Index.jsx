import AppLayout from '@/Layouts/AppLayout';
import { Head, router } from '@inertiajs/react';

const filtrosDisponibles = [
    { key: 'todos', label: 'Todos' },
    { key: 'reproduccion', label: 'Reproducción' },
    { key: 'salud', label: 'Salud' },
    { key: 'inventario', label: 'Inventario' },
    { key: 'praderas', label: 'Praderas' },
];

export default function Index({ agenda }) {
    const { filtroActual, resumen, reproduccion, salud, inventario, praderas } = agenda;

    const aplicarFiltro = (filtro) => {
        router.get(
            route('users.agenda.index'),
            { filtro },
            {
                preserveScroll: true,
                preserveState: true,
                replace: true,
            }
        );
    };

    const verTodos = filtroActual === 'todos';

    return (
        <AppLayout title="Agenda Operativa">
            <Head title="Agenda Operativa" />

            <div className="mx-auto max-w-7xl space-y-6">
                <section className="rounded-3xl bg-white p-6 shadow-sm">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Agenda Operativa</h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Próximos eventos críticos para ejecución diaria.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {filtrosDisponibles.map((item) => (
                                <button
                                    key={item.key}
                                    type="button"
                                    onClick={() => aplicarFiltro(item.key)}
                                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${filtroActual === item.key
                                        ? 'bg-green-700 text-white'
                                        : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <KpiCard title="Partos próximos" value={resumen.partos} icon="🐄" />
                    <KpiCard title="Secados próximos" value={resumen.secados} icon="🛑" />
                    <KpiCard title="Revisiones" value={resumen.revisiones} icon="📅" />
                    <KpiCard title="Retiros activos" value={resumen.retirosActivos} icon="⚕️" />
                    <KpiCard title="Stock crítico" value={resumen.stockCritico} icon="📦" />
                    <KpiCard title="Potreros listos" value={resumen.potrerosListos} icon="✅" />
                    <KpiCard title="Potreros ocupados" value={resumen.potrerosOcupados} icon="🌱" />
                </section>

                {(verTodos || filtroActual === 'reproduccion') && (
                    <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                        <InfoBox title="🐄 Próximos partos">
                            {reproduccion.partos.length === 0 ? (
                                <Empty />
                            ) : (
                                reproduccion.partos.map((item) => (
                                    <InfoItem
                                        key={item.id}
                                        title={item.animal}
                                        subtitle={`${item.fecha} · ${formatDias(item.diasRestantes)}`}
                                    />
                                ))
                            )}
                        </InfoBox>

                        <InfoBox title="🛑 Próximos secados">
                            {reproduccion.secados.length === 0 ? (
                                <Empty />
                            ) : (
                                reproduccion.secados.map((item) => (
                                    <InfoItem
                                        key={item.id}
                                        title={item.animal}
                                        subtitle={`${item.fecha} · ${formatDias(item.diasRestantes)}`}
                                    />
                                ))
                            )}
                        </InfoBox>

                        <InfoBox title="📅 Próximas revisiones/palpaciones">
                            {reproduccion.revisiones.length === 0 ? (
                                <Empty />
                            ) : (
                                reproduccion.revisiones.map((item) => (
                                    <InfoItem
                                        key={item.id}
                                        title={item.animal}
                                        subtitle={`${item.fecha} · ${formatDias(item.diasRestantes)}`}
                                    />
                                ))
                            )}
                        </InfoBox>
                    </section>
                )}

                {(verTodos || filtroActual === 'salud') && (
                    <section className="grid grid-cols-1 gap-6">
                        <InfoBox title="⚕️ Tratamientos con retiro de leche activo">
                            {salud.retirosActivos.length === 0 ? (
                                <Empty />
                            ) : (
                                salud.retirosActivos.map((item) => (
                                    <InfoItem
                                        key={item.id}
                                        title={item.animal}
                                        subtitle={`${item.fechaFinRetiro} · ${formatDias(item.diasRestantes)} · ${item.evento}`}
                                    />
                                ))
                            )}
                        </InfoBox>
                    </section>
                )}

                {(verTodos || filtroActual === 'inventario') && (
                    <section className="grid grid-cols-1 gap-6">
                        <InfoBox title="📦 Productos en stock crítico">
                            {inventario.stockCritico.length === 0 ? (
                                <Empty />
                            ) : (
                                inventario.stockCritico.map((item) => (
                                    <InfoItem
                                        key={item.id}
                                        title={`${item.nombre} (${item.tipo})`}
                                        subtitle={`${item.stock}/${item.minimo} ${item.unidad}`}
                                    />
                                ))
                            )}
                        </InfoBox>
                    </section>
                )}

                {(verTodos || filtroActual === 'praderas') && (
                    <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                        <InfoBox title="✅ Potreros listos para volver a usar">
                            {praderas.potrerosListos.length === 0 ? (
                                <Empty />
                            ) : (
                                praderas.potrerosListos.map((item) => (
                                    <InfoItem
                                        key={item.id}
                                        title={item.nombre}
                                        subtitle={`${item.diasDescanso}/${item.diasObjetivo} días · ${item.estadoSugerido}`}
                                    />
                                ))
                            )}
                        </InfoBox>

                        <InfoBox title="🌱 Potreros ocupados">
                            {praderas.potrerosOcupados.length === 0 ? (
                                <Empty />
                            ) : (
                                praderas.potrerosOcupados.map((item) => (
                                    <InfoItem
                                        key={item.id}
                                        title={item.nombre}
                                        subtitle={`${item.areaHectareas} ha · Última ocupación: ${item.fechaUltimaOcupacion || '-'}`}
                                    />
                                ))
                            )}
                        </InfoBox>
                    </section>
                )}
            </div>
        </AppLayout>
    );
}

function KpiCard({ title, value, icon }) {
    return (
        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-xl">
                {icon}
            </span>

            <h3 className="mt-4 text-sm font-semibold text-gray-500">{title}</h3>

            <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
        </div>
    );
}

function InfoBox({ title, children }) {
    return (
        <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-gray-900">{title}</h3>

            <div className="mt-4 space-y-3">{children}</div>
        </div>
    );
}

function InfoItem({ title, subtitle }) {
    return (
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm">
            <span className="font-bold text-gray-800">{title}</span>
            <span className="text-right text-gray-500">{subtitle}</span>
        </div>
    );
}

function Empty() {
    return (
        <p className="rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm text-gray-400">
            Sin datos
        </p>
    );
}

function formatDias(value) {
    if (value === null || value === undefined) return '-';
    if (value < 0) return 'Vencido';
    if (value === 0) return 'Hoy';
    if (value === 1) return '1 día';

    return `${value} días`;
}
