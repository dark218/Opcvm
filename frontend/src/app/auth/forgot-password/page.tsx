"use client";

import Link from 'next/link';
import { Fragment, useState } from 'react';
import { authService } from '@/services/auth.service';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setMessage(null);
    try {
      const res = await authService.requestPasswordReset(email);
      setMessage(res.message || 'Si cet email existe, un lien de réinitialisation a été envoyé.');
    } catch (err: any) {
      setError(err?.message || 'Erreur lors de l’envoi.');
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
              <h2 className="text-primary fw-600">Mot de passe oublié</h2>
              <p className="text-fade">Entrez votre email pour recevoir un lien de réinitialisation.</p>
              <form onSubmit={handleSubmit}>
                <div className="input-group mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                {message && <div className="alert alert-success">{message}</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                <button
                  className="btn btn-primary w-100"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Envoi...' : 'Envoyer le lien'}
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

ForgotPasswordPage.layout = false;
