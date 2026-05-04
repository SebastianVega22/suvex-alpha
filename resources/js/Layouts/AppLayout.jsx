import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Sidebar from '@/Components/Sidebar';

export default function AppLayout({ title = 'Dashboard Usuarios', header = null, children }) {
    const { auth } = usePage().props;
    const [openDropdown, setOpenDropdown] = useState(false);
    const [openSidebar, setOpenSidebar] = useState(false);

    const roleName = auth.user.role?.name ?? 'Usuario';

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="flex">
                <Sidebar open={openSidebar} setOpen={setOpenSidebar} />

                <div className="min-h-screen flex-1">
                    <nav className="sticky top-0 z-30 border-b border-gray-200 bg-white">
                        <div className="flex h-20 items-center justify-between px-4 sm:px-6">
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setOpenSidebar(true)}
                                    className="rounded-lg border border-gray-200 px-3 py-2 text-gray-700 lg:hidden"
                                >
                                    ☰
                                </button>

                                <div>
                                    <h1 className="text-lg font-bold text-gray-900 sm:text-xl">
                                        {title}
                                    </h1>
                                    <p className="hidden text-sm text-gray-500 sm:block">
                                        Panel de trabajo Suvex
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Link
                                    href={route('dashboard')}
                                    className="hidden rounded-xl bg-lime-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-lime-600 sm:inline-flex"
                                >
                                    Inicio
                                </Link>

                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setOpenDropdown(!openDropdown)}
                                        className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-3 py-2 transition hover:bg-gray-50"
                                    >
                                        <img
                                            src="/logo-suvex-stacked.png"
                                            alt="Usuario"
                                            className="h-10 w-10 rounded-full border border-gray-200 object-cover"
                                        />

                                        <div className="hidden text-left md:block">
                                            <p className="text-xs font-semibold uppercase text-teal-600">
                                                {roleName}
                                            </p>
                                            <p className="text-sm font-bold text-gray-800">
                                                {auth.user.name}
                                            </p>
                                        </div>

                                       <svg
    className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${
        openDropdown ? 'rotate-180' : ''
    }`}
    viewBox="0 0 20 20"
    fill="currentColor"
>
    <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
    />
</svg>
                                    </button>

                                    {openDropdown && (
    <div className="absolute right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
        <Link
            href="#"
            className="flex items-center gap-3 px-5 py-4 transition hover:bg-gray-50"
        >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700">
                ⚙
            </span>

            <span>
                <span className="block text-sm font-bold text-gray-800">
                    Configuración empresa
                </span>
                <span className="block text-xs text-gray-500">
                    Gestiona datos y preferencias
                </span>
            </span>
        </Link>

        <Link
            href={route('logout')}
            method="post"
            as="button"
            className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-red-50"
        >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                ↪
            </span>

            <span>
                <span className="block text-sm font-bold text-red-600">
                    Salir
                </span>
                <span className="block text-xs text-gray-500">
                    Cerrar sesión en la aplicación
                </span>
            </span>
        </Link>
    </div>
)}
                                </div>
                            </div>
                        </div>
                    </nav>

                    <main className="p-4 sm:p-6">
                        {header && (
                            <section className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
                                {header}
                            </section>
                        )}

                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
