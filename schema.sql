-- =============================================
-- SCHEMA BASE DE DONNÉES - Plateforme de Prêt
-- PostgreSQL (Neon)
-- =============================================

-- Extension pour UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- TABLE: users
-- =============================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nom VARCHAR(100) NOT NULL,
  prenoms VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  telephone VARCHAR(20),
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'CLIENT' CHECK (role IN ('CLIENT', 'AGENT', 'ADMIN')),
  is_active BOOLEAN DEFAULT TRUE,
  email_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: offres
-- =============================================
CREATE TABLE IF NOT EXISTS offres (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nom VARCHAR(200) NOT NULL,
  description TEXT,
  public_cible VARCHAR(100), -- particuliers, salariés, entrepreneurs, entreprises
  montant_min DECIMAL(15, 2) NOT NULL,
  montant_max DECIMAL(15, 2) NOT NULL,
  duree_min_mois INT NOT NULL,
  duree_max_mois INT NOT NULL,
  taux_interet DECIMAL(5, 4), -- ex: 0.0850 pour 8.5%
  frais TEXT, -- description des frais
  conditions_eligibilite TEXT,
  pieces_requises TEXT[], -- liste des pièces justificatives
  is_published BOOLEAN DEFAULT FALSE,
  ordre INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: demandes
-- =============================================
CREATE TABLE IF NOT EXISTS demandes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference VARCHAR(20) UNIQUE NOT NULL, -- ex: DEM-2024-0001
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  offre_id UUID REFERENCES offres(id) ON DELETE SET NULL,
  
  -- Informations personnelles
  nom VARCHAR(100) NOT NULL,
  prenoms VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telephone VARCHAR(20),
  date_naissance DATE,
  adresse TEXT,
  
  -- Situation professionnelle
  situation_pro VARCHAR(100), -- salarié, entrepreneur, sans-emploi, etc.
  type_activite VARCHAR(100),
  employeur VARCHAR(200),
  
  -- Finances
  revenus_mensuels DECIMAL(15, 2),
  charges_mensuelles DECIMAL(15, 2),
  
  -- Prêt demandé
  montant_demande DECIMAL(15, 2) NOT NULL,
  duree_mois INT NOT NULL,
  objet_pret TEXT,
  informations_complementaires TEXT,
  
  -- Statut
  statut VARCHAR(50) NOT NULL DEFAULT 'brouillon' 
    CHECK (statut IN ('brouillon', 'soumis', 'en_etude', 'pieces_requises', 'accepte', 'refuse')),
  
  -- Décision
  decision_date TIMESTAMP,
  decision_commentaire TEXT,
  montant_accorde DECIMAL(15, 2),
  taux_applique DECIMAL(5, 4),
  
  -- Consentement
  consentement_donnees BOOLEAN DEFAULT FALSE,
  exactitude_confirmee BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: documents
-- =============================================
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  demande_id UUID NOT NULL REFERENCES demandes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nom_fichier VARCHAR(255) NOT NULL,
  nom_original VARCHAR(255) NOT NULL,
  type_document VARCHAR(100), -- piece_identite, justificatif_revenus, etc.
  mime_type VARCHAR(100),
  taille_octets INT,
  chemin_fichier TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: notifications
-- =============================================
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  demande_id UUID REFERENCES demandes(id) ON DELETE CASCADE,
  titre VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type VARCHAR(50) DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'error')),
  lu BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: messages
-- =============================================
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  demande_id UUID REFERENCES demandes(id) ON DELETE CASCADE,
  expediteur_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  destinataire_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  contenu TEXT NOT NULL,
  lu BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: temoignages
-- =============================================
CREATE TABLE IF NOT EXISTS temoignages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  nom_auteur VARCHAR(200) NOT NULL,
  contenu TEXT NOT NULL,
  note INT CHECK (note BETWEEN 1 AND 5),
  statut VARCHAR(20) DEFAULT 'en_attente' CHECK (statut IN ('en_attente', 'approuve', 'refuse')),
  admin_commentaire TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: prets (prêts accordés)
