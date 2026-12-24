import { Link } from 'react-router-dom';

export default function Success() {
  return (
    <section className="login-card" data-cy="success-page">
      <h1>Success!</h1>
      <p>You have successfully signed in.</p>
      <Link to="/">Back to login</Link>
    </section>
  );
}
