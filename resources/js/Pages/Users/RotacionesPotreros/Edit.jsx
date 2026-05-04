import AppLayout from '@/Layouts/AppLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ rotacion, potreros = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        potrero_id: rotacion.potrero_id ?? '',
        fecha_entrada: rotacion.fecha_entrada ?? '',
        fecha_salida: rotacion.fecha_salida ?? '',
        lote_nombre: rotacion.lote_nombre ?? '',
        cantidad_animales: rotacion.cantidad_animales ?? '',
        observaciones: rotacion.observaciones ?? '',
        activo: rotacion.activo ?? true,
    });

    const potrero = potreros.find((item) => String(item.id) === String(data.potrero_id));

    const submit = (e) => {
        e.preventDefault();
        post(route('users.rotaciones-potreros.update', rotacion.id));
    };

    return (
        <AppLayout
            title="Editar rotación"
            header={(
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">Editar rotación de potrero</h2>

                    <Link
                        href={route('users.rotaciones-potreros.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            )}
        >
            <Head title="Editar rotación" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="potrero_id" value="Potrero" />
                                    <select
                                        id="potrero_id"
                                        value={data.potrero_id}
                                        onChange={(e) => setData('potrero_id', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="">Seleccione</option>
                                        {potreros.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.nombre} · Estado: {item.estado} · Descanso: {item.dias_descanso_actual}/{item.dias_descanso_objetivo}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.potrero_id} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha_entrada" value="Fecha entrada" />
                                    <TextInput
                                        id="fecha_entrada"
                                        type="date"
                                        value={data.fecha_entrada}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_entrada', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_entrada} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha_salida" value="Fecha salida (opcional)" />
                                    <TextInput
                                        id="fecha_salida"
                                        type="date"
                                        value={data.fecha_salida}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_salida', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_salida} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="lote_nombre" value="Lote" />
                                    <TextInput
                                        id="lote_nombre"
                                        value={data.lote_nombre}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('lote_nombre', e.target.value)}
                                    />
                                    <InputError message={errors.lote_nombre} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="cantidad_animales" value="Cantidad de animales" />
                                    <TextInput
                                        id="cantidad_animales"
                                        type="number"
                                        min="0"
                                        value={data.cantidad_animales}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('cantidad_animales', e.target.value)}
                                    />
                                    <InputError message={errors.cantidad_animales} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="activo" value="Registro activo" />
                                    <select
                                        id="activo"
                                        value={data.activo ? '1' : '0'}
                                        onChange={(e) => setData('activo', e.target.value === '1')}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="1">Sí</option>
                                        <option value="0">No</option>
                                    </select>
                                    <InputError message={errors.activo} className="mt-2" />
                                </div>

                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="observaciones" value="Observaciones" />
                                    <textarea
                                        id="observaciones"
                                        value={data.observaciones}
                                        onChange={(e) => setData('observaciones', e.target.value)}
                                        rows="4"
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    />
                                    <InputError message={errors.observaciones} className="mt-2" />
                                </div>
                            </div>

                            {potrero && (
                                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
                                    <p className="font-semibold">Potrero seleccionado: {potrero.nombre}</p>
                                    <p>Estado actual: {potrero.estado}</p>
                                    <p>Descanso actual: {potrero.dias_descanso_actual} días</p>
                                    <p>Estado sugerido: {potrero.estado_sugerido}</p>
                                </div>
                            )}

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.rotaciones-potreros.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Actualizando...' : 'Actualizar rotación'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
