const bcrypt = require('bcryptjs');
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

if (!process.env.DATABASE_URL) {
  console.error('Erreur: la variable DATABASE_URL est requise.');
  process.exit(1);
}

async function seed() {
  console.log('Connexion et initialisation des données...');
  const hash = await bcrypt.hash('Admin@1234', 10);
  
  // Création du super admin par défaut
  await pool.query(
    `INSERT INTO users (nom, prenoms, email, telephone, password_hash, role, email_verified, is_active)
     VALUES ('Admin', 'Principal', 'admin@pretexpress.com', '+33100000000', $1, 'ADMIN', true, true)
     ON CONFLICT (email) DO NOTHING`,
    [hash]
  );
  console.log('Utilisateur admin vérifié / inséré : admin@pretexpress.com (mdp: Admin@1234)');

  // Insertion d'offres de prêts modèles
  await pool.query(
    `INSERT INTO offres (nom, description, public_cible, montant_min, montant_max, duree_min_mois, duree_max_mois, taux_interet, frais, conditions_eligibilite, pieces_requises, is_published, ordre)
     VALUES 
     (
       'Prêt Personnel Express',
       'Un crédit souple pour faire face aux dépenses imprévues ou financer un projet personnel en toute simplicité.',
       'particuliers',
       100000, 2000000, 3, 24, 0.075,
       'Frais de dossier: 1.5%',
       'Résider dans le pays, revenus réguliers prouvés, pièce d identité en cours de validité.',
       ARRAY['Pièce d identité (CNI / Passeport)', '3 derniers bulletins de paie ou relevés', 'Justificatif de domicile de moins de 3 mois'],
       true, 1
     ),
     (
       'Crédit Salarié Confort',
       'Financement avantageux pour fonctionnaires et salariés du secteur privé en contrat CDI.',
       'salariés',
       200000, 5000000, 6, 36, 0.065,
       'Frais de dossier: 1%',
       'Être sous contrat CDI depuis au moins 1 an ou fonctionnaire titulaire.',
       ARRAY['Pièce d identité officielle', 'Attestation de travail récente', '3 derniers bulletins de paie', 'Relevé bancaire des 3 derniers mois'],
       true, 2
     ),
     (
       'Micro-Crédit Entrepreneur',
       'Accompagnement financier sur-mesure pour les commerçants, artisans et dirigeants de TPE.',
       'entrepreneurs',
       500000, 10000000, 6, 48, 0.085,
       'Frais de dossier: 2%',
       'Justifier d au moins 6 mois d activité commerciale déclarée.',
       ARRAY['Pièce d identité du gérant', 'Registre du commerce ou déclaration d activité', 'Relevés bancaires ou carnet d épargne 6 mois', 'Plan de trésorerie succinct'],
       true, 3
     )
     ON CONFLICT DO NOTHING`
  );
  console.log('Offres de prêt créées avec succès !');
  await pool.end();
}

seed().catch(err => {
  console.error('Erreur seed:', err);
  pool.end();
  process.exit(1);
});
