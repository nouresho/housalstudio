import { NextResponse } from 'next/server';

// Les écritures de l'API sont réservées à l'agence :
// en-tête « Authorization: Bearer <ADMIN_TOKEN> » (variable d'environnement Vercel).
// Sans ADMIN_TOKEN défini, toutes les écritures sont refusées.
export function estAdmin(request) {
  const token = process.env.ADMIN_TOKEN;
  return Boolean(token) && request.headers.get('authorization') === `Bearer ${token}`;
}

export const refuse = () => NextResponse.json({ error: 'Accès réservé' }, { status: 401 });
