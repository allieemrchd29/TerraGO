import React from "react";
import { Head, useForm } from "@inertiajs/react";
import AuthSplitLayout, {
    Field,
    SubmitButton,
} from "@/Layouts/AuthSplitLayout";

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email,
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        // Breeze versi baru memakai password.store, versi lama password.update
        const name = route().has("password.store")
            ? "password.store"
            : "password.update";
        post(route(name), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <AuthSplitLayout
            title="Buat Kata Sandi Baru"
            subtitle="Pilih kata sandi baru untuk akun TerraGo-mu."
        >
            <Head title="Reset Kata Sandi" />

            <form onSubmit={submit} className="space-y-3">
                <Field
                    type="email"
                    name="email"
                    value={data.email}
                    onChange={(v) => setData("email", v)}
                    placeholder="Email"
                    error={errors.email}
                    autoComplete="username"
                />
                <Field
                    type="password"
                    name="password"
                    value={data.password}
                    onChange={(v) => setData("password", v)}
                    placeholder="Kata sandi baru"
                    error={errors.password}
                    autoComplete="new-password"
                    autoFocus
                />
                <Field
                    type="password"
                    name="password_confirmation"
                    value={data.password_confirmation}
                    onChange={(v) => setData("password_confirmation", v)}
                    placeholder="Konfirmasi kata sandi baru"
                    error={errors.password_confirmation}
                    autoComplete="new-password"
                />

                <div className="pt-3">
                    <SubmitButton processing={processing}>
                        Simpan Kata Sandi
                    </SubmitButton>
                </div>
            </form>
        </AuthSplitLayout>
    );
}
