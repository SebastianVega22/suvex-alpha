import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function CreateEntrada({ inventarios = [] }) {
    const { auth } = usePage().props;

    const today = new Date().toISOString().slice(0, 10);

    const { data, setData, post, processing, errors } = useForm({
        inventario_id: '',
        fecha_movimiento: today,
        cantidad: '',
        costo_unitario: '',
        responsable: '',
        descripcion: '',
    });

    const producto = inventarios.find(
        (item) => String(item.id) === String(data.inventario_id)
    );

    const costo = parseFloat(data.costo_unitario || producto?.costo_unitario || 0);
    const cantidad = parseFloat(data.cantidad || 0);
    const costoTotal = cantidad * costo;

    const submit = (e) => {
        e.preventDefault();
        post(route('users.movimientos-inventario.entrada.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Registrar entrada de stock
                    </h2>

                    <Link
                        href={route('users.movimientos-inventario.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Registrar entrada de stock" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Entrada de inventario
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Usa esta opción cuando ya existe el producto y quieres aumentar su stock.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="inventario_id" value="Producto" />
                                    <select
                                        id="inventario_id"
                                        value={data.inventario_id}
                                        onChange={(e) => {
                                            const selected = inventarios.find(
                                                (item) => String(item.id) === String(e.target.value)
                                            );

                                            setData((current) => ({
                                                ...current,
                                                inventario_id: e.target.value,
                                                costo_unitario: selected?.costo_unitario ?? '',
                                            }));
                                        }}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="">Seleccione</option>
                                        {inventarios.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.nombre} · Stock actual: {item.cantidad_actual} {item.unidad_medida}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.inventario_id} className="mt-2" />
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
                                    <InputLabel htmlFor="cantidad" value="Cantidad que ingresa" />
                                    <TextInput
                                        id="cantidad"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.cantidad}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('cantidad', e.target.value)}
                                        placeholder="Ej: 10"
                                    />
                                    <InputError message={errors.cantidad} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="costo_unitario" value="Costo unitario" />
                                    <TextInput
                                        id="costo_unitario"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.costo_unitario}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('costo_unitario', e.target.value)}
                                        placeholder="Ej: 85000"
                                    />
                                    <InputError message={errors.costo_unitario} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="responsable" value="Responsable" />
                                    <TextInput
                                        id="responsable"
                                        value={data.responsable}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('responsable', e.target.value)}
                                        placeholder="Ej: Admin finca"
                                    />
                                    <InputError message={errors.responsable} className="mt-2" />
                                </div>
                            </div>

                            <div className="rounded-2xl border border-green-100 bg-green-50 p-4">
                                <h4 className="text-sm font-semibold text-green-800">
                                    Resumen
                                </h4>

                                <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
                                    <div>
                                        <p className="text-xs text-gray-500">Stock actual</p>
                                        <p className="font-semibold text-gray-800">
                                            {producto ? `${producto.cantidad_actual} ${producto.unidad_medida}` : '-'}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">Nuevo stock estimado</p>
                                        <p className="font-semibold text-gray-800">
                                            {producto
                                                ? `${(parseFloat(producto.cantidad_actual || 0) + cantidad).toFixed(2)} ${producto.unidad_medida}`
                                                : '-'}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">Costo total</p>
                                        <p className="font-semibold text-gray-800">
                                            ${costoTotal.toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t pt-8">
                                <InputLabel htmlFor="descripcion" value="Descripción" />
                                <textarea
                                    id="descripcion"
                                    value={data.descripcion}
                                    onChange={(e) => setData('descripcion', e.target.value)}
                                    rows="4"
                                    className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    placeholder="Ej: Compra mensual de concentrado..."
                                />
                                <InputError message={errors.descripcion} className="mt-2" />
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.movimientos-inventario.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Guardando...' : 'Guardar entrada'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}