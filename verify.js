// Vercel serverless function. Confirms a Paystack payment using your SECRET key.
// Set PAYSTACK_SECRET_KEY in Vercel > Project > Settings > Environment Variables.
export default async function handler(req, res) {
  const ref = req.query.reference;
  if (!ref || !process.env.PAYSTACK_SECRET_KEY) return res.status(200).json({ verified: null });
  try {
    const r = await fetch('https://api.paystack.co/transaction/verify/' + encodeURIComponent(ref), {
      headers: { Authorization: 'Bearer ' + process.env.PAYSTACK_SECRET_KEY }
    });
    const j = await r.json();
    res.status(200).json({ verified: j.status === true && j.data && j.data.status === 'success', amount: j.data && j.data.amount });
  } catch (e) {
    res.status(200).json({ verified: null });
  }
}
