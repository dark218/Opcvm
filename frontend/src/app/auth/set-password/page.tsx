"use client";

import Link from 'next/link';
import { Fragment, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { authService } from '@/services/auth.service';

export default function SetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams?.get('token') || '';

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) setError('Lien invalide : token manquant.');
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    if (password.length < 8) return setError('Le mot de passe doit faire au moins 8 caractères.');
    if (password !== confirm) return setError('Les mots de passe ne correspondent pas.');

    setIsSubmitting(true);
    try {
      await authService.setPassword(token, password);
      setMessage('Mot de passe défini. Redirection vers la connexion...');
      setTimeout(() => router.push('/auth/login'), 1500);
    } catch (err: any) {
      setError(err?.message || 'Erreur lors de la définition.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Fragment>
      <br />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-6 col-12">
            <div className="bg-white rounded10 shadow-lg p-40 mt-5">
              <h2 className="text-primary fw-600">Définir votre mot de passe</h2>
              <p className="text-fade">Choisissez un mot de passe pour accéder à votre compte.</p>
              <form onSubmit={handleSubmit}>
                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Nouveau mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />
                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Confirmer le mot de passe"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  minLength={8}
                  required
                />
                {message && <div className="alert alert-success">{message}</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                <button
                  className="btn btn-primary w-100"
                  type="submit"
                  disabled={isSubmitting || !token}
                >
                  {isSubmitting ? 'Validation...' : 'Définir le mot de passe'}
                </button>
              </form>
              <div className="text-center mt-3">
                <Link href="/auth/login">Retour à la connexion</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
}

SetPasswordPage.layout = false;
