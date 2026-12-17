import React from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import AuthSplitLayout, {
    Field,
    SubmitButton,
} from "@/Layouts/AuthSplitLayout";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <AuthSplitLayout
            title="Daftar dan Mulai Petualangan"
            subtitle="Gratis, tinggal belajar dan tanam pohon!"
            footer={
                <>
                    Sudah punya akun?{" "}
                    <Link
                        href={route("login")}
                        className="font-bold text-emerald-600 hover:underline"
                    >
                        Masuk
                    </Link>
                </>
            }
        >
            <Head title="Daftar" />

            <form onSubmit={submit} className="space-y-3">
                <Field
                    name="name"
                    value={data.name}
                    onChange={(v) => setData("name", v)}
                    placeholder="Nama"
                    error={errors.name}
                    autoComplete="name"
                    autoFocus
                />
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
                    placeholder="Kata sandi"
                    error={errors.password}
                    autoComplete="new-password"
                />
                <Field
                    type="password"
                    name="password_confirmation"
                    value={data.password_confirmation}
                    onChange={(v) => setData("password_confirmation", v)}
                    placeholder="Konfirmasi kata sandi"
                    error={errors.password_confirmation}
                    autoComplete="new-password"
                />

                <div className="pt-3">
                    <SubmitButton processing={processing}>
                        Buat Akun
                    </SubmitButton>
                </div>
            </form>
        </AuthSplitLayout>
    );
}
