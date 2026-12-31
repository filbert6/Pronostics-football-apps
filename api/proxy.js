  if (!response.ok) { return new Response('Erreur du serveur distant', { status: response.status });
  if (!url) {
    return new Response('URL manquante', { status: 400 });
  }

  const response = await fetch(url);
  const data = await response.text();

  return new Response(data, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
