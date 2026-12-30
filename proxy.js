  const url = new URL(req.url, `http://${req.headers.host}`).searchParams.get('url');

  if (!url) {
    return new Response('URL manquante', { status: 400 });
  }

  try {
    const response = await fetch(url);
    const data = await response.text();

    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET',
      },
    });
  } catch (error) {
    return new Response('Erreur serveur', { status: 500 });
  }
}
