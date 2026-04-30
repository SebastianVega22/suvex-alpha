import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ companies = [] }) {
    const { auth, flash } = usePage().props;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Compañías
                    </h2>

                    <Link
                        href={route('super-admin.companies.create')}
                        className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                    >
                        Nueva compañía
                    </Link>
                </div>
            }
        >
            <Head title="Compañías" />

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
                                            Logo
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Nombre
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Email
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Teléfono
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Límite usuarios
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                                            Estado
                                        </th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {companies.length > 0 ? (
                                        companies.map((company) => (
                                            <tr key={company.id}>
                                                <td className="px-6 py-4">
                                                    {company.logo_url ? (
                                                        <img
                                                            src={company.logo_url}
                                                            alt={company.name}
                                                            className="h-12 w-12 rounded-xl object-cover border"
                                                        />
                                                    ) : (
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-sm font-bold text-gray-500">
                                                            {company.name?.charAt(0)}
                                                        </div>
                                                    )}
                                                </td>

                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                    {company.name}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {company.email || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {company.phone || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {company.max_users}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                            company.is_active
                                                                ? 'bg-green-100 text-green-700'
                                                                : 'bg-red-100 text-red-700'
                                                        }`}
                                                    >
                                                        {company.is_active ? 'Activa' : 'Inactiva'}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <Link
                                                        href={route('super-admin.companies.edit', company.id)}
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
                                                colSpan="7"
                                                className="px-6 py-10 text-center text-sm text-gray-500"
                                            >
                                                No hay compañías registradas.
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