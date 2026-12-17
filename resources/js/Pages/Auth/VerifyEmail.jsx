import React from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import AuthSplitLayout, { SubmitButton } from "@/Layouts/AuthSplitLayout";

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route("verification.send"));
    };

    return (
        <AuthSplitLayout
            title="Verifikasi Emailmu"
            subtitle="Klik tautan yang kami kirim ke emailmu. Belum menerima? Kami kirim ulang."
        >
            <Head title="Verifikasi Email" />

            {status === "verification-link-sent" && (
                <div className="mb-4 text-center text-sm font-medium text-green-600">
                    Tautan verifikasi baru sudah dikirim ke emailmu.
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <SubmitButton processing={processing}>
                    Kirim Ulang Email Verifikasi
                </SubmitButton>

                <div className="text-center">
                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className="text-xs font-semibold text-gray-400 hover:text-gray-600"
                    >
                        Keluar
                    </Link>
                </div>
            </form>
        </AuthSplitLayout>
    );
}
