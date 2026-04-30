import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit({ animal, madres = [], padres = [] }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        codigo: animal.codigo ?? '',
        nombre: animal.nombre ?? '',
        especie: animal.especie ?? 'bovino',
        raza: animal.raza ?? '',
        color: animal.color ?? '',
        sexo: animal.sexo ?? '',
        edad_meses: animal.edad_meses ?? '',
        peso_kg: animal.peso_kg ?? '',
        fecha_parto: animal.fecha_parto ?? '',
        condicion_corporal: animal.condicion_corporal ?? '',
        estado_reproductivo: animal.estado_reproductivo ?? 'vacia',
        origen: animal.origen ?? 'nacimiento',
        fecha_ingreso: animal.fecha_ingreso ?? '',
        categoria: animal.categoria ?? '',
        estado: animal.estado ?? 'activo',
        madre_id: animal.madre_id ?? '',
        padre_id: animal.padre_id ?? '',
        foto: null,
        notas: animal.notas ?? '',
        activo: animal.activo ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('users.ganado.update', animal.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Editar animal
                    </h2>

                    <Link
                        href={route('users.ganado.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Editar animal" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Información principal
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Actualiza los datos básicos del animal.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <InputLabel htmlFor="codigo" value="Código" />
                                    <TextInput
                                        id="codigo"
                                        value={data.codigo}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('codigo', e.target.value)}
                                        placeholder="Ej: VAC-001"
                                    />
                                    <InputError message={errors.codigo} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="nombre" value="Nombre" />
                                    <TextInput
                                        id="nombre"
                                        value={data.nombre}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('nombre', e.target.value)}
                                        placeholder="Opcional"
                                    />
                                    <InputError message={errors.nombre} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="especie" value="Especie" />
                                    <select
                                        id="especie"
                                        value={data.especie}
                                        onChange={(e) => setData('especie', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="bovino">Bovino</option>
                                        <option value="bufalino">Bufalino</option>
                                        <option value="caprino">Caprino</option>
                                        <option value="ovino">Ovino</option>
                                        <option value="porcino">Porcino</option>
                                    </select>
                                    <InputError message={errors.especie} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="raza" value="Raza" />
                                    <TextInput
                                        id="raza"
                                        value={data.raza}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('raza', e.target.value)}
                                        placeholder="Ej: Holstein"
                                    />
                                    <InputError message={errors.raza} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="color" value="Color" />
                                    <TextInput
                                        id="color"
                                        value={data.color}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('color', e.target.value)}
                                        placeholder="Ej: Blanco con negro"
                                    />
                                    <InputError message={errors.color} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="sexo" value="Sexo" />
                                    <select
                                        id="sexo"
                                        value={data.sexo}
                                        onChange={(e) => setData('sexo', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="">Seleccione</option>
                                        <option value="hembra">Hembra</option>
                                        <option value="macho">Macho</option>
                                    </select>
                                    <InputError message={errors.sexo} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="edad_meses" value="Edad (meses)" />
                                    <TextInput
                                        id="edad_meses"
                                        type="number"
                                        min="0"
                                        value={data.edad_meses}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('edad_meses', e.target.value)}
                                        placeholder="Ej: 24"
                                    />
                                    <InputError message={errors.edad_meses} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="peso_kg" value="Peso (kg)" />
                                    <TextInput
                                        id="peso_kg"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.peso_kg}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('peso_kg', e.target.value)}
                                        placeholder="Ej: 450.50"
                                    />
                                    <InputError message={errors.peso_kg} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="categoria" value="Categoría" />
                                    <select
                                        id="categoria"
                                        value={data.categoria}
                                        onChange={(e) => setData('categoria', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="">Seleccione</option>
                                        <option value="ternera">Ternera</option>
                                        <option value="ternero">Ternero</option>
                                        <option value="novilla">Novilla</option>
                                        <option value="novillo">Novillo</option>
                                        <option value="vaca_produccion">Vaca en producción</option>
                                        <option value="vaca_seca">Vaca seca</option>
                                        <option value="toro">Toro</option>
                                    </select>
                                    <InputError message={errors.categoria} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="origen" value="Origen" />
                                    <select
                                        id="origen"
                                        value={data.origen}
                                        onChange={(e) => setData('origen', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="nacimiento">Nacimiento</option>
                                        <option value="compra">Compra</option>
                                        <option value="traslado">Traslado</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                    <InputError message={errors.origen} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="fecha_ingreso" value="Fecha de ingreso" />
                                    <TextInput
                                        id="fecha_ingreso"
                                        type="date"
                                        value={data.fecha_ingreso}
                                        className="mt-2 block w-full rounded-xl"
                                        onChange={(e) => setData('fecha_ingreso', e.target.value)}
                                    />
                                    <InputError message={errors.fecha_ingreso} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="estado" value="Estado" />
                                    <select
                                        id="estado"
                                        value={data.estado}
                                        onChange={(e) => setData('estado', e.target.value)}
                                        className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                    >
                                        <option value="activo">Activo</option>
                                        <option value="vendido">Vendido</option>
                                        <option value="muerto">Muerto</option>
                                        <option value="descartado">Descartado</option>
                                        <option value="trasladado">Trasladado</option>
                                    </select>
                                    <InputError message={errors.estado} className="mt-2" />
                                </div>
                            </div>

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Información productiva y reproductiva
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Estos datos ayudan a calcular días en leche, etapa de lactancia y alimentación.
                                </p>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                                    <div className="md:col-span-2 xl:col-span-1">
                                        <InputLabel
                                            htmlFor="fecha_parto"
                                            value="Fecha de último parto"
                                        />
                                        <TextInput
                                            id="fecha_parto"
                                            type="date"
                                            value={data.fecha_parto}
                                            className="mt-2 block w-full rounded-xl"
                                            onChange={(e) => setData('fecha_parto', e.target.value)}
                                        />
                                        <p className="mt-1 text-xs text-gray-500">
                                            Úsala cuando la vaca ya haya parido y esté o haya estado en lactancia.
                                        </p>
                                        <InputError message={errors.fecha_parto} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel
                                            htmlFor="condicion_corporal"
                                            value="Condición corporal"
                                        />
                                        <select
                                            id="condicion_corporal"
                                            value={data.condicion_corporal}
                                            onChange={(e) => setData('condicion_corporal', e.target.value)}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        >
                                            <option value="">Seleccione</option>
                                            <option value="2">Baja (2)</option>
                                            <option value="3">Media (3)</option>
                                            <option value="4">Alta (4)</option>
                                        </select>
                                        <InputError message={errors.condicion_corporal} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel
                                            htmlFor="estado_reproductivo"
                                            value="Estado reproductivo"
                                        />
                                        <select
                                            id="estado_reproductivo"
                                            value={data.estado_reproductivo}
                                            onChange={(e) => setData('estado_reproductivo', e.target.value)}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        >
                                            <option value="vacia">Vacía</option>
                                            <option value="servida">Servida</option>
                                            <option value="prenada">Preñada</option>
                                            <option value="lactando">Lactando</option>
                                            <option value="seca">Seca</option>
                                        </select>
                                        <InputError message={errors.estado_reproductivo} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Genealogía
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Estos campos son opcionales y ayudan a llevar trazabilidad del animal.
                                </p>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <InputLabel htmlFor="madre_id" value="Madre" />
                                        <select
                                            id="madre_id"
                                            value={data.madre_id}
                                            onChange={(e) => setData('madre_id', e.target.value)}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        >
                                            <option value="">Seleccione</option>
                                            {madres.map((madre) => (
                                                <option key={madre.id} value={madre.id}>
                                                    {madre.codigo} {madre.nombre ? `- ${madre.nombre}` : ''}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.madre_id} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="padre_id" value="Padre" />
                                        <select
                                            id="padre_id"
                                            value={data.padre_id}
                                            onChange={(e) => setData('padre_id', e.target.value)}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                        >
                                            <option value="">Seleccione</option>
                                            {padres.map((padre) => (
                                                <option key={padre.id} value={padre.id}>
                                                    {padre.codigo} {padre.nombre ? `- ${padre.nombre}` : ''}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.padre_id} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Archivos y observaciones
                                </h3>

                                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        {animal.foto_url && (
                                            <div className="mb-4">
                                                <InputLabel value="Foto actual" />
                                                <img
                                                    src={animal.foto_url}
                                                    alt={animal.nombre || animal.codigo}
                                                    className="mt-2 h-24 w-24 rounded-2xl object-cover border"
                                                />
                                            </div>
                                        )}

                                        <InputLabel htmlFor="foto" value="Nueva foto del animal" />
                                        <input
                                            id="foto"
                                            type="file"
                                            accept="image/*"
                                            className="mt-2 block w-full rounded-xl border border-gray-300 px-4 py-3"
                                            onChange={(e) => setData('foto', e.target.files[0])}
                                        />
                                        <InputError message={errors.foto} className="mt-2" />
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
                                        <InputLabel htmlFor="notas" value="Notas" />
                                        <textarea
                                            id="notas"
                                            value={data.notas}
                                            onChange={(e) => setData('notas', e.target.value)}
                                            rows="4"
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                            placeholder="Observaciones importantes del animal..."
                                        />
                                        <InputError message={errors.notas} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <Link
                                    href={route('users.ganado.index')}
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancelar
                                </Link>

                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Actualizando...' : 'Actualizar animal'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}