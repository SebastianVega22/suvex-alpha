import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit({ configuracion }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        nombre: configuracion.nombre ?? '',
        dias_lactancia_min: configuracion.dias_lactancia_min ?? '',
        dias_lactancia_max: configuracion.dias_lactancia_max ?? '',
        litros_min: configuracion.litros_min ?? '',
        litros_max: configuracion.litros_max ?? '',
        condicion_corporal: configuracion.condicion_corporal ?? '',
        kg_concentrado: configuracion.kg_concentrado ?? '',
        kg_forraje: configuracion.kg_forraje ?? '',
        kg_suplemento: configuracion.kg_suplemento ?? '',
        observaciones: configuracion.observaciones ?? '',
        activa: configuracion.activa ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('users.configuracion-raciones.update', configuracion.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Editar configuración de ración
                    </h2>

                    <Link
                        href={route('users.configuracion-raciones.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Editar configuración de ración" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Regla de ración
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Actualiza los parámetros de esta configuración.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="md:col-span-2">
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
                                    <InputLabel htmlFor="dias_lactancia_min" value="Días lactancia mínimo" />
                                    <TextInput
                                        id="dias_lactancia_min"
                                        type="number"
                                        min="0"
                                        value={data.dias_lactancia_min}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('dias_lactancia_min', e.target.value)}
                                    />
                                    <InputError message={errors.dias_lactancia_min} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="dias_lactancia_max" value="Días lactancia máximo" />
                                    <TextInput
                                        id="dias_lactancia_max"
                                        type="number"
                                        min="0"
                                        value={data.dias_lactancia_max}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('dias_lactancia_max', e.target.value)}
                                    />
                                    <InputError message={errors.dias_lactancia_max} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="litros_min" value="Litros mínimo" />
                                    <TextInput
                                        id="litros_min"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.litros_min}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('litros_min', e.target.value)}
                                    />
                                    <InputError message={errors.litros_min} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="litros_max" value="Litros máximo" />
                                    <TextInput
                                        id="litros_max"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.litros_max}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('litros_max', e.target.value)}
                                    />
                                    <InputError message={errors.litros_max} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="condicion_corporal" value="Condición corporal" />
                                    <select
                                        id="condicion_corporal"
                                        value={data.condicion_corporal}
                                        onChange={(e) => setData('condicion_corporal', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="">Seleccione</option>
                                        <option value="baja">Baja</option>
                                        <option value="media">Media</option>
                                        <option value="alta">Alta</option>
                                    </select>
                                    <InputError message={errors.condicion_corporal} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="kg_concentrado" value="Kg concentrado" />
                                    <TextInput
                                        id="kg_concentrado"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.kg_concentrado}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('kg_concentrado', e.target.value)}
                                    />
                                    <InputError message={errors.kg_concentrado} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="kg_forraje" value="Kg forraje" />
                                    <TextInput
                                        id="kg_forraje"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.kg_forraje}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('kg_forraje', e.target.value)}
                                    />
                                    <InputError message={errors.kg_forraje} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="kg_suplemento" value="Kg suplemento" />
                                    <TextInput
                                        id="kg_suplemento"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.kg_suplemento}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('kg_suplemento', e.target.value)}
                                    />
                                    <InputError message={errors.kg_suplemento} className="mt-2" />
                                </div>
                            </div>

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Observaciones
                                </h3>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="md:col-span-2">
                                        <InputLabel htmlFor="observaciones" value="Observaciones" />
                                        <textarea
                                            id="observaciones"
                                            value={data.observaciones}
                                            onChange={(e) => setData('observaciones', e.target.value)}
                                            rows="4"
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                            placeholder="Describe cuándo aplicar esta ración..."
                                        />
                                        <InputError message={errors.observaciones} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="activa" value="Configuración activa" />
                                        <select
                                            id="activa"
                                            value={data.activa ? '1' : '0'}
                                            onChange={(e) => setData('activa', e.target.value === '1')}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        >
                                            <option value="1">Sí</option>
                                            <option value="0">No</option>
                                        </select>
                                        <InputError message={errors.activa} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.configuracion-raciones.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Actualizando...' : 'Actualizar configuración'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}