-- =============================================
CREATE TABLE IF NOT EXISTS prets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  demande_id UUID UNIQUE NOT NULL REFERENCES demandes(id),
  user_id UUID NOT NULL REFERENCES users(id),
  reference VARCHAR(20) UNIQUE NOT NULL,
  montant DECIMAL(15, 2) NOT NULL,
  taux_interet DECIMAL(5, 4) NOT NULL,
  duree_mois INT NOT NULL,
  mensualite DECIMAL(15, 2) NOT NULL,
  date_debut DATE NOT NULL,
  date_fin DATE NOT NULL,
  statut VARCHAR(50) DEFAULT 'actif' CHECK (statut IN ('actif', 'solde', 'retard', 'contentieux')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: echeances
-- =============================================
CREATE TABLE IF NOT EXISTS echeances (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pret_id UUID NOT NULL REFERENCES prets(id) ON DELETE CASCADE,
  numero INT NOT NULL,
  date_echeance DATE NOT NULL,
  montant_capital DECIMAL(15, 2) NOT NULL,
  montant_interet DECIMAL(15, 2) NOT NULL,
  montant_total DECIMAL(15, 2) NOT NULL,
  date_paiement DATE,
  montant_paye DECIMAL(15, 2),
  statut VARCHAR(20) DEFAULT 'en_attente' CHECK (statut IN ('en_attente', 'paye', 'retard')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: messages_contact
-- =============================================
CREATE TABLE IF NOT EXISTS messages_contact (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nom VARCHAR(200) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telephone VARCHAR(20),
  sujet VARCHAR(255),
  message TEXT NOT NULL,
  lu BOOLEAN DEFAULT FALSE,
  repondu BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- TABLE: parametres
-- =============================================
CREATE TABLE IF NOT EXISTS parametres (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cle VARCHAR(100) UNIQUE NOT NULL,
  valeur TEXT,
  description TEXT,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- DONNÉES INITIALES
-- =============================================

-- Paramètres par défaut
INSERT INTO parametres (cle, valeur, description) VALUES
  ('site_nom', 'Prêt Express', 'Nom de la structure'),
  ('site_description', 'Solution de financement rapide et accessible', 'Description du site'),
  ('site_email', 'contact@pretexpress.com', 'Email de contact'),
  ('site_telephone', '+33 1 23 45 67 89', 'Téléphone de contact'),
  ('site_adresse', 'Paris, France', 'Adresse de la structure'),
  ('site_horaires', 'Lundi - Vendredi : 9h - 18h', 'Horaires d''ouverture')
ON CONFLICT (cle) DO NOTHING;

-- Admin par défaut (mot de passe: Admin@1234 - à changer!)
-- Le hash sera généré via bcrypt dans le code
-- INSERT INTO users (nom, prenoms, email, password_hash, role, email_verified)
-- VALUES ('Admin', 'Super', 'admin@pretexpress.com', '<bcrypt_hash>', 'ADMIN', true);

-- =============================================
-- INDEX POUR PERFORMANCES
-- =============================================
CREATE INDEX IF NOT EXISTS idx_demandes_user_id ON demandes(user_id);
CREATE INDEX IF NOT EXISTS idx_demandes_statut ON demandes(statut);
CREATE INDEX IF NOT EXISTS idx_documents_demande_id ON documents(demande_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_prets_user_id ON prets(user_id);
CREATE INDEX IF NOT EXISTS idx_echeances_pret_id ON echeances(pret_id);
CREATE INDEX IF NOT EXISTS idx_messages_expediteur ON messages(expediteur_id);
CREATE INDEX IF NOT EXISTS idx_messages_destinataire ON messages(destinataire_id);

-- =============================================
-- FONCTION: mise à jour automatique updated_at
-- =============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_offres_updated_at BEFORE UPDATE ON offres
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_demandes_updated_at BEFORE UPDATE ON demandes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
