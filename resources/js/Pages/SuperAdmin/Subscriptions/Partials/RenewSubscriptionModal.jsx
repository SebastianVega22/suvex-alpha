import Modal from '@/Components/Modal';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function RenewSubscriptionModal({
    open,
    onClose,
    subscription,
    plans = [],
}) {
    const { data, setData, patch, processing, errors, reset } = useForm({
        plan_id: '',
    });

    useEffect(() => {
        if (subscription) {
            setData('plan_id', subscription.subscription_plan_id ?? '');
        }
    }, [subscription]);

    const submit = (e) => {
        e.preventDefault();

        patch(route('super-admin.subscriptions.renew', subscription.id), {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    };

    return (
        <Modal show={open} onClose={onClose}>
            <div className="p-6">
                <h2 className="text-lg font-bold text-gray-900">
                    Renovar suscripción
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                    Selecciona el nuevo plan. La renovación se calculará desde la
                    fecha final actual de la suscripción.
                </p>

                {subscription && (
                    <div className="mt-4 rounded-xl bg-gray-50 p-4 text-sm text-gray-700">
                        <p>
                            <span className="font-semibold">Compañía:</span>{' '}
                            {subscription.company?.name}
                        </p>
                        <p className="mt-1">
                            <span className="font-semibold">Fecha fin actual:</span>{' '}
                            {subscription.ends_at}
                        </p>
                    </div>
                )}

                <form onSubmit={submit} className="mt-6 space-y-4">
                    <div>
                        <InputLabel htmlFor="plan_id" value="Nuevo plan" />
                        <select
                            id="plan_id"
                            value={data.plan_id}
                            onChange={(e) => setData('plan_id', e.target.value)}
                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm focus:border-green-600 focus:ring-green-600"
                        >
                            <option value="">Seleccione un plan</option>
                            {plans.map((plan) => (
                                <option key={plan.id} value={plan.id}>
                                    {plan.name} ({plan.duration_days} días)
                                </option>
                            ))}
                        </select>
                        <InputError message={errors.plan_id} className="mt-2" />
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                        >
                            Cancelar
                        </button>

                        <PrimaryButton
                            className="rounded-xl bg-blue-700 px-5 py-2 hover:bg-blue-800"
                            disabled={processing}
                        >
                            {processing ? 'Renovando...' : 'Renovar'}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </Modal>
    );
}