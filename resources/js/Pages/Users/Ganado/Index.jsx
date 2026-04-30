import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ ganado = [] }) {
    const { auth, flash } = usePage().props;
    const [showImportModal, setShowImportModal] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        archivo: null,
    });

    const importar = (e) => {
        e.preventDefault();

        post(route('users.ganado.import'), {
            forceFormData: true,
            onSuccess: () => {
                reset('archivo');
                setShowImportModal(false);
            },
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Gestión de Hato
                    </h2>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setShowImportModal(true)}
                            className="rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                        >
                            Importar
                        </button>

                        <a
                            href={route('users.ganado.export')}
                            className="rounded-xl border border-green-700 px-4 py-2 text-sm font-semibold text-green-700 hover:bg-green-50"
                        >
                            Exportar Excel
                        </a>

                        <Link
                            href={route('users.ganado.create')}
                            className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                        >
                            Registrar animal
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Gestión de Hato" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-6">
                    {flash?.success && (
                        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {flash.success}
                        </div>
                    )}

                    {errors.archivo && (
                        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {errors.archivo}
                        </div>
                    )}

                    <div className="overflow-hidden rounded-2xl bg-white shadow">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Foto</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Código</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Nombre</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Especie</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Sexo</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Categoría</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Estado</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {ganado.length > 0 ? (
                                        ganado.map((animal) => (
                                            <tr key={animal.id}>
                                                <td className="px-6 py-4">
                                                    {animal.foto_url ? (
                                                        <img
                                                            src={animal.foto_url}
                                                            alt={animal.codigo}
                                                            className="h-12 w-12 rounded-xl border object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-sm font-bold text-gray-500">
                                                            {animal.codigo?.charAt(0)}
                                                        </div>
                                                    )}
                                                </td>

                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                    {animal.codigo}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {animal.nombre || '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {animal.especie}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {animal.sexo}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {animal.categoria || '-'}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                            animal.estado === 'activo'
                                                                ? 'bg-green-100 text-green-700'
                                                                : animal.estado === 'vendido'
                                                                ? 'bg-blue-100 text-blue-700'
                                                                : animal.estado === 'muerto'
                                                                ? 'bg-red-100 text-red-700'
                                                                : 'bg-gray-100 text-gray-700'
                                                        }`}
                                                    >
                                                        {animal.estado}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-3">
                                                        <Link
                                                            href={route('users.ganado.show', animal.id)}
                                                            className="text-sm font-semibold text-blue-700 hover:text-blue-800"
                                                        >
                                                            Ver
                                                        </Link>

                                                        <Link
                                                            href={route('users.ganado.edit', animal.id)}
                                                            className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                        >
                                                            Editar
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="px-6 py-10 text-center text-sm text-gray-500">
                                                No hay animales registrados.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {showImportModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
                    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-5">
                            <h3 className="text-lg font-bold text-gray-900">
                                Importar ganado
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Descarga la plantilla, llena los datos y vuelve a subir el archivo.
                            </p>
                        </div>

                        <div className="mb-5 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
                            Usa la plantilla para mantener el formato correcto. Los animales existentes se actualizarán si coinciden con el código.
                        </div>

                        <form onSubmit={importar} className="space-y-5">
                            <div>
                                <a
                                    href={route('users.ganado.template')}
                                    className="inline-flex rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Descargar plantilla
                                </a>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Archivo Excel o CSV
                                </label>

                                <input
                                    type="file"
                                    accept=".xlsx,.xls,.csv"
                                    onChange={(e) => setData('archivo', e.target.files[0])}
                                    className="mt-2 block w-full rounded-xl border border-gray-300 px-4 py-3 text-sm"
                                />

                                {errors.archivo && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.archivo}
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        reset('archivo');
                                        setShowImportModal(false);
                                    }}
                                    className="rounded-xl border border-gray-300 px-5 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </button>

                                <button
                                    type="submit"
                                    disabled={processing || !data.archivo}
                                    className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                                >
                                    {processing ? 'Importando...' : 'Importar archivo'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}