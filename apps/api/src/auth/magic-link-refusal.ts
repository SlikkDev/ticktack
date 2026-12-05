// Better Auth 1.7 answers a refused magic-link account creation with a
// redirect that names the refusal instead of the 403 the policy raised.
export function isRefusedRegistrationRedirect(response: Response): boolean {
  if (response.status < 300 || response.status >= 400) return false;
  const location = response.headers.get("location");
  if (!location) return false;
  return (
    new URL(location, "http://localhost").searchParams.get("error") ===
    "REGISTRATION_NOT_ALLOWED"
  );
}
