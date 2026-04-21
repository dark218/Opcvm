"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const { redirectTo } = await login(email, password);
      router.push(redirectTo);
    } catch (err: any) {
      setError(err?.message || 'Identifiants invalides');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Fragment>
      <br />
      <div className="col-12 mt-3">
        <div className="container h-p100">
          <div className="row align-items-center justify-content-md-center h-p100">
            <div className="col-12">
              <div className="row justify-content-center g-0">
                <div className="col-lg-5 col-md-5 col-12">
                  <div className="bg-white rounded10 shadow-lg">
                    <div className="content-top-agile p-20 pb-0">
                      <h2 className="text-primary fw-600">Connexion</h2>
                      <p className="mb-0 text-fade">Accédez à votre espace</p>
                    </div>
                    <div className="p-40">
                      <form onSubmit={handleSubmit}>
                        <div className="form-group">
                          <div className="input-group mb-3">
                            <span className="input-group-text bg-transparent"><i className="text-fade ti-user"></i></span>
                            <input
                              type="email"
                              className="form-control ps-15 bg-transparent"
                              placeholder="Email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="form-group">
                          <div className="input-group mb-3">
                            <span className="input-group-text bg-transparent"><i className="text-fade ti-lock"></i></span>
                            <input
                              type={showPassword ? 'text' : 'password'}
                              className="form-control ps-15 bg-transparent"
                              placeholder="Mot de passe"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              required
                              minLength={8}
                            />
                            <button
                              type="button"
                              className="btn btn-link"
                              onClick={() => setShowPassword((s) => !s)}
                              tabIndex={-1}
                              aria-label={showPassword ? 'Masquer' : 'Afficher'}
                            >
                              {showPassword ? 'Masquer' : 'Afficher'}
                            </button>
                          </div>
                        </div>
                        {error && (
                          <div className="alert alert-danger" role="alert">{error}</div>
                        )}
                        <div className="text-center">
                          <button
                            style={{
                              backgroundColor: '#6366f1',
                              color: 'white',
                              padding: '10px 20px',
                              borderRadius: '5px',
                              border: 'none',
                            }}
                            className="btn text-center"
                            disabled={isSubmitting}
                            type="submit"
                          >
                            {isSubmitting ? 'Connexion...' : 'Se connecter'}
                          </button>
                        </div>
                      </form>
                      <div className="text-center mt-3">
                        <Link href="/auth/forgot-password" className="text-fade">Mot de passe oublié&nbsp;?</Link>
                      </div>
                      <div className="text-center mt-2">
                        <span className="text-fade">Pas encore de compte&nbsp;? </span>
                        <Link href="/panel/portefeuille/login/register">Créer un compte</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
}

LoginPage.layout = false;
