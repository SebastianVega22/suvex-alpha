import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Show({ animal }) {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title={`Animal ${animal.codigo}`} />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6 space-y-6">

                    {/* HEADER */}
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Animal {animal.codigo}
                        </h1>

                        <Link
                            href={route('users.ganado.index')}
                            className="text-sm font-semibold text-green-700 hover:text-green-800"
                        >
                            ← Volver
                        </Link>
                    </div>

                    {/* TARJETA PRINCIPAL */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-6 rounded-2xl shadow">

                        {/* FOTO */}
                        <div className="flex justify-center items-center">
                            {animal.foto_url ? (
                                <img
                                    src={animal.foto_url}
                                    className="w-48 h-48 object-cover rounded-xl border"
                                />
                            ) : (
                                <div className="w-48 h-48 flex items-center justify-center rounded-xl border text-gray-400">
                                    Sin foto
                                </div>
                            )}
                        </div>

                        {/* INFO GENERAL */}
                        <div className="md:col-span-2 space-y-2">
                            <p><b>Nombre:</b> {animal.nombre || '-'}</p>
                            <p><b>Sexo:</b> {animal.sexo}</p>
                            <p><b>Categoría:</b> {animal.categoria}</p>
                            <p><b>Estado:</b> {animal.estado}</p>
                            <p><b>Raza:</b> {animal.raza || '-'}</p>
                            <p><b>Color:</b> {animal.color || '-'}</p>
                            <p><b>Peso:</b> {animal.peso_kg ? `${animal.peso_kg} kg` : '-'}</p>
                            <p><b>Edad:</b> {animal.edad_meses ? `${animal.edad_meses} meses` : '-'}</p>
                        </div>
                    </div>

                    {/* BLOQUE PRODUCTIVO */}
                    <div className="bg-white p-6 rounded-2xl shadow">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                            Información productiva y reproductiva
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <p>
                                <b>Último parto:</b><br />
                                {animal.fecha_parto || '-'}
                            </p>

                            <p>
                                <b>Condición corporal:</b><br />
                                {animal.condicion_corporal || '-'}
                            </p>

                            <p>
                                <b>Estado reproductivo:</b><br />
                                {animal.estado_reproductivo}
                            </p>
                        </div>
                    </div>

                    {/* GENEALOGÍA */}
                    <div className="bg-white p-6 rounded-2xl shadow">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                            Genealogía
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <p>
                                <b>Madre:</b><br />
                                {animal.madre ? animal.madre.codigo : '-'}
                            </p>

                            <p>
                                <b>Padre:</b><br />
                                {animal.padre ? animal.padre.codigo : '-'}
                            </p>
                        </div>
                    </div>

                    {/* NOTAS */}
                    <div className="bg-white p-6 rounded-2xl shadow">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Observaciones
                        </h3>

                        <p className="text-gray-700">
                            {animal.notas || 'Sin observaciones'}
                        </p>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}