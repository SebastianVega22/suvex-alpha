import { Link, usePage } from '@inertiajs/react';

const moduleGroups = [
    {
        title: 'Inicio',
        items: [
            { name: 'Dashboard', routeName: 'dashboard', icon: '🏠' },
            { name: 'Agenda Operativa', routeName: 'users.agenda.index', icon: '🗓️' },
        ],
    },
    {
        title: 'Hato',
        items: [
            { name: 'Gestión de Hato', routeName: 'users.ganado.index', icon: '🐄' },
            { name: 'Movimientos de ganado', routeName: 'users.movimientos-ganado.index', icon: '↔️' },
        ],
    },
    {
        title: 'Producción y nutrición',
        items: [
            { name: 'Producción', routeName: 'users.produccion-leche.index', icon: '🥛' },
            { name: 'Configuración de raciones', routeName: 'users.configuracion-raciones.index', icon: '🧾' },
            { name: 'Raciones calculadas', routeName: 'users.raciones-calculadas.index', icon: '🧮' },
        ],
    },
    {
        title: 'Salud y reproducción',
        items: [
            { name: 'Salud y Clínica', routeName: 'users.historial-clinico.index', icon: '⚕️' },
            { name: 'Reproducción', routeName: 'users.eventos-reproductivos.index', icon: '♻️' },
        ],
    },
    {
        title: 'Inventario',
        items: [
            { name: 'Inventario', routeName: 'users.inventario.index', icon: '📦' },
            { name: 'Movimientos de inventario', routeName: 'users.movimientos-inventario.index', icon: '📋' },
        ],
    },
    {
        title: 'Praderas',
        items: [
            { name: 'Potreros', routeName: 'users.potreros.index', icon: '🌱' },
            { name: 'Rotación de potreros', routeName: 'users.rotaciones-potreros.index', icon: '🔄' },
        ],
    },
    {
        title: 'Análisis',
        items: [
            { name: 'Reportes y Proyecciones', routeName: 'users.reportes.index', icon: '📊' },
        ],
    },
];

export default function Sidebar({ open, setOpen }) {
    const { auth } = usePage().props;
    const roleName = auth.user.role?.name ?? '';

    const operatorAllowed = [
        'Dashboard',
        'Gestión de Hato',
        'Salud y Clínica',
        'Reproducción',
        'Producción',
        'Agenda Operativa',
        'Potreros',
        'Rotación de potreros',
        'Reportes y Proyecciones',
    ];

    const visibleGroups = moduleGroups
        .map((group) => ({
            ...group,
            items:
                roleName === 'Operator'
                    ? group.items.filter((item) => operatorAllowed.includes(item.name))
                    : group.items,
        }))
        .filter((group) => group.items.length > 0);

    const sidebarContent = (
        <aside className="flex h-full w-72 flex-col border-r border-gray-200 bg-white">
            <div className="flex h-24 items-center border-b border-gray-100 px-6">
                <img
                    src="/logo-suvex-horizontal.jpeg"
                    alt="Suvex"
                    className="h-16 w-auto object-contain"
                />
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
                <nav className="space-y-6">
                    {visibleGroups.map((group) => (
                        <div key={group.title}>
                            <p className="mb-2 px-3 text-xs font-bold uppercase tracking-wide text-gray-400">
                                {group.title}
                            </p>

                            <div className="space-y-2">
                                {group.items.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={route(item.routeName)}
                                        onClick={() => setOpen?.(false)}
                                        className="group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                                    >
                                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-base transition group-hover:bg-white">
                                            {item.icon}
                                        </span>

                                        <span>{item.name}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>
            </div>
        </aside>
    );

    return (
        <>
            <div className="hidden lg:block">
                {sidebarContent}
            </div>

            {open && (
                <div className="fixed inset-0 z-40 flex lg:hidden">
                    <div
                        className="fixed inset-0 bg-black/40"
                        onClick={() => setOpen(false)}
                    />

                    <div className="relative z-50">
                        {sidebarContent}
                    </div>
                </div>
            )}
        </>
    );
}
