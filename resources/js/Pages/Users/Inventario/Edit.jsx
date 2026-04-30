import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit({ inventario }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
    _method: 'put',
    nombre: inventario.nombre ?? '',
    tipo: inventario.tipo ?? 'otro',
    unidad_medida: inventario.unidad_medida ?? 'unidad',
    cantidad_actual: inventario.cantidad_actual ?? '',
    cantidad_minima: inventario.cantidad_minima ?? '',
    costo_unitario: inventario.costo_unitario ?? '',
    fecha_vencimiento: inventario.fecha_vencimiento ?? '',
    lote: inventario.lote ?? '',
    proveedor: inventario.proveedor ?? '',
    requiere_retiro: inventario.requiere_retiro ?? false,
    dias_retiro_leche: inventario.dias_retiro_leche ?? '',
    observaciones: inventario.observaciones ?? '',
    activo: inventario.activo ?? true,
});
   const submit = (e) => {
    e.preventDefault();
    post(route('users.inventario.update', inventario.id));
};

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
    Editar producto
</h2>

                    <Link
                        href={route('users.inventario.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Editar producto" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Información del producto
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Registra insumos básicos de la finca: concentrados, medicamentos, pajillas y suplementos.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="nombre" value="Nombre del producto" />
                                    <TextInput
                                        id="nombre"
                                        value={data.nombre}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('nombre', e.target.value)}
                                        placeholder="Ej: Concentrado leche 18%"
                                    />
                                    <InputError message={errors.nombre} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="tipo" value="Tipo" />
                                    <select
                                        id="tipo"
                                        value={data.tipo}
                                        onChange={(e) => setData('tipo', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="concentrado">Concentrado</option>
                                        <option value="forraje">Forraje</option>
                                        <option value="medicamento">Medicamento</option>
                                        <option value="pajilla">Pajilla</option>
                                        <option value="suplemento">Suplemento</option>
                                        <option value="herramienta">Herramienta</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                    <InputError message={errors.tipo} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="unidad_medida" value="Unidad de medida" />
                                    <select
                                        id="unidad_medida"
                                        value={data.unidad_medida}
                                        onChange={(e) => setData('unidad_medida', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="kg">Kg</option>
                                        <option value="bulto">Bulto</option>
                                        <option value="litro">Litro</option>
                                        <option value="ml">Ml</option>
                                        <option value="unidad">Unidad</option>
                                        <option value="dosis">Dosis</option>
                                    </select>
                                    <InputError message={errors.unidad_medida} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="cantidad_actual" value="Cantidad actual" />
                                    <TextInput
                                        id="cantidad_actual"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.cantidad_actual}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('cantidad_actual', e.target.value)}
                                        placeholder="Ej: 20"
                                    />
                                    <InputError message={errors.cantidad_actual} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="cantidad_minima" value="Cantidad mínima" />
                                    <TextInput
                                        id="cantidad_minima"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.cantidad_minima}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('cantidad_minima', e.target.value)}
                                        placeholder="Ej: 5"
                                    />
                                    <InputError message={errors.cantidad_minima} className="mt-2" />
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
                                    <InputLabel htmlFor="fecha_vencimiento" value="Fecha de vencimiento" />
                                    <TextInput
                                        id="fecha_vencimiento"
                                        type="date"
                                        value={data.fecha_vencimiento}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_vencimiento', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_vencimiento} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="lote" value="Lote" />
                                    <TextInput
                                        id="lote"
                                        value={data.lote}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('lote', e.target.value)}
                                        placeholder="Opcional"
                                    />
                                    <InputError message={errors.lote} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="proveedor" value="Proveedor" />
                                    <TextInput
                                        id="proveedor"
                                        value={data.proveedor}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('proveedor', e.target.value)}
                                        placeholder="Opcional"
                                    />
                                    <InputError message={errors.proveedor} className="mt-2" />
                                </div>
                            </div>

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Retiro de leche
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Úsalo principalmente para medicamentos que obligan a descartar leche por algunos días.
                                </p>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <InputLabel htmlFor="requiere_retiro" value="¿Requiere retiro de leche?" />
                                        <select
                                            id="requiere_retiro"
                                            value={data.requiere_retiro ? '1' : '0'}
                                            onChange={(e) => setData('requiere_retiro', e.target.value === '1')}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        >
                                            <option value="0">No</option>
                                            <option value="1">Sí</option>
                                        </select>
                                        <InputError message={errors.requiere_retiro} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="dias_retiro_leche" value="Días de retiro" />
                                        <TextInput
                                            id="dias_retiro_leche"
                                            type="number"
                                            min="0"
                                            value={data.dias_retiro_leche}
                                            className="mt-2 block w-full rounded-xl"
                                            onChange={(e) => setData('dias_retiro_leche', e.target.value)}
                                            placeholder="Ej: 5"
                                            disabled={!data.requiere_retiro}
                                        />
                                        <InputError message={errors.dias_retiro_leche} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Observaciones
                                </h3>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <InputLabel htmlFor="activo" value="Producto activo" />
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
                                            placeholder="Notas del producto..."
                                        />
                                        <InputError message={errors.observaciones} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.inventario.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                 {processing ? 'Actualizando...' : 'Actualizar producto'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}