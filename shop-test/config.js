// Configurazione pubblica dello shop. Qui vanno SOLO valori pubblici.
// La chiave "anon" di Supabase è pubblica per progetto; NON inserire mai chiavi segrete (service role, Stripe secret).
window.EKOS_SHOP = {
  SUPABASE_URL: "",       // es. https://xxxx.supabase.co  (da compilare)
  SUPABASE_ANON_KEY: "",  // chiave "anon public" (da compilare)
  STRIPE_PUBLISHABLE_KEY: "pk_test_51Uic49HhkonSjx3aguXHpgp3jrwos0yrSYgFCXeT8iFQEV4zdNef4U0oVFYmaARsh1pJbWub6lmwbB8UysflfWX000dThdb2EG", // chiave pubblica di TEST (sicura da esporre)
  SITE: "https://ekoscoatings.it"
};
