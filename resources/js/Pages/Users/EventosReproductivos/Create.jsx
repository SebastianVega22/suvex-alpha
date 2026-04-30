import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Create({ ganado = [], pajillas = [] }) {
    const { auth } = usePage().props;

    const today = new Date().toISOString().slice(0, 10);

    const { data, setData, post, processing, errors } = useForm({
        ganado_id: '',
        inventario_id: '',
        tipo_evento: 'celo',
        fecha_evento: today,
        metodo: '',
        toro_nombre: '',
        observacion_celo: '',
        resultado: 'pendiente',
        cantidad_pajillas_usadas: '',
        responsable: '',
        observaciones: '',
        activo: true,
    });

    const pajillaSeleccionada = pajillas.find(
        (item) => String(item.id) === String(data.inventario_id)
    );

    const esServicio = ['inseminacion', 'monta'].includes(data.tipo_evento);
    const usaPajilla = data.tipo_evento === 'inseminacion';

    const calcularFechas = () => {
        if (!esServicio || !data.fecha_evento) {
            return {
                revision: '-',
                parto: '-',
                secado: '-',
            };
        }

        const base = new Date(`${data.fecha_evento}T00:00:00`);

        const revision = new Date(base);
        revision.setDate(revision.getDate() + 45);

        const parto = new Date(base);
        parto.setDate(parto.getDate() + 283);

        const secado = new Date(parto);
        secado.setDate(secado.getDate() - 60);

        const format = (date) => date.toISOString().slice(0, 10);

        return {
            revision: format(revision),
            parto: format(parto),
            secado: format(secado),
        };
    };

    const fechas = calcularFechas();

    const submit = (e) => {
        e.preventDefault();
        post(route('users.eventos-reproductivos.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Nuevo evento reproductivo
                    </h2>

                    <Link
                        href={route('users.eventos-reproductivos.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Nuevo evento reproductivo" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Información del evento
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Registra celos, inseminaciones, montas, palpaciones, partos o secados.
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
                                                {animal.codigo} {animal.nombre ? `- ${animal.nombre}` : ''} ({animal.estado_reproductivo || 'sin estado'})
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
                                        onChange={(e) => {
                                            const value = e.target.value;

                                            setData((current) => ({
                                                ...current,
                                                tipo_evento: value,
                                                metodo: value === 'inseminacion' ? 'ia' : value === 'monta' ? 'monta' : '',
                                                inventario_id: value === 'inseminacion' ? current.inventario_id : '',
                                                cantidad_pajillas_usadas: value === 'inseminacion' ? current.cantidad_pajillas_usadas : '',
                                            }));
                                        }}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="celo">Celo</option>
                                        <option value="inseminacion">Inseminación</option>
                                        <option value="monta">Monta</option>
                                        <option value="palpacion">Palpación</option>
                                        <option value="diagnostico_prenez">Diagnóstico de preñez</option>
                                        <option value="aborto">Aborto</option>
                                        <option value="parto">Parto</option>
                                        <option value="secado">Secado</option>
                                    </select>
                                    <InputError message={errors.tipo_evento} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha_evento" value="Fecha del evento" />
                                    <TextInput
                                        id="fecha_evento"
                                        type="date"
                                        value={data.fecha_evento}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_evento', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_evento} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="resultado" value="Resultado" />
                                    <select
                                        id="resultado"
                                        value={data.resultado}
                                        onChange={(e) => setData('resultado', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="pendiente">Pendiente</option>
                                        <option value="prenada">Preñada</option>
                                        <option value="vacia">Vacía</option>
                                    </select>
                                    <InputError message={errors.resultado} className="mt-2" />
                                </div>

                                {esServicio && (
                                    <div>
                                        <InputLabel htmlFor="metodo" value="Método" />
                                        <select
                                            id="metodo"
                                            value={data.metodo}
                                            onChange={(e) => setData('metodo', e.target.value)}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        >
                                            <option value="">Seleccione</option>
                                            <option value="ia">Inseminación artificial</option>
                                            <option value="monta">Monta natural</option>
                                        </select>
                                        <InputError message={errors.metodo} className="mt-2" />
                                    </div>
                                )}

                                {data.tipo_evento === 'monta' && (
                                    <div>
                                        <InputLabel htmlFor="toro_nombre" value="Toro utilizado" />
                                        <TextInput
                                            id="toro_nombre"
                                            value={data.toro_nombre}
                                            className="mt-2 block w-full rounded-xl"
                                            onChange={(e) => setData('toro_nombre', e.target.value)}
                                            placeholder="Ej: Toro Bravo"
                                        />
                                        <InputError message={errors.toro_nombre} className="mt-2" />
                                    </div>
                                )}

                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="observacion_celo" value="Observación del celo o evento" />
                                    <textarea
                                        id="observacion_celo"
                                        value={data.observacion_celo}
                                        onChange={(e) => setData('observacion_celo', e.target.value)}
                                        rows="3"
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        placeholder="Ej: Celo observado en la mañana, buena aceptación..."
                                    />
                                    <InputError message={errors.observacion_celo} className="mt-2" />
                                </div>
                            </div>

                            {usaPajilla && (
                                <div className="border-t pt-8">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Pajilla usada
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Selecciona la pajilla del inventario para descontarla automáticamente.
                                    </p>

                                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div>
                                            <InputLabel htmlFor="inventario_id" value="Pajilla" />
                                            <select
                                                id="inventario_id"
                                                value={data.inventario_id}
                                                onChange={(e) => setData('inventario_id', e.target.value)}
                                                className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                            >
                                                <option value="">Seleccione</option>
                                                {pajillas.map((item) => (
                                                    <option key={item.id} value={item.id}>
                                                        {item.nombre} · Stock: {item.cantidad_actual} {item.unidad_medida}
                                                    </option>
                                                ))}
                                            </select>
                                            <InputError message={errors.inventario_id} className="mt-2" />
                                        </div>

                                        <div>
                                            <InputLabel htmlFor="cantidad_pajillas_usadas" value="Cantidad usada" />
                                            <TextInput
                                                id="cantidad_pajillas_usadas"
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={data.cantidad_pajillas_usadas}
                                                className="mt-2 block w-full rounded-xl"
                                                onChange={(e) => setData('cantidad_pajillas_usadas', e.target.value)}
                                                placeholder="Ej: 1"
                                            />
                                            <InputError message={errors.cantidad_pajillas_usadas} className="mt-2" />
                                        </div>

                                        {pajillaSeleccionada && (
                                            <div className="md:col-span-2 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
                                                Stock actual: {pajillaSeleccionada.cantidad_actual} {pajillaSeleccionada.unidad_medida}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {esServicio && (
                                <div className="rounded-2xl border border-green-100 bg-green-50 p-4">
                                    <h4 className="text-sm font-semibold text-green-800">
                                        Fechas automáticas estimadas
                                    </h4>

                                    <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
                                        <div>
                                            <p className="text-xs text-gray-500">Próxima revisión</p>
                                            <p className="font-semibold text-gray-800">{fechas.revision}</p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">Parto probable</p>
                                            <p className="font-semibold text-gray-800">{fechas.parto}</p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">Secado probable</p>
                                            <p className="font-semibold text-gray-800">{fechas.secado}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Responsable y observaciones
                                </h3>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <InputLabel htmlFor="responsable" value="Responsable" />
                                        <TextInput
                                            id="responsable"
                                            value={data.responsable}
                                            className="mt-2 block w-full rounded-xl"
                                            onChange={(e) => setData('responsable', e.target.value)}
                                            placeholder="Ej: Inseminador / veterinario"
                                        />
                                        <InputError message={errors.responsable} className="mt-2" />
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
                                            placeholder="Notas adicionales..."
                                        />
                                        <InputError message={errors.observaciones} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.eventos-reproductivos.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Guardando...' : 'Guardar evento'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}