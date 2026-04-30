import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Create() {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        logo: null,
        email: '',
        phone: '',
        address: '',
        max_users: 5,
        is_active: true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('super-admin.companies.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Crear compañía
                    </h2>

                    <Link
                        href={route('super-admin.companies.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Crear compañía" />

            <div className="py-8">
                <div className="mx-auto max-w-3xl px-6">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel htmlFor="name" value="Nombre" />
                                <TextInput
                                    id="name"
                                    value={data.name}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('name', e.target.value)}
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="logo" value="Logo" />
                                <input
                                    id="logo"
                                    type="file"
                                    accept="image/*"
                                    className="mt-2 block w-full rounded-xl border border-gray-300 px-4 py-3"
                                    onChange={(e) => setData('logo', e.target.files[0])}
                                />
                                <InputError message={errors.logo} className="mt-2" />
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
                                <InputLabel htmlFor="phone" value="Teléfono" />
                                <TextInput
                                    id="phone"
                                    value={data.phone}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('phone', e.target.value)}
                                />
                                <InputError message={errors.phone} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="address" value="Dirección" />
                                <TextInput
                                    id="address"
                                    value={data.address}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('address', e.target.value)}
                                />
                                <InputError message={errors.address} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="max_users" value="Límite de usuarios" />
                                <TextInput
                                    id="max_users"
                                    type="number"
                                    min="1"
                                    value={data.max_users}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('max_users', e.target.value)}
                                />
                                <InputError message={errors.max_users} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="is_active" value="Estado" />
                                <select
                                    id="is_active"
                                    value={data.is_active ? '1' : '0'}
                                    onChange={(e) => setData('is_active', e.target.value === '1')}
                                    className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm"
                                >
                                    <option value="1">Activa</option>
                                    <option value="0">Inactiva</option>
                                </select>
                                <InputError message={errors.is_active} className="mt-2" />
                            </div>

                            <div className="flex justify-end">
                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Guardando...' : 'Guardar compañía'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}