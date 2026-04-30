import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit({ userData, companies = [], roles = [] }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        company_id: userData.company_id ?? '',
        role_id: userData.role_id ?? '',
        name: userData.name ?? '',
        username: userData.username ?? '',
        email: userData.email ?? '',
        photo: null,
        password: '',
        is_active: userData.is_active,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('super-admin.users.update', userData.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Editar usuario
                    </h2>

                    <Link
                        href={route('super-admin.users.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Editar usuario" />

            <div className="py-8">
                <div className="mx-auto max-w-3xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-6">
                            {userData.photo_url && (
                                <div>
                                    <InputLabel value="Foto actual" />
                                    <img
                                        src={userData.photo_url}
                                        alt={userData.name}
                                        className="mt-2 h-20 w-20 rounded-full object-cover border"
                                    />
                                </div>
                            )}

                            <div>
                                <InputLabel htmlFor="company_id" value="Compañía" />
                                <select
                                    id="company_id"
                                    value={data.company_id}
                                    onChange={(e) => setData('company_id', e.target.value)}
                                    className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm"
                                >
                                    <option value="">Seleccione una compañía</option>
                                    {companies.map((company) => (
                                        <option key={company.id} value={company.id}>
                                            {company.name}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.company_id} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="role_id" value="Rol" />
                                <select
                                    id="role_id"
                                    value={data.role_id}
                                    onChange={(e) => setData('role_id', e.target.value)}
                                    className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm"
                                >
                                    <option value="">Seleccione un rol</option>
                                    {roles.map((role) => (
                                        <option key={role.id} value={role.id}>
                                            {role.name}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.role_id} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="name" value="Nombre completo" />
                                <TextInput
                                    id="name"
                                    value={data.name}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('name', e.target.value)}
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="username" value="Usuario" />
                                <TextInput
                                    id="username"
                                    value={data.username}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('username', e.target.value)}
                                />
                                <InputError message={errors.username} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="email" value="Email" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="photo" value="Nueva foto de perfil" />
                                <input
                                    id="photo"
                                    type="file"
                                    accept="image/*"
                                    className="mt-2 block w-full rounded-xl border border-gray-300 px-4 py-3"
                                    onChange={(e) => setData('photo', e.target.files[0])}
                                />
                                <InputError message={errors.photo} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="password" value="Nueva contraseña" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('password', e.target.value)}
                                />
                                <p className="mt-1 text-xs text-gray-500">
                                    Déjalo vacío si no deseas cambiarla.
                                </p>
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="is_active" value="Estado" />
                                <select
                                    id="is_active"
                                    value={data.is_active ? '1' : '0'}
                                    onChange={(e) => setData('is_active', e.target.value === '1')}
                                    className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm"
                                >
                                    <option value="1">Activo</option>
                                    <option value="0">Inactivo</option>
                                </select>
                                <InputError message={errors.is_active} className="mt-2" />
                            </div>

                            <div className="flex justify-end">
                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Actualizando...' : 'Actualizar usuario'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}