useEffect(() => {
   // Create URLSearchParams object to read query parameters from URL
  const q = new URLSearchParams(location.search);
  const orderId = q.get('order_id');
  if (!orderId) { setStatus('failed'); return; }

  (async () => {
    try {
       // Call backend API to verify payment using order_id
      const res = await fetch(`${Summaryapi.verifyPayment.url}?order_id=${orderId}`, {
        credentials: 'include'
      });
      const json = await res.json();
      if (json.success) {
        setOrder(json.order);
        setStatus(json.order.paymentStatus === 'completed' ? 'success' : 'failed');
      } else setStatus('failed');
    } catch (err) { setStatus('failed'); }
  })();
   // Re-run this effect whenever the URL query string changes
}, [location.search]);
