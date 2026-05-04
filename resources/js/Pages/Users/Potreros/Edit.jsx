import AppLayout from '@/Layouts/AppLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ potrero }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        nombre: potrero.nombre ?? '',
        area_hectareas: potrero.area_hectareas ?? '',
        estado: potrero.estado ?? 'disponible',
        fecha_ultima_ocupacion: potrero.fecha_ultima_ocupacion ?? '',
        fecha_ultimo_descanso: potrero.fecha_ultimo_descanso ?? '',
        dias_descanso_objetivo: potrero.dias_descanso_objetivo ?? 30,
        observaciones: potrero.observaciones ?? '',
        activo: potrero.activo ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('users.potreros.update', potrero.id));
    };

    return (
        <AppLayout
            title="Editar potrero"
            header={(
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">Editar potrero</h2>

                    <Link
                        href={route('users.potreros.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            )}
        >
            <Head title="Editar potrero" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <InputLabel htmlFor="nombre" value="Nombre" />
                                    <TextInput
                                        id="nombre"
                                        value={data.nombre}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('nombre', e.target.value)}
                                    />
                                    <InputError message={errors.nombre} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="area_hectareas" value="Área (hectáreas)" />
                                    <TextInput
                                        id="area_hectareas"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.area_hectareas}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('area_hectareas', e.target.value)}
                                    />
                                    <InputError message={errors.area_hectareas} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="estado" value="Estado" />
                                    <select
                                        id="estado"
                                        value={data.estado}
                                        onChange={(e) => setData('estado', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="disponible">Disponible</option>
                                        <option value="ocupado">Ocupado</option>
                                        <option value="descanso">Descanso</option>
                                        <option value="mantenimiento">Mantenimiento</option>
                                    </select>
                                    <InputError message={errors.estado} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="dias_descanso_objetivo" value="Días descanso objetivo" />
                                    <TextInput
                                        id="dias_descanso_objetivo"
                                        type="number"
                                        min="0"
                                        value={data.dias_descanso_objetivo}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('dias_descanso_objetivo', e.target.value)}
                                    />
                                    <InputError message={errors.dias_descanso_objetivo} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha_ultima_ocupacion" value="Fecha última ocupación" />
                                    <TextInput
                                        id="fecha_ultima_ocupacion"
                                        type="date"
                                        value={data.fecha_ultima_ocupacion}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_ultima_ocupacion', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_ultima_ocupacion} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha_ultimo_descanso" value="Fecha último descanso" />
                                    <TextInput
                                        id="fecha_ultimo_descanso"
                                        type="date"
                                        value={data.fecha_ultimo_descanso}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_ultimo_descanso', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_ultimo_descanso} className="mt-2" />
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

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.potreros.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Actualizando...' : 'Actualizar potrero'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
