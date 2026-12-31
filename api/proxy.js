export default async function handler(req, res) {
  const { url } = req.query;

  if (!url) {
    return res.status(400).send('URL manquante');
  }

  try {
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).send('Erreur du serveur distant');
    }

    const data = await response.text();

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(200).send(data);
  } catch (error) {
    return res.status(500).send('Erreur interne du proxy : ' + error.message);
  }
}
