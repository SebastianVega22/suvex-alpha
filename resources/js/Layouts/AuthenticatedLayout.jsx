import { Link } from '@inertiajs/react';

const COLORS = {
    blue: '#2D9CDB',
    teal: '#3FA7A3',
    green: '#8BC34A',
    text: '#1F2933',
    textSoft: '#52606D',
    border: '#E5E7EB',
    bg: '#F4F6F8',
};

export default function AuthenticatedLayout({ user, header, children }) {
    return (
        <div className="min-h-screen" style={{ backgroundColor: COLORS.bg }}>
            <nav className="border-b bg-white" style={{ borderColor: COLORS.border }}>
                <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6">
                    <div className="flex items-center">
                        <img
                            src="/logo-suvex-horizontal.jpeg"
                            alt="Suvex"
                            className="h-16 md:h-20 lg:h-24 w-auto object-contain"
                        />
                    </div>

                    <div className="flex items-center gap-4">
    <Link
        href={route('dashboard')}
        className="rounded-xl px-4 py-2 text-sm font-semibold transition hover:opacity-90"
        style={{
            backgroundColor: COLORS.green,
            color: 'white',
        }}
    >
        Inicio
    </Link>

    <span
        className="text-sm font-medium"
        style={{ color: COLORS.textSoft }}
    >
        {user?.name}
    </span>

    <Link
        href={route('logout')}
        method="post"
        as="button"
        className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        style={{ backgroundColor: COLORS.teal }}
    >
        Salir
    </Link>
</div>
                </div>
            </nav>

            {header && (
                <header className="bg-white shadow-sm">
                    <div className="mx-auto max-w-7xl px-6 py-5">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}