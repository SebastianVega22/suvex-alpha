import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit({ subscription, companies = [], plans = [] }) {
    const { auth } = usePage().props;

    const { data, setData, put, processing, errors } = useForm({
        company_id: subscription.company_id ?? '',
        plan_id: subscription.subscription_plan_id ?? '',
        starts_at: subscription.starts_at ?? '',
        status: subscription.status ?? 'active',
        is_active: subscription.is_active ? '1' : '0',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('super-admin.subscriptions.update', subscription.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Editar suscripción
                    </h2>

                    <Link
                        href={route('super-admin.subscriptions.index')}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Editar suscripción" />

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
                                    className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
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
                                <InputLabel htmlFor="plan_id" value="Plan" />
                                <select
                                    id="plan_id"
                                    value={data.plan_id}
                                    onChange={(e) => setData('plan_id', e.target.value)}
                                    className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                >
                                    <option value="">Seleccione un plan</option>
                                    {plans.map((plan) => (
                                        <option key={plan.id} value={plan.id}>
                                            {plan.name}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.plan_id} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="starts_at" value="Fecha de inicio" />
                                <TextInput
                                    id="starts_at"
                                    type="date"
                                    value={data.starts_at}
                                    className="mt-2 block w-full rounded-xl"
                                    onChange={(e) => setData('starts_at', e.target.value)}
                                />
                                <InputError message={errors.starts_at} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="status" value="Estado" />
                                <select
                                    id="status"
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                >
                                    <option value="trial">trial</option>
                                    <option value="active">active</option>
                                    <option value="expired">expired</option>
                                    <option value="cancelled">cancelled</option>
                                </select>
                                <InputError message={errors.status} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="is_active" value="Activa" />
                                <select
                                    id="is_active"
                                    value={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.value)}
                                    className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                                >
                                    <option value="1">Sí</option>
                                    <option value="0">No</option>
                                </select>
                                <InputError message={errors.is_active} className="mt-2" />
                            </div>

                            <div className="flex justify-end">
                                <PrimaryButton
                                    className="rounded-xl bg-green-700 px-5 py-3 hover:bg-green-800"
                                    disabled={processing}
                                >
                                    {processing ? 'Actualizando...' : 'Actualizar suscripción'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}