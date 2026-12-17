import React from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import AuthSplitLayout, {
    Field,
    SubmitButton,
} from "@/Layouts/AuthSplitLayout";

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("password.email"));
    };

    return (
        <AuthSplitLayout
            title="Lupa Kata Sandi?"
            subtitle="Masukkan emailmu, nanti kami kirim tautan untuk membuat kata sandi baru."
            footer={
                <>
                    Ingat kata sandimu?{" "}
                    <Link
                        href={route("login")}
                        className="font-bold text-emerald-600 hover:underline"
                    >
                        Masuk
                    </Link>
                </>
            }
        >
            <Head title="Lupa Kata Sandi" />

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

                <div className="pt-3">
                    <SubmitButton processing={processing}>
                        Kirim Tautan Reset
                    </SubmitButton>
                </div>
            </form>
        </AuthSplitLayout>
    );
}
