import AppLayout from '@/Layouts/AppLayout';
import { Head, router } from '@inertiajs/react';

export default function Index({ filtros, reportes }) {
    const handleFilter = (e) => {
        e.preventDefault();

        const form = new FormData(e.currentTarget);

        router.get(
            window.location.pathname,
            {
                desde: form.get('desde'),
                hasta: form.get('hasta'),
            },
            {
                preserveScroll: true,
                preserveState: false,
                replace: true,
            }
        );
    };

    return (
        <AppLayout title="Reportes y Proyecciones">
            <Head title="Reportes y Proyecciones" />

            <div className="mx-auto max-w-7xl space-y-6">
                <section className="rounded-3xl bg-white p-6 shadow-sm">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Reportes y Proyecciones
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Análisis productivo, reproductivo y económico para tomar decisiones.
                        </p>
                    </div>

                    <form
                        onSubmit={handleFilter}
                        className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-4"
                    >
                        <div>
                            <label className="text-xs font-semibold text-gray-500">
                                Desde
                            </label>
                            <input
                                type="date"
                                name="desde"
                                defaultValue={filtros.desde}
                                className="mt-1 block w-full rounded-xl border-gray-300"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-gray-500">
                                Hasta
                            </label>
                            <input
                                type="date"
                                name="hasta"
                                defaultValue={filtros.hasta}
                                className="mt-1 block w-full rounded-xl border-gray-300"
                            />
                        </div>

                        <div className="flex items-end">
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-green-700 px-4 py-3 text-sm font-bold text-white hover:bg-green-800"
                            >
                                Generar reporte
                            </button>
                        </div>
                    </form>

                    <div className="mt-4 flex flex-wrap gap-2">
                        <a
                            href={route('users.reportes.produccion.export', { desde: filtros.desde, hasta: filtros.hasta })}
                            className="rounded-xl border border-green-700 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                        >
                            Exportar producción
                        </a>

                        <a
                            href={route('users.reportes.reproduccion.export', { desde: filtros.desde, hasta: filtros.hasta })}
                            className="rounded-xl border border-green-700 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                        >
                            Exportar reproductivo
                        </a>

                        <a
                            href={route('users.reportes.inventario.export', { desde: filtros.desde, hasta: filtros.hasta })}
                            className="rounded-xl border border-green-700 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                        >
                            Exportar inventario
                        </a>

                        <a
                            href={route('users.reportes.proyeccion.export', { desde: filtros.desde, hasta: filtros.hasta })}
                            className="rounded-xl border border-green-700 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                        >
                            Exportar proyección
                        </a>

                        <a
                            href={route('users.reportes.praderas.export', { desde: filtros.desde, hasta: filtros.hasta })}
                            className="rounded-xl border border-green-700 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                        >
                            Exportar praderas
                        </a>
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <KpiCard title="Litros del periodo" value={`${reportes.produccion.litrosPeriodo} L`} icon="🥛" />
                    <KpiCard title="Promedio diario" value={`${reportes.produccion.promedioDiario} L`} icon="📈" />
                    <KpiCard title="Costo por litro" value={`$ ${reportes.economia.costoPorLitro}`} icon="💰" />
                    <KpiCard title="Tasa de preñez" value={`${reportes.reproduccion.tasaPrenez}%`} icon="🧬" />

                    <KpiCard title="Servicios periodo" value={reportes.reproduccion.serviciosPeriodo} icon="♻️" />
                    <KpiCard title="Preñeces confirmadas" value={reportes.reproduccion.prenecesPeriodo} icon="✅" />
                    <KpiCard title="Partos periodo" value={reportes.reproduccion.partosPeriodo} icon="🐄" />
                    <KpiCard title="Días leche prom." value={`${reportes.reproduccion.diasEnLechePromedio} días`} icon="📅" />
                </section>

                <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                    <InfoBox title="💰 Reporte económico">
                        <InfoItem title="Compras / entradas inventario" subtitle={`$ ${reportes.economia.costoEntradas}`} />
                        <InfoItem title="Consumo / salidas valorizadas" subtitle={`$ ${reportes.economia.costoSalidas}`} />
                        <InfoItem title="Costo estimado por litro" subtitle={`$ ${reportes.economia.costoPorLitro}`} />
                    </InfoBox>

                    <InfoBox title="🥛 Curva de producción por día">
                        {reportes.produccion.produccionPorDia.length === 0 ? (
                            <Empty />
                        ) : (
                            reportes.produccion.produccionPorDia.map((item) => (
                                <InfoItem
                                    key={item.fecha}
                                    title={item.fecha}
                                    subtitle={`${item.litros} L`}
                                />
                            ))
                        )}
                    </InfoBox>
                </section>

                <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                    <InfoBox title="🐄 Proyección de partos">
                        {reportes.proyecciones.partos.length === 0 ? (
                            <Empty />
                        ) : (
                            reportes.proyecciones.partos.map((item) => (
                                <InfoItem
                                    key={item.id}
                                    title={animalLabel(item.ganado)}
                                    subtitle={formatDate(item.fecha_probable_parto)}
                                />
                            ))
                        )}
                    </InfoBox>

                    <InfoBox title="🛑 Proyección de secados">
                        {reportes.proyecciones.secados.length === 0 ? (
                            <Empty />
                        ) : (
                            reportes.proyecciones.secados.map((item) => (
                                <InfoItem
                                    key={item.id}
                                    title={animalLabel(item.ganado)}
                                    subtitle={formatDate(item.fecha_probable_secado)}
                                />
                            ))
                        )}
                    </InfoBox>

                    <InfoBox title="📅 Próximas palpaciones/revisiones">
                        {reportes.proyecciones.revisiones.length === 0 ? (
                            <Empty />
                        ) : (
                            reportes.proyecciones.revisiones.map((item) => (
                                <InfoItem
                                    key={item.id}
                                    title={animalLabel(item.ganado)}
                                    subtitle={formatDate(item.fecha_proxima_revision)}
                                />
                            ))
                        )}
                    </InfoBox>
                </section>

                <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                    <InfoBox title="⭕ Vacas para revisar">
                        {reportes.alertas.vacasCriticas.length === 0 ? (
                            <Empty />
                        ) : (
                            reportes.alertas.vacasCriticas.map((item) => (
                                <InfoItem
                                    key={item.id}
                                    title={`${item.codigo}${item.nombre ? ` - ${item.nombre}` : ''}`}
                                    subtitle={item.estado_reproductivo || 'Sin estado'}
                                />
                            ))
                        )}
                    </InfoBox>

                    <InfoBox title="⚕️ Retiros de leche activos">
                        {reportes.alertas.retirosActivos.length === 0 ? (
                            <Empty />
                        ) : (
                            reportes.alertas.retirosActivos.map((item) => (
                                <InfoItem
                                    key={item.id}
                                    title={animalLabel(item.ganado)}
                                    subtitle={`Hasta: ${formatDate(item.fecha_fin_retiro)}`}
                                />
                            ))
                        )}
                    </InfoBox>

                    <InfoBox title="📦 Inventario crítico">
                        {reportes.alertas.stockCritico.length === 0 ? (
                            <Empty />
                        ) : (
                            reportes.alertas.stockCritico.map((item) => (
                                <InfoItem
                                    key={item.id}
                                    title={item.nombre}
                                    subtitle={`${item.cantidad_actual}/${item.cantidad_minima} ${item.unidad_medida}`}
                                />
                            ))
                        )}
                    </InfoBox>
                </section>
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

            <h3 className="mt-4 text-sm font-semibold text-gray-500">
                {title}
            </h3>

            <p className="mt-1 text-3xl font-bold text-gray-900">
                {value}
            </p>
        </div>
    );
}

function InfoBox({ title, children }) {
    return (
        <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-gray-900">
                {title}
            </h3>

            <div className="mt-4 space-y-3">
                {children}
            </div>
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

function formatDate(value) {
    if (!value) return '-';

    return String(value).slice(0, 10);
}

function animalLabel(animal) {
    if (!animal) return '-';

    return `${animal.codigo}${animal.nombre ? ` - ${animal.nombre}` : ''}`;
}
