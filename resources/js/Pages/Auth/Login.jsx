import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Leaf, ShieldCheck } from 'lucide-react';

const COLORS = {
    blue: '#2D9CDB',
    teal: '#3FA7A3',
    green: '#8BC34A',
    text: '#1F2933',
    textSoft: '#52606D',
    textMuted: '#7B8794',
    bg: '#F4F6F8',
};

export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        login: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Iniciar sesión" />

            <div className="min-h-screen" style={{ backgroundColor: COLORS.bg }}>
                <div
                    className="min-h-screen"
                    style={{
                        background:
                            'radial-gradient(circle at top left, rgba(45,156,219,0.10), transparent 30%), radial-gradient(circle at bottom right, rgba(139,195,74,0.10), transparent 25%)',
                    }}
                >
                    <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-10 px-4 py-8 sm:px-6 md:px-8 lg:grid-cols-2 lg:gap-16">
                        <div className="order-2 lg:order-1">
                            <Link
                                href="/"
                                className="mb-6 inline-flex items-center gap-2 text-sm font-medium transition hover:opacity-80"
                                style={{ color: COLORS.textSoft }}
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Volver al inicio
                            </Link>

                            <div className="max-w-xl">
                                <div className="mb-6">
                                    <img
                                        src="/logo-suvex-horizontal-removebg-preview.png"
                                        alt="Suvex"
                                        className="h-20 sm:h-24 md:h-28 lg:h-32 w-auto object-contain"
                                    />
                                </div>

                                <h2
                                    className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl"
                                    style={{ color: COLORS.text }}
                                >
                                    Entra y pon tu operación
                                    <span style={{ color: COLORS.teal }}> bajo control</span>
                                </h2>

                                <p
                                    className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
                                    style={{ color: COLORS.textSoft }}
                                >
                                    Accede a tu plataforma para gestionar producción,
                                    inventario, salud, reproducción, movimientos y
                                    reportes desde un solo lugar.
                                </p>

                                <div className="mt-8 space-y-4">
                                    <div className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-gray-200">
                                        <div
                                            className="rounded-xl p-2"
                                            style={{
                                                backgroundColor: 'rgba(45,156,219,0.12)',
                                                color: COLORS.blue,
                                            }}
                                        >
                                            <ShieldCheck className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3
                                                className="font-semibold"
                                                style={{ color: COLORS.text }}
                                            >
                                                Acceso seguro por roles
                                            </h3>
                                            <p
                                                className="text-sm"
                                                style={{ color: COLORS.textSoft }}
                                            >
                                                Cada usuario ve solo lo que necesita según
                                                su rol dentro del sistema.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-gray-200">
                                        <div
                                            className="rounded-xl p-2"
                                            style={{
                                                backgroundColor: 'rgba(63,167,163,0.12)',
                                                color: COLORS.teal,
                                            }}
                                        >
                                            <Leaf className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3
                                                className="font-semibold"
                                                style={{ color: COLORS.text }}
                                            >
                                                Hecho para el trabajo real
                                            </h3>
                                            <p
                                                className="text-sm"
                                                style={{ color: COLORS.textSoft }}
                                            >
                                                Una experiencia simple, rápida y pensada para
                                                campo, oficina y operación diaria.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 mx-auto w-full max-w-md lg:order-2 lg:mx-0 lg:justify-self-end">
                            <div className="rounded-[2rem] border border-gray-200 bg-white/90 p-6 shadow-2xl backdrop-blur sm:p-8">
                                <div className="mb-8 text-center">
                                    <img
                                        src="/logo-suvex-stacked.png"
                                        alt="Suvex"
                                        className="mx-auto mb-5 h-24 sm:h-28 md:h-32 w-auto object-contain"
                                    />

                                    <h2
                                        className="text-2xl font-bold"
                                        style={{ color: COLORS.text }}
                                    >
                                        Iniciar sesión
                                    </h2>
                                    <p
                                        className="mt-2 text-sm"
                                        style={{ color: COLORS.textMuted }}
                                    >
                                        Ingresa con tu correo o usuario para continuar
                                    </p>
                                </div>

                                {status && (
                                    <div
                                        className="mb-4 rounded-xl px-4 py-3 text-sm font-medium"
                                        style={{
                                            border: `1px solid ${COLORS.green}`,
                                            backgroundColor: 'rgba(139,195,74,0.12)',
                                            color: '#5E8E2E',
                                        }}
                                    >
                                        {status}
                                    </div>
                                )}

                                <form onSubmit={submit} className="space-y-5">
                                    <div>
                                        <InputLabel
                                            htmlFor="login"
                                            value="Correo o usuario"
                                        />

                                        <TextInput
                                            id="login"
                                            type="text"
                                            name="login"
                                            value={data.login}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm"
                                            style={{
                                                borderColor: '#D1D5DB',
                                            }}
                                            autoComplete="username"
                                            isFocused={true}
                                            onChange={(e) =>
                                                setData('login', e.target.value)
                                            }
                                            placeholder="ejemplo@suvex.com o usuario"
                                        />

                                        <InputError
                                            message={errors.login}
                                            className="mt-2"
                                        />
                                    </div>

                                    <div>
                                        <InputLabel
                                            htmlFor="password"
                                            value="Contraseña"
                                        />

                                        <TextInput
                                            id="password"
                                            type="password"
                                            name="password"
                                            value={data.password}
                                            className="mt-2 block w-full rounded-xl border-gray-300 px-4 py-3 shadow-sm"
                                            style={{
                                                borderColor: '#D1D5DB',
                                            }}
                                            autoComplete="current-password"
                                            onChange={(e) =>
                                                setData('password', e.target.value)
                                            }
                                            placeholder="Tu contraseña"
                                        />

                                        <InputError
                                            message={errors.password}
                                            className="mt-2"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <label className="flex items-center">
                                            <Checkbox
                                                name="remember"
                                                checked={data.remember}
                                                onChange={(e) =>
                                                    setData(
                                                        'remember',
                                                        e.target.checked
                                                    )
                                                }
                                            />
                                            <span
                                                className="ms-2 text-sm"
                                                style={{ color: COLORS.textSoft }}
                                            >
                                                Recordarme
                                            </span>
                                        </label>

                                        <Link
                                            href="/"
                                            className="text-sm font-medium transition hover:opacity-80"
                                            style={{ color: COLORS.teal }}
                                        >
                                            Volver
                                        </Link>
                                    </div>

                                    <PrimaryButton
                                        className="flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white"
                                        style={{ backgroundColor: COLORS.green }}
                                        disabled={processing}
                                    >
                                        {processing ? 'Ingresando...' : 'Ingresar'}
                                    </PrimaryButton>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </GuestLayout>
    );
}