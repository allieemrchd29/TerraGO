import React from "react";
import { Head, useForm } from "@inertiajs/react";
import AuthSplitLayout, {
    Field,
    SubmitButton,
} from "@/Layouts/AuthSplitLayout";

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("password.confirm"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <AuthSplitLayout
            title="Konfirmasi Kata Sandi"
            subtitle="Ini area aman. Konfirmasi kata sandimu dulu sebelum melanjutkan."
        >
            <Head title="Konfirmasi Kata Sandi" />

            <form onSubmit={submit} className="space-y-3">
                <Field
                    type="password"
                    name="password"
                    value={data.password}
                    onChange={(v) => setData("password", v)}
                    placeholder="Kata sandi"
                    error={errors.password}
                    autoComplete="current-password"
                    autoFocus
                />

                <div className="pt-3">
                    <SubmitButton processing={processing}>
                        Konfirmasi
                    </SubmitButton>
                </div>
            </form>
        </AuthSplitLayout>
    );
}
