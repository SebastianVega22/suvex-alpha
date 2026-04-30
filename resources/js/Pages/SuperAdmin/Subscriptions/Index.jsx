import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import UpdateEndDateModal from './Partials/UpdateEndDateModal';
import RenewSubscriptionModal from './Partials/RenewSubscriptionModal';

export default function Index({ subscriptions = [], plans = [] }) {
    const { auth, flash } = usePage().props;

    const [selectedSubscription, setSelectedSubscription] = useState(null);

    const [showEndDateModal, setShowEndDateModal] = useState(false);
    const [showRenewModal, setShowRenewModal] = useState(false);

    const openEndDateModal = (subscription) => {
        setSelectedSubscription(subscription);
        setShowEndDateModal(true);
    };

    const closeEndDateModal = () => {
        setSelectedSubscription(null);
        setShowEndDateModal(false);
    };

    const openRenewModal = (subscription) => {
        setSelectedSubscription(subscription);
        setShowRenewModal(true);
    };

    const closeRenewModal = () => {
        setSelectedSubscription(null);
        setShowRenewModal(false);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Suscripciones de compañías
                    </h2>

                    <Link
                        href={route('super-admin.subscriptions.create')}
                        className="rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-800"
                    >
                        Nueva suscripción
                    </Link>
                </div>
            }
        >
            <Head title="Suscripciones" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-6">
                    {flash?.success && (
                        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {flash.success}
                        </div>
                    )}

                    <div className="overflow-hidden rounded-2xl bg-white shadow">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Compañía
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Plan
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Inicio
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Fin
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Estado
                                        </th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {subscriptions.length > 0 ? (
                                        subscriptions.map((subscription) => (
                                            <tr key={subscription.id}>
                                                <td className="px-6 py-4 text-sm text-gray-800">
                                                    {subscription.company?.name}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-800">
                                                    {subscription.subscription_plan?.name}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {subscription.starts_at}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {subscription.ends_at}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                            subscription.status === 'active'
                                                                ? 'bg-green-100 text-green-700'
                                                                : subscription.status === 'trial'
                                                                ? 'bg-blue-100 text-blue-700'
                                                                : subscription.status === 'expired'
                                                                ? 'bg-red-100 text-red-700'
                                                                : 'bg-gray-100 text-gray-700'
                                                        }`}
                                                    >
                                                        {subscription.status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-3">
                                                        <Link
                                                            href={route(
                                                                'super-admin.subscriptions.edit',
                                                                subscription.id
                                                            )}
                                                            className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                        >
                                                            Editar
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                openRenewModal(subscription)
                                                            }
                                                            className="text-sm font-semibold text-blue-700 hover:text-blue-800"
                                                        >
                                                            Renovar
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                openEndDateModal(subscription)
                                                            }
                                                            className="text-sm font-semibold text-amber-700 hover:text-amber-800"
                                                        >
                                                            Cambiar fin
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="6"
                                                className="px-6 py-10 text-center text-sm text-gray-500"
                                            >
                                                No hay suscripciones registradas.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <UpdateEndDateModal
                        open={showEndDateModal}
                        onClose={closeEndDateModal}
                        subscription={selectedSubscription}
                    />

                    <RenewSubscriptionModal
                        open={showRenewModal}
                        onClose={closeRenewModal}
                        subscription={selectedSubscription}
                        plans={plans}
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}