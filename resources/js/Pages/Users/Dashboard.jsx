import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, router } from '@inertiajs/react';

const modules = [
    { name: 'Agenda Operativa', route: 'users.agenda.index', icon: '🗓️' },
    { name: 'Producción', route: 'users.produccion-leche.index', icon: '🥛' },
    { name: 'Gestión de Hato', route: 'users.ganado.index', icon: '🐄' },
    { name: 'Inventario', route: 'users.inventario.index', icon: '📦' },
    { name: 'Salud y Clínica', route: 'users.historial-clinico.index', icon: '⚕️' },
    { name: 'Reproducción', route: 'users.eventos-reproductivos.index', icon: '♻️' },
    { name: 'Potreros', route: 'users.potreros.index', icon: '🌱' },
    { name: 'Reportes y Proyecciones', route: 'users.reportes.index', icon: '📊' },
];

export default function Dashboard({ dashboard }) {
    const { kpis, proximos, filtros } = dashboard;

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

    const resumenEventos = [
        { label: 'Próximos partos', value: proximos.partos.length, icon: '🐄' },
        { label: 'Próximos secados', value: proximos.secados.length, icon: '🛑' },
        { label: 'Próximas revisiones', value: proximos.revisiones.length, icon: '📅' },
    ];

    return (
        <AppLayout title="Dashboard Operativo">
            <Head title="Dashboard Operativo" />

            <div className="mx-auto max-w-7xl space-y-6">
                <section className="rounded-3xl bg-white p-6 shadow-sm">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Dashboard Operativo
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Vista rápida diaria para operación de finca.
                            </p>
                        </div>

                        <Link
                            href={route('users.agenda.index')}
                            className="rounded-2xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
                        >
                            Ir a Agenda Operativa
                        </Link>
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
                                defaultValue={filtros?.desde}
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
                                defaultValue={filtros?.hasta}
                                className="mt-1 block w-full rounded-xl border-gray-300"
                            />
                        </div>

                        <div className="flex items-end">
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-green-700 px-4 py-3 text-sm font-bold text-white hover:bg-green-800"
                            >
                                Filtrar
                            </button>
                        </div>
                    </form>
                </section>

                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <KpiCard title="Producción del periodo" value={`${kpis.produccionPeriodo} L`} icon="🥛" />
                    <KpiCard title="Animales activos" value={kpis.animalesActivos} icon="🐄" />
                    <KpiCard title="Stock bajo" value={kpis.stockBajo} icon="📦" />
                    <KpiCard title="Retiros activos" value={kpis.retirosActivos} icon="⚕️" />
                </section>

                <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                    <InfoBox title="📅 Próximos eventos resumidos">
                        {resumenEventos.map((item) => (
                            <InfoItem
                                key={item.label}
                                title={`${item.icon} ${item.label}`}
                                subtitle={item.value}
                            />
                        ))}
                    </InfoBox>

                    <InfoBox title="⚡ Accesos rápidos">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {modules.slice(0, 6).map((module) => (
                                <Link
                                    key={module.name}
                                    href={route(module.route)}
                                    className="rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm font-semibold text-gray-800 transition hover:border-green-100 hover:bg-white"
                                >
                                    <span className="mr-2">{module.icon}</span>
                                    {module.name}
                                </Link>
                            ))}
                        </div>
                    </InfoBox>
                </section>

                <section className="rounded-3xl bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-gray-900">Módulos del sistema</h2>

                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                        {modules.map((module) => (
                            <Link
                                key={module.name}
                                href={route(module.route)}
                                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-100 hover:shadow-md"
                            >
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-xl">
                                    {module.icon}
                                </span>

                                <h4 className="mt-3 text-base font-bold text-gray-900">{module.name}</h4>

                                <span className="mt-3 inline-block text-sm font-bold text-green-700">
                                    Ir al módulo →
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </AppLayout>
    );
}

function KpiCard({ title, value, icon }) {
    return (
        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-xl">
                    {icon}
                </span>
            </div>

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
        <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm">
            <span className="font-bold text-gray-800">{title}</span>
            <span className="text-gray-500">{subtitle}</span>
        </div>
    );
}
