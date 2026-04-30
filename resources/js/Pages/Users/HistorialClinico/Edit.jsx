import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit({ historial, ganado = [], medicamentos = [] }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
    _method: 'put',
    ganado_id: historial.ganado_id ?? '',
    inventario_id: historial.inventario_id ?? '',
    tipo_evento: historial.tipo_evento ?? 'revision',
    fecha_inicio: historial.fecha_inicio ?? '',
    fecha_fin: historial.fecha_fin ?? '',
    diagnostico: historial.diagnostico ?? '',
    tratamiento: historial.tratamiento ?? '',
    dosis: historial.dosis ?? '',
    unidad_dosis: historial.unidad_dosis ?? '',
    cantidad_usada: historial.cantidad_usada ?? '',
    responsable: historial.responsable ?? '',
    observaciones: historial.observaciones ?? '',
    activo: historial.activo ?? true,
});

    const medicamentoSeleccionado = medicamentos.find(
        (item) => String(item.id) === String(data.inventario_id)
    );

   const submit = (e) => {
    e.preventDefault();
    post(route('users.historial-clinico.update', historial.id));
};

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Editar evento clínico
                    </h2>

                    <Link
                        href={route('users.historial-clinico.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Nuevo evento clínico" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Información del evento
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Registra enfermedades, tratamientos, vacunas o revisiones del animal.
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
                                        {ganado.map((animal) => (
                                            <option key={animal.id} value={animal.id}>
                                                {animal.codigo} {animal.nombre ? `- ${animal.nombre}` : ''}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.ganado_id} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="tipo_evento" value="Tipo de evento" />
                                    <select
                                        id="tipo_evento"
                                        value={data.tipo_evento}
                                        onChange={(e) => setData('tipo_evento', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="revision">Revisión</option>
                                        <option value="vacuna">Vacuna</option>
                                        <option value="enfermedad">Enfermedad</option>
                                        <option value="tratamiento">Tratamiento</option>
                                        <option value="mastitis">Mastitis</option>
                                        <option value="parto_complicado">Parto complicado</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                    <InputError message={errors.tipo_evento} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha_inicio" value="Fecha inicio" />
                                    <TextInput
                                        id="fecha_inicio"
                                        type="date"
                                        value={data.fecha_inicio}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_inicio', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_inicio} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha_fin" value="Fecha fin" />
                                    <TextInput
                                        id="fecha_fin"
                                        type="date"
                                        value={data.fecha_fin}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_fin', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_fin} className="mt-2" />
                                </div>

                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="diagnostico" value="Diagnóstico" />
                                    <TextInput
                                        id="diagnostico"
                                        value={data.diagnostico}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('diagnostico', e.target.value)}
                                        placeholder="Ej: Mastitis leve"
                                    />
                                    <InputError message={errors.diagnostico} className="mt-2" />
                                </div>

                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="tratamiento" value="Tratamiento" />
                                    <textarea
                                        id="tratamiento"
                                        value={data.tratamiento}
                                        onChange={(e) => setData('tratamiento', e.target.value)}
                                        rows="3"
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        placeholder="Describe el tratamiento aplicado..."
                                    />
                                    <InputError message={errors.tratamiento} className="mt-2" />
                                </div>
                            </div>

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Producto o medicamento usado
                                </h3>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="md:col-span-2">
                                        <InputLabel htmlFor="inventario_id" value="Producto del inventario" />
                                        <select
                                            id="inventario_id"
                                            value={data.inventario_id}
                                            onChange={(e) => setData('inventario_id', e.target.value)}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        >
                                            <option value="">Sin producto</option>
                                            {medicamentos.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.nombre} - Stock: {item.cantidad_actual} {item.unidad_medida}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.inventario_id} className="mt-2" />
                                    </div>

                                    {medicamentoSeleccionado?.requiere_retiro && (
                                        <div className="md:col-span-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                            Este producto requiere retiro de leche por {medicamentoSeleccionado.dias_retiro_leche} días.
                                        </div>
                                    )}

                                    <div>
                                        <InputLabel htmlFor="dosis" value="Dosis aplicada" />
                                        <TextInput
                                            id="dosis"
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={data.dosis}
                                            className="mt-2 block w-full rounded-xl"
                                            onChange={(e) => setData('dosis', e.target.value)}
                                            placeholder="Ej: 10"
                                        />
                                        <InputError message={errors.dosis} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="unidad_dosis" value="Unidad dosis" />
                                        <select
                                            id="unidad_dosis"
                                            value={data.unidad_dosis}
                                            onChange={(e) => setData('unidad_dosis', e.target.value)}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        >
                                            <option value="">Seleccione</option>
                                            <option value="ml">ml</option>
                                            <option value="litro">Litro</option>
                                            <option value="mg">mg</option>
                                            <option value="g">g</option>
                                            <option value="kg">kg</option>
                                            <option value="dosis">Dosis</option>
                                            <option value="unidad">Unidad</option>
                                        </select>
                                        <InputError message={errors.unidad_dosis} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="cantidad_usada" value="Cantidad usada del inventario" />
                                        <TextInput
                                            id="cantidad_usada"
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={data.cantidad_usada}
                                            className="mt-2 block w-full rounded-xl"
                                            onChange={(e) => setData('cantidad_usada', e.target.value)}
                                            placeholder="Ej: 1"
                                        />
                                        <InputError message={errors.cantidad_usada} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="responsable" value="Responsable" />
                                        <TextInput
                                            id="responsable"
                                            value={data.responsable}
                                            className="mt-2 block w-full rounded-xl"
                                            onChange={(e) => setData('responsable', e.target.value)}
                                            placeholder="Ej: Dr. Pérez"
                                        />
                                        <InputError message={errors.responsable} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Observaciones
                                </h3>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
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
                                            placeholder="Notas adicionales..."
                                        />
                                        <InputError message={errors.observaciones} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.historial-clinico.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Actualizando...' : 'Actualizar evento'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}