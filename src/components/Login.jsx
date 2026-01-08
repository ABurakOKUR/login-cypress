import React, { useMemo, useState } from "react";
import { useHistory } from "react-router-dom";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// 8-12 karakter, en az 1 büyük harf, en az 1 rakam
const strongPasswordRegex = /^(?=.*[A-Z])(?=.*\d).{8,12}$/;

export default function Login() {
  const history = useHistory();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);

  const [touched, setTouched] = useState({
    email: false,
    password: false,
    terms: false,
  });

  const emailError = useMemo(() => {
    if (!email) return "Email zorunludur.";
    if (!emailRegex.test(email)) return "Geçerli bir email giriniz.";
    return "";
  }, [email]);

  const passwordError = useMemo(() => {
    if (!password) return "Şifre zorunludur.";
    if (!strongPasswordRegex.test(password))
      return "Şifre 8-12 karakter olmalı, en az 1 büyük harf ve 1 rakam içermelidir.";
    return "";
  }, [password]);

  const termsError = useMemo(() => {
    if (!terms) return "Şartları kabul etmelisiniz.";
    return "";
  }, [terms]);

  const isFormValid = useMemo(() => {
    return !emailError && !passwordError && terms;
  }, [emailError, passwordError, terms]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true, terms: true });

    if (!isFormValid) return;

    // başarılı senaryo: success sayfasına git
    history.push("/success");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login Form</h1>


      <label htmlFor="email">Email:</label>
      <input
        data-cy="input-email"
        id="email"
        name="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => setTouched((p) => ({ ...p, email: true }))}
      />
      {touched.email && emailError && (
        <div data-cy="error" className="error">
          {emailError}
        </div>
      )}

      <label htmlFor="password">Şifre:</label>
      <input
        data-cy="input-password"
        id="password"
        name="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onBlur={() => setTouched((p) => ({ ...p, password: true }))}
      />
      {touched.password && passwordError && (
        <div data-cy="error" className="error">
          {passwordError}
        </div>
      )}

      <label htmlFor="terms">
        <input
          data-cy="input-terms"
          id="terms"
          name="terms"
          type="checkbox"
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
          onBlur={() => setTouched((p) => ({ ...p, terms: true }))}
        />
        Şartları kabul ediyorum
      </label>
      {touched.terms && termsError && (
        <div data-cy="error" className="error">
          {termsError}
        </div>
      )}

      <button data-cy="btn-login" type="submit" disabled={!isFormValid}>
        Login
      </button>
    </form>
  );
}
