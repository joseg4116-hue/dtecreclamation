# Quote form service research

Prices in USD, checked November 27, 2026. The form collects a name, an email address or phone number, a site address or project name, and one optional PDF plan sheet (typically 5–25 MB).

## Recommendation

Use **Formspree Personal** at $15 monthly or $120 annually, assuming no more than 200 submissions per month. It accepts one PDF up to 25 MB directly from the browser, so the Astro build can stay static on Vercel. The recipient gets a download link. Enable the optional PDF file type rule in Formspree and test a near-limit upload on a typical field connection. Formspree allows 30 seconds for the entire request. Its 1 GB storage allowance holds roughly 40 maximum-size sheets before the oldest files start rolling off. [Formspree plans](https://formspree.io/plans/) · [File uploads](https://help.formspree.io/articles/building-your-form/file-uploads)

## Comparison

| Service | Price and monthly submissions | File upload | Spam controls and Vercel fit |
| --- | --- | --- | --- |
| Web3Forms | Free $0, 250. Starter $49/year by application, 5,000. Pro $149/year, 10,000. Agency $399/year, 20,000. | Free and Starter have no uploads. Pro and Agency include 5 GB and 10 GB of storage respectively. The native uploader caps a single file at 5 MB. The advanced uploader accepts a configurable per-file limit above 5 MB, but its docs give no service-wide maximum. Confirm 25 MB support with the vendor before committing. | Built-in spam checks, hCaptcha and a legacy honeypot. Pro adds reCAPTCHA v3 and Turnstile. External form endpoint works on Vercel. [Pricing](https://web3forms.com/pricing) · [Advanced uploader](https://docs.web3forms.com/getting-started/pro-features/advanced-file-uploader) · [Spam controls](https://docs.web3forms.com/getting-started/customizations/spam-protection) |
| Formspree | Free $0, 50. Personal $15/mo ($120/yr), 200. Professional $30/mo ($240/yr), 2,000. Business $90/mo ($720/yr), 20,000. Custom pricing for higher volume. | Free has no uploads. Paid plans allow 25 MB per file and 100 MB for the complete request. Personal, Professional, and Business include 1, 5, and 10 GB of storage respectively. | Built-in filtering and reCAPTCHA, hCaptcha, Turnstile, and the standard `_gotcha` honeypot. A custom honeypot is a Business feature. External endpoint works on Vercel. [Pricing](https://formspree.io/plans/) · [File uploads](https://help.formspree.io/articles/building-your-form/file-uploads) · [Honeypot](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/) · [CAPTCHA options](https://formspree.io/alternatives/formsubmit) |
| Netlify Forms | New credit-based plans include unlimited form submissions at $0, $9/mo Personal, and from $20/mo Pro. Legacy plans meter forms separately. | The same 8 MB total-request limit and 30-second timeout apply to Free and paid plans. | Built-in spam filter, honeypot and reCAPTCHA 2. Netlify must host and detect the form at deploy time, so a Vercel-only deployment cannot use the native form workflow. [Pricing](https://www.netlify.com/pricing/) · [Billing](https://docs.netlify.com/manage/forms/usage-and-billing/) · [Setup and upload limits](https://docs.netlify.com/manage/forms/setup/) · [Spam filters](https://docs.netlify.com/manage/forms/spam-filters/) |
| Vercel Function + Resend | Vercel Hobby is free for noncommercial use. Pro starts at $20/mo plus usage. No form-specific quota. With one notification per submission, the Resend allowance is 3,000/mo and 100/day on Free, 50,000/mo for $20 Pro, or 100,000/mo for $90 Scale. Paid overage applies. | Vercel Functions default to 4.5 MB per request. The public beta option reaches 20 MiB, which still falls short of 25 MB. Direct client upload to Blob supports the required range on all plans and can enforce a 25 MB cap. Send a gated download link. Resend caps an entire email at 40 MB including Base64-encoded attachments. | Works alongside static Astro on Vercel with a separate function. Implement a honeypot, rate limiting, and server-side verification of the CAPTCHA of your choice. Keep the Resend API key server-side. [Vercel pricing](https://vercel.com/pricing) · [Payload limits](https://vercel.com/docs/errors/function_payload_too_large) · [Blob pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing) · [Resend pricing](https://resend.com/pricing) · [Resend attachments](https://resend.com/docs/dashboard/emails/attachments) |

## Minimal Astro form

Set `PUBLIC_FORM_KEY` to the public Formspree form ID from the endpoint shown in its dashboard. Configure it in the Vercel build environment and redeploy. The browser sends the multipart form directly to Formspree. The file picker filters for PDFs and the Formspree workflow should enforce the file type.

```astro
---
const formKey = import.meta.env.PUBLIC_FORM_KEY;
---

<form action={`https://formspree.io/f/${formKey}`} method="POST" enctype="multipart/form-data">
  <label>
    Name
    <input name="name" autocomplete="name" required />
  </label>
  <label>
    Email or phone
    <input name="contact" required />
  </label>
  <label>
    Site address or project name
    <input name="project" required />
  </label>
  <label>
    Plan sheet (optional PDF, up to 25 MB)
    <input type="file" name="plan_sheet" accept=".pdf,application/pdf" />
  </label>
  <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" hidden />
  <button type="submit">Request a quote</button>
</form>
```
