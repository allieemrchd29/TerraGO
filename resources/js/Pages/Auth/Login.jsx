import React from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import AuthSplitLayout, {
    Field,
    Toggle,
    SubmitButton,
} from "@/Layouts/AuthSplitLayout";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <AuthSplitLayout
            title="Masuk dan Lanjutkan Petualangan"
            subtitle="Selamat datang kembali di TerraGo!"
            footer={
                <>
                    Belum punya akun?{" "}
                    <Link
                        href={route("register")}
                        className="font-bold text-emerald-600 hover:underline"
                    >
                        Daftar
                    </Link>
                </>
            }
        >
            <Head title="Masuk" />

            {status && (
                <div className="mb-4 text-center text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-3">
                <Field
                    type="email"
                    name="email"
                    value={data.email}
                    onChange={(v) => setData("email", v)}
                    placeholder="Email"
                    error={errors.email}
                    autoComplete="username"
                    autoFocus
                />
                <Field
                    type="password"
                    name="password"
                    value={data.password}
                    onChange={(v) => setData("password", v)}
                    placeholder="Kata sandi"
                    error={errors.password}
                    autoComplete="current-password"
                />

                <div className="flex items-center justify-between px-1 pt-1">
                    <Toggle
                        checked={data.remember}
                        onChange={(v) => setData("remember", v)}
                    >
                        Ingat saya
                    </Toggle>

                    {canResetPassword && (
                        <Link
                            href={route("password.request")}
                            className="text-xs font-semibold text-gray-400 hover:text-gray-600"
                        >
                            Lupa kata sandi?
                        </Link>
                    )}
                </div>

                <div className="pt-3">
                    <SubmitButton processing={processing}>Masuk</SubmitButton>
                </div>
            </form>
        </AuthSplitLayout>
    );
}
