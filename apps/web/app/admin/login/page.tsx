"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { AdminBrand, PublicSiteLink } from "@/components/admin/AdminBrand";
import { EmailIcon, EyeIcon, HiddenEyeIcon, KeyIcon } from "@/components/admin/ui/AdminIcons";
import { Button } from "@/components/admin/ui/Button";
import { FormErrors, TextField } from "@/components/admin/ui/Field";
import fieldStyles from "@/components/admin/ui/Field.module.css";
import { LoadingState } from "@/components/admin/ui/StateViews";
import { ArrowRightIcon } from "@/components/icons/Icons";
import { AdminApiError, errorMessage } from "@/lib/admin/errors";
import { ADMIN_HOME } from "@/lib/admin/navigation";
import { useAdminSession } from "@/lib/admin/session";

import styles from "./login.module.css";

export default function LoginPage() {
  const { state, login } = useAdminSession();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [errors, setErrors] = useState<readonly string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (state.status === "authenticated") {
      router.replace(ADMIN_HOME);
    }
  }, [state.status, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrors([]);

    try {
      await login({ email, password });
    } catch (error: unknown) {
      setErrors(error instanceof AdminApiError ? error.messages : [errorMessage(error)]);
      setIsSubmitting(false);
    }
  }

  const canSignIn = state.status === "anonymous" || state.status === "unavailable";
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <AdminBrand isLogin />
        <PublicSiteLink />
      </header>
      <main className={styles.hero}>
        <section className={styles.card}>
          <h1 className={styles.title}>Вход в админку</h1>
          <p className={styles.lead}>Мечеть «Шамиль»</p>
          {canSignIn ? (
            <form className={styles.form} onSubmit={handleSubmit}>
              <TextField
                label="Электронная почта"
                type="email"
                name="email"
                autoComplete="username"
                inputMode="email"
                required
                icon={<EmailIcon />}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <TextField
                label="Пароль"
                type={isPasswordVisible ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                required
                icon={<KeyIcon />}
                trailingAction={
                  <button type="button" className={fieldStyles.controlButton}
                    aria-label={isPasswordVisible ? "Скрыть пароль" : "Показать пароль"}
                    onClick={() => setIsPasswordVisible((visible) => !visible)}>
                    {isPasswordVisible ? <HiddenEyeIcon /> : <EyeIcon />}
                  </button>
                }
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <FormErrors messages={errors} />
              <Button type="submit" className={`btn-block ${styles.submit}`} isBusy={isSubmitting}>
                Войти <ArrowRightIcon width={20} height={20} />
              </Button>
            </form>
          ) : <LoadingState label="Проверяем вход…" />}
        </section>
        <span className={styles.caption}>Эскиз будущей мечети</span>
      </main>
    </div>
  );
}
