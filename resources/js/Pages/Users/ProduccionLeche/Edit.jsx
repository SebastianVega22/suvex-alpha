import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit({ produccion, ganado = [] }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        ganado_id: produccion.ganado_id ?? '',
        fecha: produccion.fecha ?? '',
        litros_am: produccion.litros_am ?? '',
        litros_pm: produccion.litros_pm ?? '',
        observaciones: produccion.observaciones ?? '',
        activo: produccion.activo ?? true,
    });

    const selectedAnimal = ganado.find(
        (item) => String(item.id) === String(data.ganado_id)
    );

    const litrosAm = parseFloat(data.litros_am || 0);
    const litrosPm = parseFloat(data.litros_pm || 0);
    const litrosTotal = (litrosAm + litrosPm).toFixed(2);

    const submit = (e) => {
        e.preventDefault();
        post(route('users.produccion-leche.update', produccion.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Editar producción
                    </h2>

                    <Link
                        href={route('users.produccion-leche.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Editar producción" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Datos del registro
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Actualiza la producción de leche del día.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <InputLabel htmlFor="ganado_id" value="Animal" />
                                    <select
                                        id="ganado_id"
                                        value={data.ganado_id}
                                        onChange={(e) => setData('ganado_id', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="">Seleccione</option>
                                        {ganado.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.codigo} {item.nombre ? `- ${item.nombre}` : ''} {item.categoria ? `(${item.categoria})` : ''}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.ganado_id} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha" value="Fecha" />
                                    <TextInput
                                        id="fecha"
                                        type="date"
                                        value={data.fecha}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha', e.target.value)}
                                    />
                                    <InputError message={errors.fecha} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="litros_am" value="Litros AM" />
                                    <TextInput
                                        id="litros_am"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.litros_am}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('litros_am', e.target.value)}
                                        placeholder="Ej: 8.50"
                                    />
                                    <InputError message={errors.litros_am} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="litros_pm" value="Litros PM" />
                                    <TextInput
                                        id="litros_pm"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.litros_pm}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('litros_pm', e.target.value)}
                                        placeholder="Ej: 7.20"
                                    />
                                    <InputError message={errors.litros_pm} className="mt-2" />
                                </div>
                            </div>

                            <div className="rounded-2xl border border-green-100 bg-green-50 p-4">
                                <h4 className="text-sm font-semibold text-green-800">
                                    Resumen automático
                                </h4>

                                <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-4">
                                    <div>
                                        <p className="text-xs text-gray-500">Animal seleccionado</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedAnimal
                                                ? `${selectedAnimal.codigo}${selectedAnimal.nombre ? ` - ${selectedAnimal.nombre}` : ''}`
                                                : '-'}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">Estado reproductivo</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedAnimal?.estado_reproductivo || '-'}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">Fecha de parto</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedAnimal?.fecha_parto || '-'}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">Litros totales</p>
                                        <p className="font-semibold text-gray-800">
                                            {litrosTotal}
                                        </p>
                                    </div>
                                </div>

                                {(produccion.dias_en_leche || produccion.etapa_lactancia) && (
                                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <p className="text-xs text-gray-500">Días en leche actuales</p>
                                            <p className="font-semibold text-gray-800">
                                                {produccion.dias_en_leche ?? '-'}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">Etapa actual</p>
                                            <p className="font-semibold text-gray-800">
                                                {produccion.etapa_lactancia ?? '-'}
                                            </p>
                                        </div>
                                    </div>
                                )}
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
                                            placeholder="Anota cualquier novedad del ordeño..."
                                        />
                                        <InputError message={errors.observaciones} className="mt-2" />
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
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.produccion-leche.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Actualizando...' : 'Actualizar producción'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}