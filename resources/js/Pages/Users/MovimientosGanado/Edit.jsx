import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit({ movimiento, ganado = [] }) {
    const { auth } = usePage().props;

    const today = new Date().toISOString().slice(0, 10);

    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        ganado_id: movimiento.ganado_id ?? '',
        tipo_movimiento: movimiento.tipo_movimiento ?? 'venta',
        fecha_movimiento: movimiento.fecha_movimiento ?? today,
        motivo: movimiento.motivo ?? '',
        valor: movimiento.valor ?? '',
        destino_origen: movimiento.destino_origen ?? '',
        responsable: movimiento.responsable ?? '',
        observaciones: movimiento.observaciones ?? '',
        activo: movimiento.activo ?? true,
    });

    const animal = ganado.find((item) => String(item.id) === String(data.ganado_id));

    const submit = (e) => {
        e.preventDefault();
        post(route('users.movimientos-ganado.update', movimiento.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Editar movimiento de ganado
                    </h2>

                    <Link
                        href={route('users.movimientos-ganado.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Editar movimiento de ganado" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Información del movimiento
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Actualiza compras, ventas, traslados, muertes o descartes del hato.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="ganado_id" value="Animal" />
                                    <select
                                        id="ganado_id"
                                        value={data.ganado_id}
                                        onChange={(e) => setData('ganado_id', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="">Seleccione</option>
                                        {ganado.map((animal) => (
                                            <option key={animal.id} value={animal.id}>
                                                {animal.codigo} {animal.nombre ? `- ${animal.nombre}` : ''} · {animal.estado} · {animal.activo ? 'Activo' : 'Inactivo'}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.ganado_id} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="tipo_movimiento" value="Tipo de movimiento" />
                                    <select
                                        id="tipo_movimiento"
                                        value={data.tipo_movimiento}
                                        onChange={(e) => setData('tipo_movimiento', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="compra">Compra</option>
                                        <option value="venta">Venta</option>
                                        <option value="traslado">Traslado</option>
                                        <option value="muerte">Muerte</option>
                                        <option value="descarte">Descarte</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                    <InputError message={errors.tipo_movimiento} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha_movimiento" value="Fecha" />
                                    <TextInput
                                        id="fecha_movimiento"
                                        type="date"
                                        value={data.fecha_movimiento}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_movimiento', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_movimiento} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="valor" value="Valor" />
                                    <TextInput
                                        id="valor"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.valor}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('valor', e.target.value)}
                                        placeholder="Ej: 2500000"
                                    />
                                    <InputError message={errors.valor} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="destino_origen" value="Destino / Origen" />
                                    <TextInput
                                        id="destino_origen"
                                        value={data.destino_origen}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('destino_origen', e.target.value)}
                                        placeholder="Ej: Finca vecina / Comprador / Vendedor"
                                    />
                                    <InputError message={errors.destino_origen} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="motivo" value="Motivo" />
                                    <TextInput
                                        id="motivo"
                                        value={data.motivo}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('motivo', e.target.value)}
                                        placeholder="Ej: Venta por descarte productivo"
                                    />
                                    <InputError message={errors.motivo} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="responsable" value="Responsable" />
                                    <TextInput
                                        id="responsable"
                                        value={data.responsable}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('responsable', e.target.value)}
                                        placeholder="Ej: Administrador"
                                    />
                                    <InputError message={errors.responsable} className="mt-2" />
                                </div>
                            </div>

                            {animal && (
                                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                                    <h4 className="text-sm font-semibold text-blue-800">
                                        Animal seleccionado
                                    </h4>

                                    <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-4">
                                        <div>
                                            <p className="text-xs text-gray-500">Código</p>
                                            <p className="font-semibold text-gray-800">{animal.codigo}</p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">Categoría</p>
                                            <p className="font-semibold text-gray-800">{animal.categoria || '-'}</p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">Estado</p>
                                            <p className="font-semibold text-gray-800">{animal.estado}</p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">Activo</p>
                                            <p className="font-semibold text-gray-800">
                                                {animal.activo ? 'Sí' : 'No'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Observaciones
                                </h3>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <InputLabel htmlFor="activo" value="Movimiento activo" />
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
                                            placeholder="Notas adicionales del movimiento..."
                                        />
                                        <InputError message={errors.observaciones} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.movimientos-ganado.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Actualizando...' : 'Actualizar movimiento'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}