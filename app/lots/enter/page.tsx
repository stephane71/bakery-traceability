"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import LotForm from "../../components/LotForm";

export default function EnterLotPage() {
  const router = useRouter();

  const handleLotAdded = () => {
    // Rediriger vers la page des lots après ajout
    setTimeout(() => {
      router.push("/lots");
    }, 1500); // Attendre 1.5s pour que l'utilisateur voie le message de succès
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/lots"
            className="text-blue-600 hover:text-blue-800 text-sm font-medium mb-2 inline-flex items-center"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Retour à l'historique
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            Enregistrer un Nouveau Lot
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Saisissez les informations du lot de matière première
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LotForm onLotAdded={handleLotAdded} />

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">
            Informations importantes
          </h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• La date est automatiquement définie à aujourd'hui</li>
            <li>• Le numéro de lot est obligatoire</li>
            <li>
              • La quantité est optionnelle mais recommandée pour un meilleur
              suivi
            </li>
            <li>
              • Après enregistrement, vous serez redirigé vers la page
              d'historique des lots
            </li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            Application de traçabilité des lots - {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
