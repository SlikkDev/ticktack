import { describe, expect, it } from "vite-plus/test";
import { isRefusedRegistrationRedirect } from "./magic-link-refusal";

const redirect = (location: string, status = 302) =>
  new Response(null, { status, headers: { location } });

describe("isRefusedRegistrationRedirect", () => {
  it("recognizes a refused registration redirect", () => {
    expect(
      isRefusedRegistrationRedirect(
        redirect(
          "http://localhost:1337/?error=REGISTRATION_NOT_ALLOWED&error_description=No",
        ),
      ),
    ).toBe(true);
    expect(
      isRefusedRegistrationRedirect(
        redirect("/dashboard?error=REGISTRATION_NOT_ALLOWED"),
      ),
    ).toBe(true);
  });

  it.each([
    redirect("http://localhost:1337/?error=INVALID_TOKEN"),
    redirect("http://localhost:1337/dashboard"),
    new Response(null, { status: 302 }),
    new Response("{}", {
      status: 200,
      headers: { location: "/?error=REGISTRATION_NOT_ALLOWED" },
    }),
    new Response(null, { status: 403 }),
  ])("ignores other responses (%#)", (response) => {
    expect(isRefusedRegistrationRedirect(response)).toBe(false);
  });
});
