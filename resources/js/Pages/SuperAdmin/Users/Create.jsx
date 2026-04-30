import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Create({ companies = [], roles = [] }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        company_id: '',
        role_id: '',
        name: '',
        username: '',
        email: '',
        photo: null,
        password: '',
        is_active: true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('super-admin.users.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Crear usuario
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
            <Head title="Crear usuario" />

            <div className="py-8">
                <div className="mx-auto max-w-3xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-6">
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
                                <InputLabel htmlFor="photo" value="Foto de perfil" />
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
                                <InputLabel htmlFor="password" value="Contraseña" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('password', e.target.value)}
                                />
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
                                    {processing ? 'Guardando...' : 'Guardar usuario'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}