import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;
const emailMessage = 'Please enter a valid email address.';
const passwordMessage = 'Password must be at least 8 characters long and include uppercase, lowercase, a number and a special character.';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [terms, setTerms] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const navigate = useNavigate();

  const emailValid = emailPattern.test(email);
  const passwordValid = passwordPattern.test(password);
  const isValid = emailValid && passwordValid && terms;
  const emailError = touched.email && !emailValid;
  const passwordError = touched.password && !passwordValid;

  function handleEmailChange(event) {
    setEmail(event.target.value);
    setTouched((previous) => ({ ...previous, email: true }));
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
    setTouched((previous) => ({ ...previous, password: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isValid) {
      navigate('/success');
    }
  }

  return (
    <form className="login-card" onSubmit={handleSubmit} noValidate>
      <h1>Login</h1>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" value={email}
        placeholder="Enter your email" autoComplete="email"
        data-cy="form-email" onChange={handleEmailChange}
        onBlur={() => setTouched((previous) => ({ ...previous, email: true }))}
        aria-invalid={emailError} aria-describedby={emailError ? 'email-error' : undefined} />
      {emailError && <p id="email-error" className="error" data-cy="email-error" role="alert">{emailMessage}</p>}
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" value={password}
        placeholder="Enter your password" autoComplete="current-password"
        data-cy="form-password" onChange={handlePasswordChange}
        onBlur={() => setTouched((previous) => ({ ...previous, password: true }))}
        aria-invalid={passwordError} aria-describedby={passwordError ? 'password-error' : undefined} />
      {passwordError && <p id="password-error" className="error" data-cy="password-error" role="alert">{passwordMessage}</p>}
      <label className="terms">
        <input type="checkbox" name="terms" data-cy="form-terms"
          checked={terms} onChange={(event) => setTerms(event.target.checked)} />
        I agree to the terms and conditions.
      </label>
      <button type="submit" data-cy="form-submit" disabled={!isValid}>Sign In</button>
    </form>
  );
}
