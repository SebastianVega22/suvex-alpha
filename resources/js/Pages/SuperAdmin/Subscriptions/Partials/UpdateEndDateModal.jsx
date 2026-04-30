import Modal from '@/Components/Modal';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function UpdateEndDateModal({ open, onClose, subscription }) {
    const { data, setData, patch, processing, errors, reset } = useForm({
        ends_at: '',
    });

    useEffect(() => {
        if (subscription) {
            setData('ends_at', subscription.ends_at ?? '');
        }
    }, [subscription]);

    const submit = (e) => {
        e.preventDefault();

        patch(route('super-admin.subscriptions.update-end-date', subscription.id), {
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
                    Actualizar fecha de vencimiento
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                    Modifica únicamente la fecha final de la suscripción.
                </p>

                <form onSubmit={submit} className="mt-6 space-y-4">
                    <div>
                        <InputLabel htmlFor="ends_at" value="Nueva fecha de vencimiento" />
                        <TextInput
                            id="ends_at"
                            type="date"
                            value={data.ends_at}
                            className="mt-2 block w-full rounded-xl"
                            onChange={(e) => setData('ends_at', e.target.value)}
                        />
                        <InputError message={errors.ends_at} className="mt-2" />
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
                            className="rounded-xl bg-green-700 px-5 py-2 hover:bg-green-800"
                            disabled={processing}
                        >
                            {processing ? 'Guardando...' : 'Guardar'}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </Modal>
    );
}