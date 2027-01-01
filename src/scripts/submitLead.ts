// Shared lead submit for the /tools/ forms.
// Netlify Forms: the <form data-netlify="true"> markup is in the static
// HTML of each tool page, so Netlify detects it at deploy. This posts the
// same fields URL-encoded with form-name. To switch to Formspree later,
// change only this function.
export async function submitLead(form: HTMLFormElement): Promise<boolean> {
  const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return true;
  } catch (err) {
    // Local dev / preview has no Netlify Forms endpoint. Still show the result.
    console.info("Lead not sent (Netlify Forms only works once deployed):", err);
    return false;
  }
}

/** GA4 key event. Uses the site tag already in BaseLayout (G-QMXYY3Z3FT). */
export function trackSellerCmaSubmit(formName: string) {
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") return;
  w.gtag("event", "seller_cma_submit", { form_name: formName });
}

export const money = (n: number) => {
  const rounded = Math.round(n);
  if (rounded === 0) return "$0";
  const abs = Math.abs(rounded).toLocaleString("en-US");
  return rounded < 0 ? `-$${abs}` : `$${abs}`;
};
