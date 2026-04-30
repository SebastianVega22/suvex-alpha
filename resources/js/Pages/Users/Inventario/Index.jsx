import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ inventarios = [] }) {
    const { auth, flash } = usePage().props;
    const [showImportModal, setShowImportModal] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        archivo: null,
    });

    const importar = (e) => {
        e.preventDefault();

        post(route('users.inventario.import'), {
            forceFormData: true,
            onSuccess: () => {
                reset('archivo');
                setShowImportModal(false);
            },
        });
    };

    const tipoLabel = {
        concentrado: 'Concentrado',
        forraje: 'Forraje',
        medicamento: 'Medicamento',
        pajilla: 'Pajilla',
        suplemento: 'Suplemento',
        herramienta: 'Herramienta',
        otro: 'Otro',
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Inventario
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
                            href={route('users.inventario.export')}
                            className="rounded-xl border border-green-700 px-4 py-2 text-sm font-semibold text-green-700 hover:bg-green-50"
                        >
                            Exportar Excel
                        </a>

                        <Link
                            href={route('users.inventario.create')}
                            className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                        >
                            Nuevo producto
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Inventario" />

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
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Producto</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Tipo</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Cantidad</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Mínimo</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Costo unitario</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Vencimiento</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">Estado</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {inventarios.length > 0 ? (
                                        inventarios.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-6 py-4">
                                                    <div className="text-sm font-semibold text-gray-900">
                                                        {item.nombre}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {item.proveedor || 'Sin proveedor'}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {tipoLabel[item.tipo] ?? item.tipo}
                                                </td>

                                                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                                    {item.cantidad_actual} {item.unidad_medida}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.cantidad_minima} {item.unidad_medida}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.costo_unitario ? `$${item.costo_unitario}` : '-'}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {item.fecha_vencimiento || '-'}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {item.stock_bajo ? (
                                                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                                                            Stock bajo
                                                        </span>
                                                    ) : (
                                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                                            Disponible
                                                        </span>
                                                    )}
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <Link
                                                        href={route('users.inventario.edit', item.id)}
                                                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                    >
                                                        Editar
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="px-6 py-10 text-center text-sm text-gray-500">
                                                No hay productos registrados.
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
                                Importar inventario
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Descarga la plantilla, llena los datos y vuelve a subir el archivo.
                            </p>
                        </div>

                        <div className="mb-5 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
    Usa la plantilla para mantener el formato correcto. Los registros existentes se actualizarán si coinciden con el código o identificador.
</div>

                        <form onSubmit={importar} className="space-y-5">
                            <div>
                                <a
                                    href={route('users.inventario.template')}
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