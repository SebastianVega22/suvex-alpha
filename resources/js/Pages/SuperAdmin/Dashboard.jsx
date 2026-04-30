import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { Building2, CreditCard, UserPlus } from 'lucide-react';

const COLORS = {
    blue: '#2D9CDB',
    teal: '#3FA7A3',
    green: '#8BC34A',
    text: '#1F2933',
    textSoft: '#52606D',
    textMuted: '#7B8794',
    bg: '#F4F6F8',
    white: '#FFFFFF',
    border: '#E5E7EB',
};

const cards = [
    {
        title: 'Gestionar compañías',
        description: 'Consulta, registra y edita las empresas cliente del sistema.',
        href: route('super-admin.companies.index'),
        icon: Building2,
        color: COLORS.blue,
        bg: 'rgba(45, 156, 219, 0.12)',
    },
    {
        title: 'Gestionar usuarios',
        description: 'Administra usuarios y asígnalos a cada compañía según su rol.',
        href: route('super-admin.users.index'),
        icon: UserPlus,
        color: COLORS.teal,
        bg: 'rgba(63, 167, 163, 0.12)',
    },
    {
        title: 'Gestionar suscripciones',
        description: 'Asigna planes y controla vigencias por compañía.',
        href: route('super-admin.subscriptions.index'),
        icon: CreditCard,
        color: COLORS.green,
        bg: 'rgba(139, 195, 74, 0.14)',
    },
];

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center gap-3">
                    <div>
                        <h2
                            className="text-xl font-semibold"
                            style={{ color: COLORS.text }}
                        >
                            Dashboard Super Admin
                        </h2>
                        <p
                            className="text-sm"
                            style={{ color: COLORS.textMuted }}
                        >
                            Panel central de administración
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard Super Admin" />

            <div
                className="min-h-screen py-8"
                style={{
                    backgroundColor: COLORS.bg,
                    backgroundImage:
                        'radial-gradient(circle at top left, rgba(45,156,219,0.08), transparent 28%), radial-gradient(circle at bottom right, rgba(139,195,74,0.08), transparent 24%)',
                }}
            >
                <div className="mx-auto max-w-7xl px-6">
                    <div
                        className="mb-8 rounded-3xl border p-8 shadow-sm"
                        style={{
                            backgroundColor: COLORS.white,
                            borderColor: COLORS.border,
                        }}
                    >
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <p
                                    className="mb-2 inline-flex rounded-full px-4 py-1.5 text-sm font-semibold"
                                    style={{
                                        backgroundColor: 'rgba(63,167,163,0.10)',
                                        color: COLORS.teal,
                                    }}
                                >
                                    Panel administrativo
                                </p>

                                <h1
                                    className="text-3xl font-bold"
                                    style={{ color: COLORS.text }}
                                >
                                    Bienvenido, {auth.user.name}
                                </h1>

                                <p
                                    className="mt-3 max-w-2xl text-base"
                                    style={{ color: COLORS.textSoft }}
                                >
                                    Administra compañías, usuarios y suscripciones
                                    desde un solo lugar, con una vista clara y
                                    ordenada de toda la operación.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                <div
                                    className="rounded-2xl border px-5 py-4"
                                    style={{
                                        backgroundColor: '#F8FAFB',
                                        borderColor: COLORS.border,
                                    }}
                                >
                                    <p
                                        className="text-sm"
                                        style={{ color: COLORS.textMuted }}
                                    >
                                        Módulos activos
                                    </p>
                                    <p
                                        className="mt-1 text-2xl font-bold"
                                        style={{ color: COLORS.blue }}
                                    >
                                        3
                                    </p>
                                </div>

                                <div
                                    className="rounded-2xl border px-5 py-4"
                                    style={{
                                        backgroundColor: '#F8FAFB',
                                        borderColor: COLORS.border,
                                    }}
                                >
                                    <p
                                        className="text-sm"
                                        style={{ color: COLORS.textMuted }}
                                    >
                                        Acceso
                                    </p>
                                    <p
                                        className="mt-1 text-2xl font-bold"
                                        style={{ color: COLORS.teal }}
                                    >
                                        Seguro
                                    </p>
                                </div>

                                <div
                                    className="rounded-2xl border px-5 py-4"
                                    style={{
                                        backgroundColor: '#F8FAFB',
                                        borderColor: COLORS.border,
                                    }}
                                >
                                    <p
                                        className="text-sm"
                                        style={{ color: COLORS.textMuted }}
                                    >
                                        Estado
                                    </p>
                                    <p
                                        className="mt-1 text-2xl font-bold"
                                        style={{ color: COLORS.green }}
                                    >
                                        Activo
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {cards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <Link
                                    key={card.title}
                                    href={card.href}
                                    className="group rounded-3xl border p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                                    style={{
                                        backgroundColor: COLORS.white,
                                        borderColor: COLORS.border,
                                    }}
                                >
                                    <div
                                        className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
                                        style={{
                                            backgroundColor: card.bg,
                                            color: card.color,
                                        }}
                                    >
                                        <Icon className="h-7 w-7" />
                                    </div>

                                    <h3
                                        className="text-2xl font-bold"
                                        style={{ color: COLORS.text }}
                                    >
                                        {card.title}
                                    </h3>

                                    <p
                                        className="mt-3 leading-relaxed"
                                        style={{ color: COLORS.textSoft }}
                                    >
                                        {card.description}
                                    </p>

                                    <span
                                        className="mt-6 inline-flex items-center text-sm font-semibold transition group-hover:gap-3"
                                        style={{ color: card.color }}
                                    >
                                        Ir a la vista <span className="ml-2">→</span>
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}